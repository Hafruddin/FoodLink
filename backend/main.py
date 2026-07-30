from fastapi import FastAPI, HTTPException, status
from fastapi.middleware.cors import CORSMiddleware
from models import DonationCreate, ReserveRequest, VerifyOtpRequest, UserLogin, UserRegister
from database import db

app = FastAPI(title="MEAL SHARE Backend API", version="2.0.0")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.get("/api/v1/health")
def health_check():
    return {"status": "HEALTHY", "system": "MEAL SHARE AI System"}

@app.post("/api/v1/auth/login")
def login(user: UserLogin):
    return {
        "status": "SUCCESS",
        "message": f"Successfully logged into {user.role} Portal",
        "user": {
            "email": user.email,
            "role": user.role,
            "token": "bearer_sample_jwt_token_2026"
        }
    }

@app.post("/api/v1/auth/register")
def register(user: UserRegister):
    return {
        "status": "SUCCESS",
        "message": f"Account created for {user.org_name}",
        "user": {
            "email": user.email,
            "org_name": user.org_name,
            "role": user.role
        }
    }

@app.get("/api/v1/donations")
def get_donations():
    return {"status": "SUCCESS", "donations": db.list_donations()}

@app.post("/api/v1/donations", status_code=status.HTTP_201_CREATED)
def create_donation(donation: DonationCreate):
    new_item = db.add_donation(donation.dict())
    return {"status": "SUCCESS", "message": "Food item posted successfully", "donation": new_item}

@app.post("/api/v1/donations/{donation_id}/reserve")
def reserve_donation(donation_id: str, req: ReserveRequest):
    result = db.reserve_donation(donation_id, req.charity_name, req.persons_needed)
    if not result:
        raise HTTPException(status_code=400, detail="Cannot reserve specified quantity.")
    return {"status": "SUCCESS", "message": "Food reserved successfully", "reservation": result}

@app.post("/api/v1/donations/{donation_id}/verify-otp")
def verify_otp(donation_id: str, req: VerifyOtpRequest):
    success = db.verify_otp(donation_id, req.res_id, req.otp_code)
    if not success:
        raise HTTPException(status_code=400, detail="Invalid OTP code.")
    return {"status": "SUCCESS", "message": "Handover verified and marked as collected"}
