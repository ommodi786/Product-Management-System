from typing import Optional
from pydantic import BaseModel, Field

class Product(BaseModel):
    id: Optional[int] = 0
    name: str
    price: int
    description: str