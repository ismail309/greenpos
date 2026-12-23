from pydantic import BaseModel, ConfigDict, EmailStr
from uuid import UUID


class UserResponse(BaseModel):

    uuid: UUID
    email: EmailStr
    first_name: str
    last_name: str | None
    status_code: str

    model_config = ConfigDict(from_attributes=True)

    @classmethod
    def from_user(cls, user):

        return cls(
            uuid=user.uuid,
            email=user.email,
            first_name=user.first_name,
            last_name=user.last_name,
            status_code=user.status.code,
        )
