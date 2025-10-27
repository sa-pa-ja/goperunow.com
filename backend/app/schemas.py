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

class ContactRequest(BaseModel):
    first_name: str = Field(..., min_length=2)
    last_name: str = Field(..., min_length=2)
    email: EmailStr
    phone: Optional[str] = ""
    subject: str = Field(..., min_length=2)
    message: str = Field(..., min_length=2)

