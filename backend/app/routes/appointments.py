from fastapi import APIRouter, Depends
from app.services import nlp_engine

router = APIRouter()

@router.post("/process")
def process_voices_command(command: str):
    response = nlp_engine.process_command(command)
    return {"response": response}