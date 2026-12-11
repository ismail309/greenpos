from sqlalchemy.orm import Session

from app.core.database import SessionLocal
from app.features.auth.models import User
from app.shared.models import Status
from app.core.security import hash_password


def create_test_user():

    db: Session = SessionLocal()

    try:
        existing_user = (
            db.query(User).filter(User.email == "admin@greenpos.com").first()
        )

        if existing_user:
            print("Admin user already exists")
            return

        active_status = db.query(Status).filter(Status.code == "act").first()

        if not active_status:
            raise Exception("Active status not found")

        user = User(
            email="admin@greenpos.com",
            password_hash=hash_password("Admin@123"),
            first_name="System",
            last_name="Admin",
            sta_id=active_status.sta_id,
        )

        db.add(user)
        db.commit()
        db.refresh(user)

        print("User created:")
        print(f"UUID: {user.uuid}")
        print(f"Email: {user.email}")

    except Exception:
        db.rollback()
        raise

    finally:
        db.close()


if __name__ == "__main__":
    create_test_user()
