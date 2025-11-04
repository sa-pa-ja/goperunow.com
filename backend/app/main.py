# app/main.py
from fastapi import FastAPI, Request, status, Depends, Form
from fastapi.responses import JSONResponse, FileResponse, RedirectResponse
from fastapi.staticfiles import StaticFiles
from fastapi.middleware.cors import CORSMiddleware
from pydantic import ValidationError
import os
import logging
from app.schemas import BookingRequest, ContactRequest
from app.email_utils import send_booking_email, send_contact_email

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
