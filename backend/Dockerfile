FROM python:3.11-slim

WORKDIR /app

COPY requirements.txt .
RUN pip install --no-cache-dir -r requirements.txt

COPY app/ ./app
COPY .env .env

EXPOSE 8000

# Si usas FastAPI con Uvicorn:
CMD ["uvicorn", "app.main:app", "--host", "0.0.0.0", "--port", "8000"]

# Si usas Flask, cambia el CMD por:
# CMD ["python", "app/main.py"]

