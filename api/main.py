from fastapi import FastAPI

import models
from database import Base, engine

Base.metadata.create_all(bind=engine)

app = FastAPI(title="jachwi-helper API")


@app.get("/health")
def health() -> dict[str, str]:
    return {"status": "ok"}
