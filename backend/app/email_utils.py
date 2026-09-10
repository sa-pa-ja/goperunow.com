import os
import smtplib
from email.mime.text import MIMEText
from email.mime.multipart import MIMEMultipart
from dotenv import load_dotenv
import logging

load_dotenv()
logger = logging.getLogger(__name__)

def send_booking_email(data: dict):
    smtp_server = os.getenv("MAIL_SERVER")
    smtp_port = int(os.getenv("MAIL_PORT"))
    username = os.getenv("MAIL_USERNAME")
    password = os.getenv("MAIL_PASSWORD")
    admin_email = os.getenv("ADMIN_EMAIL")

    msg = MIMEMultipart()
    msg['Subject'] = "🎯 New Booking - Peruvian Horseback Adventures"
    msg['From'] = username
    msg['To'] = admin_email

    payment_section = ""
    if data.get("charge_id"):
        payment_section = f"""
    💳 PAYMENT:
    -----------
    ✅ Status: Paid via Culqi
    🧾 Charge ID: {data['charge_id']}
    💵 Amount charged: {data.get('amount_charged', 'N/A')}
    """

    email_body = f"""
    🎯 NEW BOOKING REQUEST

    📋 TOUR INFORMATION:
    -------------------------
    🏇 Tour: {data['tour']}
    📅 Date: {data['date']}
    👥 Number of riders: {data['guests']}

    👤 PERSONAL INFORMATION:
    ------------------------
    👤 Name: {data['first_name']} {data['last_name']}
    📧 Email: {data['email']}
    📞 Phone: {data['phone']}
    🏇 Riding experience: {data['experience']}

    💬 SPECIAL REQUESTS OR REQUIREMENTS:
    ------------------------------------
    {data['message'] or 'No special requests provided'}
    {payment_section}
    ---
    🕒 Sent: {data.get('timestamp', 'Now')}
    """
    msg.attach(MIMEText(email_body, 'plain', 'utf-8'))

    server = smtplib.SMTP(smtp_server, smtp_port)
    server.ehlo()
    server.starttls()
    server.ehlo()
    server.login(username, password)
    server.send_message(msg)
    server.quit()

def _smtp_connection():
    smtp_server = os.getenv("MAIL_SERVER")
    smtp_port = int(os.getenv("MAIL_PORT"))
    username = os.getenv("MAIL_USERNAME")
    password = os.getenv("MAIL_PASSWORD")

    server = smtplib.SMTP(smtp_server, smtp_port)
    server.ehlo()
    server.starttls()
    server.ehlo()
    server.login(username, password)
    return server, username

def send_complaint_email(data: dict):
    """Notifies the admin inbox of a new 'Libro de Reclamaciones' submission."""
    admin_email = os.getenv("ADMIN_EMAIL")
    server, username = _smtp_connection()

    type_label = "RECLAMO" if data["complaint_type"] == "reclamo" else "QUEJA"

    msg = MIMEMultipart()
    msg['Subject'] = f"📋 Nuevo {type_label} — Libro de Reclamaciones [{data['reference']}]"
    msg['From'] = username
    msg['To'] = admin_email
    msg['Reply-To'] = data['email']

    minor_section = ""
    if data.get("is_minor"):
        minor_section = f"""
    👶 RECLAMANTE MENOR DE EDAD
    ---------------------------
    Padre/Madre/Apoderado: {data.get('guardian_name', 'No indicado')}
    Documento del apoderado: {data.get('guardian_document', 'No indicado')}
    """

    email_body = f"""
    📋 NUEVO REGISTRO — LIBRO DE RECLAMACIONES
    Código de seguimiento: {data['reference']}
    Tipo: {type_label}

    👤 DATOS DEL CONSUMIDOR:
    ------------------------
    Nombres y apellidos: {data['full_name']}
    Documento: {data['document_type']} {data['document_number']}
    Domicilio: {data.get('address') or 'No indicado'}
    Teléfono: {data['phone']}
    Email: {data['email']}
    {minor_section}
    🎫 BIEN CONTRATADO:
    -------------------
    Servicio: {data['service_description']}
    Fecha del servicio: {data.get('service_date') or 'No indicada'}
    Monto reclamado: {data.get('claimed_amount') or 'No indicado'}

    📝 DETALLE:
    -----------
    {data['detail']}

    ✅ PEDIDO DEL CONSUMIDOR:
    -------------------------
    {data['request']}

    ---
    Plazo legal de respuesta: 15 días hábiles (no prorrogables).
    🕒 Recibido: {data.get('timestamp', 'Ahora')}
    📧 Responder a: {data['email']}
    """
    msg.attach(MIMEText(email_body, 'plain', 'utf-8'))
    server.send_message(msg)
    server.quit()

def send_complaint_confirmation(data: dict):
    """Sends the consumer their tracking code, as INDECOPI's rules require."""
    server, username = _smtp_connection()

    type_label = "reclamo" if data["complaint_type"] == "reclamo" else "queja"

    msg = MIMEMultipart()
    msg['Subject'] = f"Hemos recibido tu {type_label} — Código {data['reference']}"
    msg['From'] = username
    msg['To'] = data['email']

    email_body = f"""
    Hola {data['full_name']},

    Hemos registrado tu {type_label} en el Libro de Reclamaciones de Go Peru Now.

    Código de seguimiento: {data['reference']}

    Resumen de tu solicitud:
    - Servicio: {data['service_description']}
    - Detalle: {data['detail']}
    - Pedido: {data['request']}

    Te responderemos por escrito dentro de un plazo máximo de 15 días hábiles,
    sin costo alguno. Conserva este código para cualquier consulta de seguimiento.

    Si no quedas conforme con nuestra respuesta, puedes acudir directamente a
    INDECOPI (https://www.gob.pe/indecopi).

    Atentamente,
    Go Peru Now
    RUC 20614460165
    support@goperunow.com · +51 982 373 883
    """
    msg.attach(MIMEText(email_body, 'plain', 'utf-8'))
    server.send_message(msg)
    server.quit()

def send_contact_email(data: dict):
    smtp_server = os.getenv("MAIL_SERVER")
    smtp_port = int(os.getenv("MAIL_PORT"))
    username = os.getenv("MAIL_USERNAME")
    password = os.getenv("MAIL_PASSWORD")
    admin_email = os.getenv("ADMIN_EMAIL")

    subject_map = {
        "booking": "📅 Booking Inquiry",
        "information": "ℹ️ General Information", 
        "custom": "🎯 Custom Adventure Request",
        "partnership": "🤝 Partnership Opportunity",
        "other": "❓ Other"
    }
    subject_display = subject_map.get(data['subject'], data['subject'])

    msg = MIMEMultipart()
    msg['Subject'] = f"📨 New Contact Message: {subject_display}"
    msg['From'] = username
    msg['To'] = admin_email
    msg['Reply-To'] = data['email']

    email_body = f"""
    📨 NEW CONTACT MESSAGE

    👤 CONTACT INFORMATION:
    ----------------------------
    👤 Name: {data['first_name']} {data['last_name']}
    📧 Email: {data['email']}
    📞 Phone: {data.get('phone', 'Not provided')}

    📋 MESSAGE DETAILS:
    ------------------------
    🏷️ Subject: {subject_display}

    💬 Message:
    {data['message']}

    ---
    🕒 Sent: Now
    📧 Reply to: {data['email']}
    """
    msg.attach(MIMEText(email_body, 'plain', 'utf-8'))

    server = smtplib.SMTP(smtp_server, smtp_port)
    server.ehlo()
    server.starttls()
    server.ehlo()
    server.login(username, password)
    server.send_message(msg)
    server.quit()

