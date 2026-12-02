from typing import TYPE_CHECKING
from sqlalchemy import String, CHAR
from sqlalchemy.orm import Mapped, mapped_column, relationship

from app.core.database import Base

if TYPE_CHECKING:
    from app.features.auth.models import User


class Status(Base):

    __tablename__ = "statuses"

    sta_id: Mapped[int] = mapped_column(
        primary_key=True, autoincrement=True, index=True
    )

    code: Mapped[str] = mapped_column(CHAR(3), unique=True, nullable=False)

    name: Mapped[str] = mapped_column(String(50), unique=True, nullable=False)

    description: Mapped[str | None] = mapped_column(String(255), nullable=True)

    users: Mapped[list["User"]] = relationship("User", back_populates="status")
