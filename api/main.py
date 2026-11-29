import os

from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

import models
from database import Base, engine
from routers import checklist

Base.metadata.create_all(bind=engine)

# 쉼표로 여러 주소 허용. 예: "http://localhost:3000,https://jachwi-helper.vercel.app"
ALLOWED_ORIGINS: list[str] = [
    origin.strip()
    for origin in os.environ.get("ALLOWED_ORIGINS", "http://localhost:3000").split(",")
    if origin.strip()
]

app = FastAPI(title="jachwi-helper API")
app.add_middleware(
    CORSMiddleware,
    allow_origins=ALLOWED_ORIGINS,
    allow_methods=["*"],
    allow_headers=["*"],
)
app.include_router(checklist.router)


@app.get("/health")
def health() -> dict[str, str]:
    return {"status": "ok"}
