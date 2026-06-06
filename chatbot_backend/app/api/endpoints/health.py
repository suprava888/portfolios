from fastapi import APIRouter
from app.core.config import cfg

router = APIRouter()


@router.get("/health")
async def health_check() -> dict[str, str]:
    return {"status": "ok", "app": cfg.app_name, "env": cfg.app_env}
