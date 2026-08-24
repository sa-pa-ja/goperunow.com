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

