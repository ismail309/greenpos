from fastapi import HTTPException, status
from sqlalchemy.orm import Session

# from app.features.auth.repository import AuthRepository
from app.features.identity.repository import UserRepository
from app.features.auth.schemas import LoginRequest, Token
from app.core.security import verify_password, create_access_token


class AuthService:

    def __init__(self, db: Session):
        self.user_repo = UserRepository(db)

    def login(self, login_data: LoginRequest) -> Token:

        user = self.user_repo.get_by_email(login_data.email)

        if not user:
            raise HTTPException(
                status_code=status.HTTP_401_UNAUTHORIZED,
                detail="Invalid email or password",
            )

        if not verify_password(login_data.password, user.password_hash):
            raise HTTPException(
                status_code=status.HTTP_401_UNAUTHORIZED,
                detail="Invalid email or password",
            )

        if user.status.type != "user" or user.status.code != "active":
            raise HTTPException(
                status_code=status.HTTP_403_FORBIDDEN, detail="User account is inactive"
            )

        access_token = create_access_token(data={"sub": str(user.uuid)})

        return Token(access_token=access_token, token_type="bearer")
