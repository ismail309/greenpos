from fastapi import FastAPI
import app.core.models
from app.features.auth.router import router as auth_router

app = FastAPI(title="GreenPOS API", version="1.0.0")

app.include_router(auth_router)


@app.get("/health")
def health_check():
    return {"status": "ok", "application": "GreenPOS"}
