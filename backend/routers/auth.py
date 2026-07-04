"""
Auth Router — Register, Login, Me, Logout endpoints.

POST /auth/register  → create account, return JWT
POST /auth/login     → verify credentials, return JWT
GET  /auth/me        → return current user profile
POST /auth/logout    → client-side token invalidation (stateless)
"""

from fastapi import APIRouter, HTTPException, status, Depends
from models.user import UserRegister, UserLogin, Token, UserOut
from services.auth_service import create_user, authenticate_user, create_access_token
from middleware.auth_middleware import get_current_user

router = APIRouter(prefix="/auth", tags=["Authentication"])


@router.post("/register", response_model=Token, status_code=status.HTTP_201_CREATED)
def register(body: UserRegister):
    """
    Create a new account.
    Returns a JWT access token on success.
    """
    user = create_user(name=body.name, email=body.email, password=body.password)
    if user is None:
        raise HTTPException(
            status_code=status.HTTP_409_CONFLICT,
            detail="An account with this email already exists.",
        )
    token = create_access_token({"sub": user.id, "email": user.email})
    return Token(access_token=token, user=user)


@router.post("/login", response_model=Token)
def login(body: UserLogin):
    """
    Authenticate with email + password.
    Returns a JWT access token on success.
    """
    user = authenticate_user(email=body.email, password=body.password)
    if user is None:
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Incorrect email or password.",
            headers={"WWW-Authenticate": "Bearer"},
        )
    token = create_access_token({"sub": user.id, "email": user.email})
    return Token(access_token=token, user=user)


@router.get("/me", response_model=UserOut)
def me(current_user: UserOut = Depends(get_current_user)):
    """Return the currently authenticated user's profile."""
    return current_user


@router.post("/logout")
def logout():
    """
    Stateless logout — the client should delete the stored token.
    (For a stateful blacklist, add token storage to Redis/DB.)
    """
    return {"message": "Logged out successfully. Please delete your token on the client."}
