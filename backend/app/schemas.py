from pydantic import BaseModel, EmailStr, Field, validator
from typing import Optional

class BookingRequest(BaseModel):
    tour: str = Field(..., min_length=2)
    date: str = Field(..., min_length=4)
    guests: int
    first_name: str = Field(..., min_length=2)
    last_name: str = Field(..., min_length=2)
    email: EmailStr
    phone: str = Field(..., min_length=5)
    experience: str = Field(..., min_length=2)
    message: Optional[str] = ""

class PaymentBookingRequest(BookingRequest):
    # `culqi_token` is a one-time token produced by Culqi's checkout in the
    # browser (SAQ-A flow) — the raw card number/CVV never reaches this API.
    culqi_token: str = Field(..., min_length=10)
    amount: float = Field(..., gt=0)
    currency_code: str = Field(default="USD", min_length=3, max_length=3)

class ContactRequest(BaseModel):
    first_name: str = Field(..., min_length=2)
    last_name: str = Field(..., min_length=2)
    email: EmailStr
    phone: Optional[str] = ""
    subject: str = Field(..., min_length=2)
    message: str = Field(..., min_length=2)

class ComplaintRequest(BaseModel):
    """Hoja de Reclamación — Peru's mandatory 'Libro de Reclamaciones' fields
    (D.S. N.° 101-2022-PCM), collected via the virtual complaints book form.
    """
    complaint_type: str = Field(..., min_length=2)
    full_name: str = Field(..., min_length=2)
    document_type: str = Field(..., min_length=2)
    document_number: str = Field(..., min_length=2)
    address: Optional[str] = ""
    phone: str = Field(..., min_length=5)
    email: EmailStr
    is_minor: bool = False
    guardian_name: Optional[str] = ""
    guardian_document: Optional[str] = ""
    service_description: str = Field(..., min_length=2)
    service_date: Optional[str] = ""
    claimed_amount: Optional[str] = ""
    detail: str = Field(..., min_length=5)
    request: str = Field(..., min_length=2)
    accepted_terms: bool

    @validator("complaint_type")
    def complaint_type_must_be_known(cls, v):
        if v not in ("reclamo", "queja"):
            raise ValueError("complaint_type debe ser 'reclamo' o 'queja'.")
        return v

    @validator("accepted_terms")
    def must_accept_terms(cls, v):
        if not v:
            raise ValueError("La declaración jurada debe ser aceptada.")
        return v

    @validator("guardian_name", always=True)
    def guardian_name_required_if_minor(cls, v, values):
        if values.get("is_minor") and not (v or "").strip():
            raise ValueError(
                "El nombre del padre/madre o apoderado es obligatorio para menores de edad."
            )
        return v

