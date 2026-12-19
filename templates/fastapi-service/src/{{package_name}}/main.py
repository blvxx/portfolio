"""FastAPI application for {{project_title}}."""

from fastapi import FastAPI

app = FastAPI(title="{{project_title}}", version="0.1.0")


@app.get("/health")
def health() -> dict[str, str]:
    return {"status": "ok"}
