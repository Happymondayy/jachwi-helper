from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy import select
from sqlalchemy.orm import Session

from database import get_db
from models import ChecklistItem
from schemas import ChecklistCreate, ChecklistRead, ChecklistUpdate

router = APIRouter(prefix="/checklist", tags=["checklist"])


@router.get("", response_model=list[ChecklistRead])
def list_items(db: Session = Depends(get_db)) -> list[ChecklistItem]:
    items = db.scalars(select(ChecklistItem).order_by(ChecklistItem.id))
    return list(items)


@router.post("", response_model=ChecklistRead, status_code=201)
def create_item(data: ChecklistCreate, db: Session = Depends(get_db)) -> ChecklistItem:
    item = ChecklistItem(title=data.title, category=data.category)
    db.add(item)
    db.commit()
    db.refresh(item)
    return item


def get_item_or_404(item_id: int, db: Session) -> ChecklistItem:
    item = db.get(ChecklistItem, item_id)
    if item is None:
        raise HTTPException(status_code=404, detail="항목을 찾을 수 없습니다")
    return item


@router.patch("/{item_id}", response_model=ChecklistRead)
def update_item(
    item_id: int, data: ChecklistUpdate, db: Session = Depends(get_db)
) -> ChecklistItem:
    item = get_item_or_404(item_id, db)
    item.is_done = data.is_done
    db.commit()
    db.refresh(item)
    return item


@router.delete("/{item_id}", status_code=204)
def delete_item(item_id: int, db: Session = Depends(get_db)) -> None:
    item = get_item_or_404(item_id, db)
    db.delete(item)
    db.commit()
