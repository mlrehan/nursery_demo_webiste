import os
from fastapi import FastAPI, Depends
from fastapi.middleware.cors import CORSMiddleware
from fastapi.staticfiles import StaticFiles
from sqlalchemy import text
from sqlalchemy.ext.asyncio import AsyncSession

from app.core.config import settings
from app.db.session import get_db

from app.api.v1.public import site as public_site
from app.api.v1.public import enquiries as public_enquiries
from app.api.v1.admin import auth as admin_auth
from app.api.v1.admin import cms as admin_cms
from app.api.v1.admin import media as admin_media
from app.api.v1.admin import rbac as admin_rbac
from app.api.v1.admin import announcements as admin_announcements

app = FastAPI(
    title=settings.PROJECT_NAME,
    version=settings.VERSION,
    openapi_url=f"{settings.API_V1_STR}/openapi.json",
    docs_url=f"{settings.API_V1_STR}/docs"
)

# CORS configuration
app.add_middleware(
    CORSMiddleware,
    allow_origins=settings.BACKEND_CORS_ORIGINS,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Mount local uploads directory for development & persistent storage
os.makedirs(settings.UPLOAD_DIR, exist_ok=True)
app.mount("/uploads", StaticFiles(directory=settings.UPLOAD_DIR), name="uploads")

# Health check verifying both application and PostgreSQL database readiness
@app.get("/health")
async def health_check(db: AsyncSession = Depends(get_db)):
    try:
        await db.execute(text("SELECT 1"))
        return {
            "status": "healthy",
            "app": settings.PROJECT_NAME,
            "version": settings.VERSION,
            "database": "connected"
        }
    except Exception as e:
        return {
            "status": "unhealthy",
            "database": "disconnected",
            "error": str(e)
        }

# Include API v1 routes
app.include_router(public_site.router, prefix=f"{settings.API_V1_STR}/public", tags=["Public Content"])
app.include_router(public_enquiries.router, prefix=f"{settings.API_V1_STR}/public", tags=["Public Enquiries & Tours"])

app.include_router(admin_auth.router, prefix=f"{settings.API_V1_STR}/admin/auth", tags=["Admin Auth & Users"])
app.include_router(admin_cms.router, prefix=f"{settings.API_V1_STR}/admin", tags=["Admin CMS"])
app.include_router(admin_media.router, prefix=f"{settings.API_V1_STR}/admin/media", tags=["Admin Media Library"])
app.include_router(admin_rbac.router, prefix=f"{settings.API_V1_STR}/admin/rbac", tags=["Admin RBAC Matrix"])
app.include_router(admin_announcements.router, prefix=f"{settings.API_V1_STR}/admin/announcements", tags=["Admin Announcements"])

if __name__ == "__main__":
    import uvicorn
    uvicorn.run("main:app", host="0.0.0.0", port=8000, reload=True)
