from sqlalchemy import select, UUID
from sqlalchemy.orm import Session

from app.features.identity.models.user import User


class AuthRepository:

    def __init__(self, db: Session):
        self.db = db

    def get_by_uuid(self, user_uuid: UUID) -> User | None:
        statement = select(User).where(User.uuid == user_uuid)

        return self.db.scalar(statement)

    def get_by_email(self, email: str) -> User | None:
        statement = select(User).where(User.email == email)

        return self.db.scalar(statement)
