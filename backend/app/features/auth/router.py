from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session

from app.database.session import get_db
from app.features.auth.schemas import LoginRequest, Token
from app.features.auth.service import AuthService
from app.core.dependencies import get_current_user

from app.features.identity.models.user import User
from app.features.identity.schemas.schemas import UserResponse

router = APIRouter(prefix="/auth", tags=["Authentication"])


@router.post("/login", response_model=Token)
def login(
    login_data: LoginRequest,
    db: Session = Depends(get_db),
):
    service = AuthService(db)

    return service.login(login_data)


@router.get("/me", response_model=UserResponse)
def get_me(
    current_user: User = Depends(get_current_user),
):

    return {
        "uuid": current_user.uuid,
        "email": current_user.email,
        "first_name": current_user.first_name,
        "last_name": current_user.last_name,
        "status_code": current_user.status.code,
    }
