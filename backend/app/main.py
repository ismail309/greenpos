from fastapi import FastAPI
import app.database.registry
from fastapi.middleware.cors import CORSMiddleware
from app.features.auth.router import router as auth_router

app = FastAPI(title="GreenPOS API", version="1.0.0")

app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://localhost:5173",
    ],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(auth_router)


@app.get("/health")
def health_check():
    return {"status": "ok", "application": "GreenPOS"}
