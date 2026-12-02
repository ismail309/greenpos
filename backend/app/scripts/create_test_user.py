import uuid

from sqlalchemy.orm import Session

from app.core.database import SessionLocal
from app.features.auth.models import User
from app.shared.models import Status

from app.core.security import hash_password


def create_test_user():

    db: Session = SessionLocal()

    try:
        user = User(
            email="admin@greenpos.com",
            password_hash=hash_password("Admin@123"),
            first_name="System",
            last_name="Admin",
            sta_id=1,
        )

        db.add(user)
        db.commit()
        db.refresh(user)

        print("User created:")
        print(f"UUID: {user.uuid}")
        print(f"Email: {user.email}")

    finally:
        db.close()


if __name__ == "__main__":
    create_test_user()
