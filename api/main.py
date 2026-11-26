from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

import models
from database import Base, engine
from routers import checklist

Base.metadata.create_all(bind=engine)

app = FastAPI(title="jachwi-helper API")
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000"],
    allow_methods=["*"],
    allow_headers=["*"],
)
app.include_router(checklist.router)


@app.get("/health")
def health() -> dict[str, str]:
    return {"status": "ok"}
