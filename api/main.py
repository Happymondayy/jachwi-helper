from fastapi import FastAPI

import models
from database import Base, engine
from routers import checklist

Base.metadata.create_all(bind=engine)

app = FastAPI(title="jachwi-helper API")
app.include_router(checklist.router)


@app.get("/health")
def health() -> dict[str, str]:
    return {"status": "ok"}
