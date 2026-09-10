# app/main.py
from fastapi import FastAPI, Request, status, Depends, Form
from fastapi.responses import JSONResponse, FileResponse, RedirectResponse
from fastapi.staticfiles import StaticFiles
from fastapi.middleware.cors import CORSMiddleware
from pydantic import ValidationError
import os
import logging
import secrets
from datetime import datetime, timezone
import httpx
from app.schemas import BookingRequest, ContactRequest, PaymentBookingRequest, ComplaintRequest
from app.email_utils import (
    send_booking_email,
    send_contact_email,
    send_complaint_email,
    send_complaint_confirmation,
)
from app.core.config import settings

# Logging
logging.basicConfig(level=logging.INFO)
logger = logging.getLogger(__name__)

app = FastAPI(
    title="Go Peru Now API",
    description="Backend for Go Peru Now production site",
    version="1.0.0"
)

# CORS
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],  # Adjust for production
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Static files (serving dist/)
DIST_DIR = os.path.abspath(os.path.join(os.path.dirname(__file__), '..', 'dist'))

@app.get("/api/")
def read_index():
    index_path = os.path.join(DIST_DIR, "index.html")
    if os.path.exists(index_path):
        return FileResponse(index_path)
    return JSONResponse({"error": "index.html not found"}, status_code=404)

@app.post("/api/book", status_code=status.HTTP_200_OK)
async def book(booking: BookingRequest):
    try:
        send_booking_email(booking.dict())
        return {"success": True, "message": "Booking received! We will contact you soon."}
    except Exception as e:
        logger.error(f"Error in /book: {str(e)}")
        return JSONResponse(
            {"success": False, "message": f"Error processing booking: {str(e)}"},
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR
        )

@app.post("/api/book-with-payment", status_code=status.HTTP_200_OK)
async def book_with_payment(payload: PaymentBookingRequest):
    """
    Charges the guest's card via Culqi using the one-time token the browser
    already produced (the raw card number/CVV never reach this server), then
    confirms the booking by email. Card data itself is out of our PCI scope —
    only the Culqi secret key (server-side only) and the resulting token/charge
    id are ever handled here.
    """
    if not settings.culqi_secret_key:
        logger.error("CULQI_SECRET_KEY is not configured; cannot process payment")
        return JSONResponse(
            {
                "success": False,
                "message": "Payment processing isn't set up yet. Please contact us directly to complete your booking.",
            },
            status_code=status.HTTP_503_SERVICE_UNAVAILABLE,
        )

    charge_payload = {
        "amount": round(payload.amount * 100),  # Culqi expects the amount in cents
        "currency_code": payload.currency_code,
        "email": payload.email,
        "source_id": payload.culqi_token,
        "description": f"Go Peru Now - {payload.tour.split('|')[0].strip()}",
    }

    try:
        async with httpx.AsyncClient(timeout=20.0) as client:
            culqi_response = await client.post(
                "https://api.culqi.com/v2/charges",
                json=charge_payload,
                headers={"Authorization": f"Bearer {settings.culqi_secret_key}"},
            )
        charge = culqi_response.json()

        if culqi_response.status_code >= 400:
            logger.warning(f"Culqi charge declined: {charge}")
            return JSONResponse(
                {
                    "success": False,
                    "message": charge.get("user_message")
                    or "The payment was declined. Please check your card details and try again.",
                },
                status_code=status.HTTP_402_PAYMENT_REQUIRED,
            )
    except httpx.HTTPError as e:
        logger.error(f"Error contacting Culqi: {str(e)}")
        return JSONResponse(
            {
                "success": False,
                "message": "We couldn't reach the payment processor. Please try again shortly.",
            },
            status_code=status.HTTP_502_BAD_GATEWAY,
        )

    booking_data = payload.dict(exclude={"culqi_token", "amount", "currency_code"})
    booking_data["charge_id"] = charge.get("id")
    booking_data["amount_charged"] = f"{payload.amount:.2f} {payload.currency_code}"

    try:
        send_booking_email(booking_data)
    except Exception as e:
        # The charge already succeeded — never tell the guest payment failed at this point.
        logger.error(f"Payment succeeded but booking email failed: {str(e)}")
        return {
            "success": True,
            "message": "Payment received! We had trouble sending the confirmation email, but our team has been notified and will reach out shortly.",
            "booking_id": charge.get("id"),
        }

    return {
        "success": True,
        "message": "Payment received and booking confirmed! Check your email for details.",
        "booking_id": charge.get("id"),
    }

@app.post("/api/contact", status_code=status.HTTP_200_OK)
async def contact(contact: ContactRequest):
    try:
        send_contact_email(contact.dict())
        return {"success": True, "message": "Message sent! We will contact you soon."}
    except Exception as e:
        logger.error(f"Error in /contact: {str(e)}")
        return JSONResponse(
            {"success": False, "message": f"Error sending message: {str(e)}"},
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR
        )

@app.post("/api/complaint", status_code=status.HTTP_200_OK)
async def complaint(payload: ComplaintRequest):
    """Libro de Reclamaciones — receives a reclamo/queja and emails the admin
    inbox plus a tracking-code confirmation to the consumer. There is no
    persistent store here (matching the rest of this backend's fire-and-email
    pattern), so the reference below is a tracking code for correspondence,
    not a certified INDECOPI correlative number — durable numbering would
    need a database-backed counter.
    """
    reference = f"LR-{datetime.now(timezone.utc).strftime('%Y%m%d')}-{secrets.token_hex(3).upper()}"
    data = payload.dict()
    data["reference"] = reference
    data["timestamp"] = datetime.now(timezone.utc).isoformat()

    try:
        send_complaint_email(data)
    except Exception as e:
        logger.error(f"Error in /complaint: {str(e)}")
        return JSONResponse(
            {"success": False, "message": f"Error al registrar tu solicitud: {str(e)}"},
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
        )

    try:
        send_complaint_confirmation(data)
    except Exception as e:
        logger.warning(f"Complaint registered but confirmation email failed: {str(e)}")

    return {
        "success": True,
        "message": "Tu solicitud ha sido registrada. Te responderemos dentro de 15 días hábiles.",
        "reference": reference,
    }

@app.get("/api/health")
async def health_check():
    return {"status": "healthy", "service": "Go Peru Now Backend"}

@app.get("/check-static")
async def check_static():
    index_path = os.path.join(DIST_DIR, "index.html")
    return {
        "dist_directory": DIST_DIR,
        "index_path": index_path,
        "dist_exists": os.path.exists(DIST_DIR),
        "index_exists": os.path.exists(index_path),
        "files_in_dist": os.listdir(DIST_DIR) if os.path.exists(DIST_DIR) else []
    }

# # MONTA LOS ARCHIVOS ESTÁTICOS AL FINAL
# app.mount("/", StaticFiles(directory=DIST_DIR, html=True), name="static")

# ...existing imports and endpoints...

@app.post("/footer-contact")
async def footer_contact(
    name: str = Form(...),
    email: str = Form(...),
    message: str = Form(...),
    subject: str = Form("Footer Contact Form Submission"),
    next_: str = Form(None),
    honey: str = Form("")
):
    if honey:  # Anti-spam honeypot
        return JSONResponse({"success": False, "message": "Spam detected."}, status_code=400)
    send_contact_email({
        "first_name": name,
        "last_name": "",
        "email": email,
        "phone": "",
        "subject": subject,
        "message": message,
    })
    if next_:
        return RedirectResponse(next_, status_code=303)
    return {"success": True, "message": "Thank you for your message!"}


# MONTA LOS ARCHIVOS ESTÁTICOS AL FINAL
app.mount("/", StaticFiles(directory=DIST_DIR, html=True), name="static")
