from pydantic import BaseModel
from typing import List, Optional

class UserLogin(BaseModel):
    email: str
    password: str
    role: str

class UserRegister(BaseModel):
    email: str
    password: str
    role: str
    org_name: str
    phone: str
    ngo_reg: Optional[str] = None

class DonationCreate(BaseModel):
    title: str
    category: str
    total_persons: int
    safe_hours: int
    contact_phone: str
    address: str
    lat: Optional[float] = 13.0827
    lng: Optional[float] = 80.2707

class ReserveRequest(BaseModel):
    charity_name: str
    persons_needed: int

class VerifyOtpRequest(BaseModel):
    res_id: str
    otp_code: str
