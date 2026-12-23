from uuid import uuid4

from sqlalchemy.orm import Session

from app.database.session import SessionLocal
from app.features.identity.models.user import User
from app.features.identity.models.person import Person
from app.features.organizations.models.platform import Platform
from app.shared.models.status import Status
from app.features.organizations.models.organization import Organization
from app.features.organizations.models.branch import Branch
from app.features.organizations.models.designation import Designation
from app.core.security import hash_password


def create_test_user():

    db: Session = SessionLocal()

    try:

        existing_user = (
            db.query(User).filter(User.email == "admin1@greenpos.com").first()
        )

        if existing_user:
            print("Admin user already exists")
            return

        platform = db.query(Platform).filter(Platform.code == "greenpos-pk").first()

        if not platform:
            raise Exception("Platform not found")

        active_status = (
            db.query(Status)
            .filter(Status.type == "user", Status.code == "active")
            .first()
        )

        if not active_status:
            raise Exception("User active status not found")

        person = Person(
            uuid=uuid4(),
            platform_id=platform.platform_id,
            first_name="System",
            last_name="Admin",
            display_name="System Admin",
            phone="+923001234567",
        )

        db.add(person)
        db.flush()

        user = User(
            uuid=uuid4(),
            platform_id=platform.platform_id,
            person_id=person.person_id,
            email="admin1@greenpos.com",
            password_hash=hash_password("Admin@123"),
            status_id=active_status.status_id,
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
