from fastapi import FastAPI

app = FastAPI(
    title="Fitness Recommendation Service",
    description="Phase 1 service scaffold; recommendation logic is not implemented.",
    version="0.1.0",
)


@app.get("/health")
def health_check() -> dict[str, str]:
    return {"status": "ok", "service": "ai-model"}
