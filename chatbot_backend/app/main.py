from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from app.api.router import api_router
from app.core.config import cfg


def create_app() -> FastAPI:
    app = FastAPI(
        title=cfg.app_name,
        description="AI-powered chatbot backend for Suprava Maharjan's portfolio",
        version="1.0.0",
    )

    app.add_middleware(
        CORSMiddleware,
        allow_origins=cfg.cors_origins,
        allow_credentials=cfg.cors_allow_credentials,
        allow_methods=cfg.cors_allow_methods,
        allow_headers=cfg.cors_allow_headers,
    )

    app.include_router(api_router, prefix="/api")
    return app


app = create_app()
