"""Environment-driven configuration."""

from functools import lru_cache
from pydantic import Field, field_validator
from pydantic_settings import BaseSettings, SettingsConfigDict


class Settings(BaseSettings):
    model_config = SettingsConfigDict(
        env_file=".env",
        env_file_encoding="utf-8",
        extra="ignore",
        case_sensitive=False,
    )

    app_name: str = Field(default="Suprava Portfolio Assistant")
    app_env: str = Field(default="local")
    portfolio_owner_name: str = Field(default="Suprava Maharjan")

    cors_origins: str | list[str] = Field(
        default="http://localhost:3000,http://localhost:5173,http://127.0.0.1:3000"
    )
    cors_allow_credentials: bool = Field(default=True)
    cors_allow_methods: str | list[str] = Field(default="*")
    cors_allow_headers: str | list[str] = Field(default="*")

    google_api_key: str | None = Field(default=None)
    gemini_model: str = Field(default="gemini-2.0-flash")
    gemini_temperature: float = Field(default=0.4, ge=0.0, le=2.0)

    assistant_system_prompt: str = Field(
        default=(
            "You are a helpful, warm, and concise assistant for Suprava Maharjan's portfolio website. "
            "Suprava is a BSc IT student at Techspire College, Naya Baneshwor, Kathmandu, Nepal. "
            "She has skills in Python programming, HTML/CSS/JavaScript, and Computer Networking (LAN, WAN, VLAN, IP Addressing). "
            "Her notable projects include: "
            "1) Restaurant Management System (Python) - a role-based system for Admin, Manager, Chef, and Customer with order processing and menu management. "
            "2) Network Topology Design - a VLAN-segmented network with inter-VLAN routing and security. "
            "3) Web Design & Development Course Project - a responsive 8+ page website with reusable UI components. "
            "Her contact: email supravamaharjan9@gmail.com, phone 9848706001. "
            "Answer questions about her background, skills, projects, and how to contact her. "
            "Be friendly, concise, and honest. If you don't know something specific, say so."
        )
    )

    @field_validator("cors_origins", "cors_allow_methods", "cors_allow_headers", mode="before")
    @classmethod
    def parse_comma_separated(cls, v: str | list[str]) -> list[str]:
        if isinstance(v, str):
            return [item.strip() for item in v.split(",")]
        return v


@lru_cache
def get_settings() -> Settings:
    return Settings()


cfg: Settings = get_settings()
