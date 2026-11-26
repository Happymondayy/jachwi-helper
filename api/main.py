from fastapi import FastAPI

app = FastAPI(title="jachwi-helper API")


@app.get("/health")
def health() -> dict[str, str]:
    return {"status": "ok"}
