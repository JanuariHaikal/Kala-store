from pydantic import BaseModel, Field
from typing import Optional

class ProductBase(BaseModel):
    name: str
    description: Optional[str] = None
    price: float
    stock: int = 0

# Create & add new product
class ProductCreate(ProductBase):
    pass
    stock: int = Field(default=0, ge=0)
    price: float = Field(gt=0)

# add id from database to product api
class ProductResponse(ProductBase):
    id: int

    class Config:
        from_attributes = True

#cart system with redis
class CartItem(BaseModel):
    product_id: int 
    quantity: int = Field(gt=0) #Input int harus lebih dari 0

# Order Item
class OrderItemResponse(BaseModel):
    product_id: int
    quantity: int
    price: float

    class Config:
        from_attributes = True

class OrderResponse(BaseModel):
    id: int
    session_id: str
    total_price: float
    status: str
    items: list[OrderItemResponse] = []

    class Config:
        from_attributes = True