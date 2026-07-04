"""
Auth Service — JWT creation/verification and password hashing.

Uses:
  - python-jose  for JWT encoding/decoding
  - passlib      for bcrypt password hashing
  - In-memory dict as a simple user store (swap for a DB in production)
"""

import os
import uuid
from datetime import datetime, timedelta, timezone
from typing import Optional

from jose import JWTError, jwt
import bcrypt
from dotenv import load_dotenv

from models.user import UserOut, TokenData

load_dotenv()

# ── Config ────────────────────────────────────────────────────────────────────
SECRET_KEY: str = os.getenv("JWT_SECRET_KEY", "change-me-in-production-super-secret-key-32chars")
ALGORITHM: str = os.getenv("JWT_ALGORITHM", "HS256")
EXPIRE_MINUTES: int = int(os.getenv("JWT_EXPIRE_MINUTES", "1440"))  # 24 hours

# ── Password hashing ──────────────────────────────────────────────────────────
# Use direct bcrypt calls to avoid passlib/bcrypt compatibility issues.
# bcrypt limits passwords to 72 bytes, so we truncate manually before hashing.


def _truncate_password(plain: str) -> bytes:
    return plain.encode("utf-8")[:72]


def hash_password(plain: str) -> str:
    truncated = _truncate_password(plain)
    hashed = bcrypt.hashpw(truncated, bcrypt.gensalt())
    return hashed.decode("utf-8")


def verify_password(plain: str, hashed: str) -> bool:
    truncated = _truncate_password(plain)
    return bcrypt.checkpw(truncated, hashed.encode("utf-8"))


# ── In-memory user store ──────────────────────────────────────────────────────
# { email: { id, name, email, hashed_password, role } }
_users: dict[str, dict] = {}


def create_user(name: str, email: str, password: str) -> Optional[UserOut]:
    """Register a new user. Returns None if email already exists."""
    if email in _users:
        return None
    user_id = str(uuid.uuid4())
    _users[email] = {
        "id": user_id,
        "name": name,
        "email": email,
        "hashed_password": hash_password(password),
        "role": "user",
    }
    return UserOut(id=user_id, name=name, email=email, role="user")


def authenticate_user(email: str, password: str) -> Optional[UserOut]:
    """Verify credentials. Returns UserOut or None."""
    record = _users.get(email)
    if not record:
        return None
    if not verify_password(password, record["hashed_password"]):
        return None
    return UserOut(
        id=record["id"],
        name=record["name"],
        email=record["email"],
        role=record["role"],
    )


def get_user_by_id(user_id: str) -> Optional[UserOut]:
    for record in _users.values():
        if record["id"] == user_id:
            return UserOut(
                id=record["id"],
                name=record["name"],
                email=record["email"],
                role=record["role"],
            )
    return None


# ── JWT helpers ───────────────────────────────────────────────────────────────

def create_access_token(data: dict, expires_delta: Optional[timedelta] = None) -> str:
    to_encode = data.copy()
    expire = datetime.now(timezone.utc) + (
        expires_delta if expires_delta else timedelta(minutes=EXPIRE_MINUTES)
    )
    to_encode.update({"exp": expire})
    return jwt.encode(to_encode, SECRET_KEY, algorithm=ALGORITHM)


def decode_access_token(token: str) -> Optional[TokenData]:
    try:
        payload = jwt.decode(token, SECRET_KEY, algorithms=[ALGORITHM])
        user_id: str = payload.get("sub")
        email: str = payload.get("email")
        if user_id is None:
            return None
        return TokenData(user_id=user_id, email=email)
    except JWTError:
        return None
