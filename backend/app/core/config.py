import os
from typing import List, Union, Optional
from pydantic_settings import BaseSettings, SettingsConfigDict
from pydantic import model_validator, field_validator

class Settings(BaseSettings):
    PROJECT_NAME: str = "Falgoon Little Star Nursery API"
    VERSION: str = "1.0.0"
    API_V1_STR: str = "/api/v1"
    
    # Environment
    ENVIRONMENT: str = "development"
    
    # Database individual credentials
    POSTGRES_SERVER: str = "postgres"
    POSTGRES_USER: str = "postgres"
    POSTGRES_PASSWORD: str = "postgrespassword"
    POSTGRES_DB: str = "falgoon_nursery"
    POSTGRES_PORT: str = "5432"
    
    # Database connection URLs (optional in .env, dynamically constructed if omitted)
    DATABASE_URL: Optional[str] = None
    DATABASE_URL_SYNC: Optional[str] = None

    # JWT Authentication
    JWT_SECRET_KEY: str = "falgoon_nursery_super_secret_jwt_key_2026_change_in_prod"
    JWT_ALGORITHM: str = "HS256"
    ACCESS_TOKEN_EXPIRE_MINUTES: int = 1440  # 24 hours

    # Initial Administrator Account
    INITIAL_ADMIN_EMAIL: str = "admin@falgoonlittlestar.co.uk"
    INITIAL_ADMIN_PASSWORD: str = "AdminPass123!*"

    # Media Upload Directory
    UPLOAD_DIR: str = "/app/uploads"
    
    # CORS
    BACKEND_CORS_ORIGINS: Union[List[str], str] = [
        "http://localhost:3000",
        "http://localhost:3009",
        "http://localhost:8000",
        "http://localhost:8009",
        "http://127.0.0.1:3000",
        "http://127.0.0.1:3009",
        "http://frontend:3000",
        "*"
    ]

    @field_validator("BACKEND_CORS_ORIGINS", mode="before")
    @classmethod
    def parse_cors_origins(cls, v: Union[str, List[str]]) -> List[str]:
        if isinstance(v, str) and not v.startswith("["):
            return [i.strip() for i in v.split(",") if i.strip()]
        return v

    @model_validator(mode="after")
    def assemble_db_urls(self) -> "Settings":
        # If DATABASE_URL is not explicitly provided in .env or system env, build it dynamically
        if not self.DATABASE_URL:
            self.DATABASE_URL = (
                f"postgresql+asyncpg://{self.POSTGRES_USER}:{self.POSTGRES_PASSWORD}@"
                f"{self.POSTGRES_SERVER}:{self.POSTGRES_PORT}/{self.POSTGRES_DB}"
            )
        # If DATABASE_URL_SYNC is not explicitly provided, build it dynamically
        if not self.DATABASE_URL_SYNC:
            self.DATABASE_URL_SYNC = (
                f"postgresql://{self.POSTGRES_USER}:{self.POSTGRES_PASSWORD}@"
                f"{self.POSTGRES_SERVER}:{self.POSTGRES_PORT}/{self.POSTGRES_DB}"
            )
        return self

    # Look for .env in current directory and parent directory (useful when running from backend/)
    model_config = SettingsConfigDict(
        env_file=(".env", "../.env", ".env.local"),
        env_file_encoding="utf-8",
        case_sensitive=False,
        extra="allow"
    )

settings = Settings()