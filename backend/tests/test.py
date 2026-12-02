from models.person import Person
from models.student import Student
from models.teacher import Teacher
from services.student_service import StudentService
from validators.student_validator import *
from utils.console import *

# service = StudentService()

student = Student(
    1,
    "Ismail",
    "sardar ahmed",
    33,
    "male",
    "ismail309@yahoo.com",
    "03022586500",
    "BSC",
    "02-10-2022",
)

print(student.__str__())


student = Teacher(
    1,
    "Liquat",
    "Ali",
    54,
    "male",
    "liquat@yahoo.com",
    "030175845680",
    "02-10-2001",
    104000,
)

print(student.__str__())
