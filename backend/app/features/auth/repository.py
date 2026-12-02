from sqlalchemy import select, UUID
from sqlalchemy.orm import Session

from app.features.auth.models import User


class AuthRepository:

    def __init__(self, db: Session):
        self.db = db

    def get_by_uuid(self, user_uuid: UUID) -> User | None:
        statement = select(User).where(User.uuid == user_uuid)

        return self.db.scalar(statement)

    def get_by_email(self, email: str) -> User | None:
        statement = select(User).where(User.email == email)

        return self.db.scalar(statement)

    def create(self, user: User) -> User:
        self.db.add(user)
        self.db.commit()
        self.db.refresh(user)

        return user

    def update(self, user: User) -> User:
        self.db.commit()
        self.db.refresh(user)

        return user
