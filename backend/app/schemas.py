from pydantic import BaseModel, EmailStr, Field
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

