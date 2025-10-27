# app/main.py
from fastapi import FastAPI, Form, Request
from fastapi.staticfiles import StaticFiles
from fastapi.middleware.cors import CORSMiddleware
import os
import smtplib
from email.mime.text import MIMEText
from email.mime.multipart import MIMEMultipart
from fastapi.responses import JSONResponse, FileResponse
from dotenv import load_dotenv
import logging

load_dotenv()

# Configurar logging
logging.basicConfig(level=logging.DEBUG)
logger = logging.getLogger(__name__)

app = FastAPI()

# Configurar CORS
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],  # Temporalmente permite todos los orígenes
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Serve static files - Ajusta la ruta según tu estructura
DIST_DIR = os.path.abspath(os.path.join(os.path.dirname(__file__), '../../dist'))
app.mount("/static", StaticFiles(directory=DIST_DIR, html=True), name="static")

@app.get("/")
def read_index():
    index_path = os.path.join(DIST_DIR, "index.html")
    logger.info(f"Buscando index.html en: {index_path}")
    if os.path.exists(index_path):
        return FileResponse(index_path)
    else:
        return {"error": "index.html no encontrado", "path": index_path}

def send_booking_email(data):
    try:
        logger.info("📧 Iniciando envío de email...")
        
        # Configuración SMTP
        smtp_server = os.getenv("MAIL_SERVER")
        smtp_port = int(os.getenv("MAIL_PORT"))
        username = os.getenv("MAIL_USERNAME")
        password = os.getenv("MAIL_PASSWORD")
        admin_email = os.getenv("ADMIN_EMAIL")
        
        logger.debug(f"SMTP Server: {smtp_server}:{smtp_port}")
        logger.debug(f"From: {username}")
        logger.debug(f"To: {admin_email}")
        
        # Crear mensaje
        msg = MIMEMultipart()
        msg['Subject'] = "🎯 Nueva Reserva - Peruvian Horseback Adventures"
        msg['From'] = username
        msg['To'] = admin_email
        
        # Crear contenido del email
        email_body = f"""
        🎯 NUEVA SOLICITUD DE RESERVA
        
        📋 INFORMACIÓN DEL TOUR:
        -------------------------
        🏇 Tour: {data['tour']}
        📅 Fecha: {data['date']}
        👥 Número de jinetes: {data['guests']}
        
        👤 INFORMACIÓN PERSONAL:
        ------------------------
        👤 Nombre: {data['first_name']} {data['last_name']}
        📧 Email: {data['email']}
        📞 Teléfono: {data['phone']}
        🏇 Nivel de experiencia: {data['experience']}
        
        💬 MENSAJE O SOLICITUDES ESPECIALES:
        ------------------------------------
        {data['message'] or 'No se proporcionaron solicitudes especiales'}
        
        ---
        🕒 Enviado: {data.get('timestamp', 'Ahora')}
        """
        
        msg.attach(MIMEText(email_body, 'plain', 'utf-8'))
        
        # Conectar y enviar
        logger.info("🔌 Conectando al servidor SMTP...")
        server = smtplib.SMTP(smtp_server, smtp_port)
        server.set_debuglevel(1)  # Debug detallado
        
        server.ehlo()
        server.starttls()  # Usar TLS
        server.ehlo()
        
        logger.info("🔐 Iniciando sesión...")
        server.login(username, password)
        
        logger.info("📤 Enviando email...")
        server.send_message(msg)
        server.quit()
        
        logger.info("✅ Email enviado exitosamente")
        return True
        
    except Exception as e:
        logger.error(f"❌ Error enviando email: {str(e)}")
        raise e

@app.post("/book")
async def book(
    tour: str = Form(...),
    date: str = Form(...),
    guests: str = Form(...),
    first_name: str = Form(...),
    last_name: str = Form(...),
    email: str = Form(...),
    phone: str = Form(...),
    experience: str = Form(...),
    message: str = Form("")
):
    try:
        logger.info("📥 Nueva solicitud de reserva recibida")
        
        booking_data = {
            "tour": tour,
            "date": date,
            "guests": guests,
            "first_name": first_name,
            "last_name": last_name,
            "email": email,
            "phone": phone,
            "experience": experience,
            "message": message,
            "timestamp": "Ahora"
        }
        
        logger.debug(f"📊 Datos del formulario: {booking_data}")
        
        # Validar datos requeridos
        required_fields = ['tour', 'date', 'first_name', 'last_name', 'email', 'phone']
        for field in required_fields:
            if not booking_data[field]:
                return JSONResponse({
                    "success": False, 
                    "message": f"El campo {field} es requerido"
                }, status_code=400)
        
        send_booking_email(booking_data)
        
        return JSONResponse({
            "success": True, 
            "message": "¡Reserva recibida! Te contactaremos pronto."
        })
        
    except Exception as e:
        logger.error(f"❌ Error en endpoint /book: {str(e)}")
        return JSONResponse({
            "success": False, 
            "message": f"Error al procesar la reserva: {str(e)}"
        }, status_code=500)

# Endpoint de salud para verificar que el backend funciona
@app.get("/health")
async def health_check():
    return {"status": "healthy", "service": "Go Peru Now Backend"}

# Endpoint para verificar archivos estáticos
@app.get("/check-static")
async def check_static():
    dist_path = os.path.abspath(os.path.join(os.path.dirname(__file__), '../../dist'))
    index_path = os.path.join(dist_path, "index.html")
    
    return {
        "dist_directory": dist_path,
        "index_path": index_path,
        "dist_exists": os.path.exists(dist_path),
        "index_exists": os.path.exists(index_path),
        "files_in_dist": os.listdir(dist_path) if os.path.exists(dist_path) else []
    }
    
    
# Agrega estas funciones a tu app/main.py

def send_contact_email(data):
    try:
        logger.info("📧 Iniciando envío de email de contacto...")
        
        # Configuración SMTP
        smtp_server = os.getenv("MAIL_SERVER")
        smtp_port = int(os.getenv("MAIL_PORT"))
        username = os.getenv("MAIL_USERNAME")
        password = os.getenv("MAIL_PASSWORD")
        admin_email = os.getenv("ADMIN_EMAIL")
        
        logger.debug(f"SMTP Server: {smtp_server}:{smtp_port}")
        logger.debug(f"From: {username}")
        logger.debug(f"To: {admin_email}")
        
        # Mapear subjects a nombres más legibles
        subject_map = {
            "booking": "📅 Booking Inquiry",
            "information": "ℹ️ General Information", 
            "custom": "🎯 Custom Adventure Request",
            "partnership": "🤝 Partnership Opportunity",
            "other": "❓ Other"
        }
        
        subject_display = subject_map.get(data['subject'], data['subject'])
        
        # Crear mensaje
        msg = MIMEMultipart()
        msg['Subject'] = f"📨 Nuevo Mensaje de Contacto: {subject_display}"
        msg['From'] = username
        msg['To'] = admin_email
        msg['Reply-To'] = data['email']
        
        # Crear contenido del email
        email_body = f"""
        📨 NUEVO MENSAJE DE CONTACTO
        
        👤 INFORMACIÓN DEL CONTACTO:
        ----------------------------
        👤 Nombre: {data['first_name']} {data['last_name']}
        📧 Email: {data['email']}
        📞 Teléfono: {data.get('phone', 'No proporcionado')}
        
        📋 DETALLES DEL MENSAJE:
        ------------------------
        🏷️ Asunto: {subject_display}
        
        💬 Mensaje:
        {data['message']}
        
        ---
        🕒 Enviado: Ahora
        📧 Responder a: {data['email']}
        """
        
        msg.attach(MIMEText(email_body, 'plain', 'utf-8'))
        
        # Conectar y enviar
        logger.info("🔌 Conectando al servidor SMTP...")
        server = smtplib.SMTP(smtp_server, smtp_port)
        server.set_debuglevel(1)  # Debug detallado
        
        server.ehlo()
        server.starttls()
        server.ehlo()
        
        logger.info("🔐 Iniciando sesión...")
        server.login(username, password)
        
        logger.info("📤 Enviando email de contacto...")
        server.send_message(msg)
        server.quit()
        
        logger.info("✅ Email de contacto enviado exitosamente")
        return True
        
    except Exception as e:
        logger.error(f"❌ Error enviando email de contacto: {str(e)}")
        raise e

@app.post("/contact")
async def contact(
    first_name: str = Form(...),
    last_name: str = Form(...),
    email: str = Form(...),
    phone: str = Form(""),
    subject: str = Form(...),
    message: str = Form(...)
):
    try:
        logger.info("📥 Nueva solicitud de contacto recibida")
        
        contact_data = {
            "first_name": first_name,
            "last_name": last_name,
            "email": email,
            "phone": phone,
            "subject": subject,
            "message": message,
            "timestamp": "Ahora"
        }
        
        logger.debug(f"📊 Datos del formulario de contacto: {contact_data}")
        
        # Validar datos requeridos
        required_fields = ['first_name', 'last_name', 'email', 'subject', 'message']
        for field in required_fields:
            if not contact_data[field]:
                return JSONResponse({
                    "success": False, 
                    "message": f"El campo {field} es requerido"
                }, status_code=400)
        
        # Validar email
        if "@" not in email or "." not in email:
            return JSONResponse({
                "success": False,
                "message": "Por favor ingresa un email válido"
            }, status_code=400)
        
        send_contact_email(contact_data)
        
        return JSONResponse({
            "success": True, 
            "message": "¡Mensaje enviado! Te contactaremos pronto."
        })
        
    except Exception as e:
        logger.error(f"❌ Error en endpoint /contact: {str(e)}")
        return JSONResponse({
            "success": False, 
            "message": f"Error al enviar el mensaje: {str(e)}"
        }, status_code=500)

# Endpoint para probar el formulario de contacto
@app.get("/test-contact")
async def test_contact():
    try:
        test_data = {
            "first_name": "Test",
            "last_name": "User", 
            "email": "test@example.com",
            "phone": "123456789",
            "subject": "information",
            "message": "This is a test message from the contact form",
            "timestamp": "Now"
        }
        send_contact_email(test_data)
        return {"success": True, "message": "Email de contacto de prueba enviado"}
    except Exception as e:
        return {"success": False, "error": str(e)}