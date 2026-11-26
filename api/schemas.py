from datetime import datetime
from typing import Literal

from pydantic import BaseModel, ConfigDict, Field

Category = Literal["집 구하기", "계약", "이사 준비", "입주 후"]


class ChecklistCreate(BaseModel):
    title: str = Field(min_length=1, max_length=100)
    category: Category


class ChecklistUpdate(BaseModel):
    is_done: bool


class ChecklistRead(BaseModel):
    model_config = ConfigDict(from_attributes=True)

    id: int
    title: str
    category: Category
    is_done: bool
    created_at: datetime
