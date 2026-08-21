from sqlalchemy.ext.declarative import declared_attr
from sqlalchemy.orm import DeclarativeBase
import datetime

class Base(DeclarativeBase):
    @declared_attr.directive
    def __tablename__(cls) -> str:
        # Default table name is lowercase class name pluralized
        name = cls.__name__.lower()
        if not name.endswith('s'):
            return f"{name}s"
        return name
