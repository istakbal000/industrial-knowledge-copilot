"""
get_current_user FastAPI dependency.

Usage:
    @router.get("/protected")
    def protected(user: UserOut = Depends(get_current_user)):
        ...

When AUTH_ENABLED=false in .env, returns a dummy guest user so existing
endpoints keep working without tokens during development.
"""

import os
from fastapi import Depends, HTTPException, status
from fastapi.security import OAuth2PasswordBearer
from dotenv import load_dotenv

from services.auth_service import decode_access_token, get_user_by_id
from models.user import UserOut

load_dotenv()

AUTH_ENABLED: bool = os.getenv("AUTH_ENABLED", "true").lower() == "true"

oauth2_scheme = OAuth2PasswordBearer(tokenUrl="/auth/login", auto_error=False)

# Dummy user returned when AUTH_ENABLED=false
_GUEST = UserOut(id="guest", name="Developer", email="dev@localhost", role="admin")


def get_current_user(token: str = Depends(oauth2_scheme)) -> UserOut:
    """Extract and validate JWT; raise 401 if invalid (when auth is enabled)."""
    if not AUTH_ENABLED:
        return _GUEST

    if not token:
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Not authenticated",
            headers={"WWW-Authenticate": "Bearer"},
        )

    token_data = decode_access_token(token)
    if token_data is None:
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Invalid or expired token",
            headers={"WWW-Authenticate": "Bearer"},
        )

    user = get_user_by_id(token_data.user_id)
    if user is None:
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="User not found",
            headers={"WWW-Authenticate": "Bearer"},
        )
    return user
