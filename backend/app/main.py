from fastapi import FastAPI
from app.routes import auth, appointments

app = FastAPI()

app.include_router(auth.router, prefix="/auth")
app.include_router(appointments.router, prefix="/appointments")