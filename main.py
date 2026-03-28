from fastapi import FastAPI
from pydantic import BaseModel, Field
from fastapi.middleware.cors import CORSMiddleware
from analyzer import analyze_incident
from database import save_to_db

app = FastAPI(title="Root Cause Analyzer")


app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],  # frontend connect aaganum na
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


class IncidentRequest(BaseModel):
    incident: str = Field(..., min_length=3)
    logs: str = Field(..., min_length=3)

    model_config = {
        "json_schema_extra": {
            "example": {
                "incident": "Payment API is failing for multiple users",
                "logs": "ERROR: database connection timeout after 30s"
            }
        }
    }


@app.get("/")
def home():
    return {"message": "Root Cause Analyzer API is running"}


@app.post("/analyze")
def analyze(data: IncidentRequest):
    result = analyze_incident(data.incident, data.logs)
    # save_to_db(data.incident, data.logs, result)
    return {"result": result}