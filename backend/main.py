from fastapi import FastAPI, Depends, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from sqlalchemy.orm import Session
from typing import List
import models
import schemas
from database import engine, get_db, SessionLocal

models.Base.metadata.create_all(bind=engine)

app = FastAPI(title="Illianos Coffee Shop API", version="1.0.0")

import os

ALLOWED_ORIGINS = os.getenv("FRONTEND_URL", "http://localhost:5173").split(",") + [
    "http://localhost:3000",
    "http://localhost:5173",
]

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

MENU_SEED = [
    # Coffee
    {"name": "Espresso", "description": "Rich, bold single shot with a velvety crema", "price": 2.50, "category": "Coffee", "emoji": "☕", "is_hot": True},
    {"name": "Americano", "description": "Espresso diluted with hot water for a smooth, clean taste", "price": 3.00, "category": "Coffee", "emoji": "☕", "is_hot": True},
    {"name": "Cappuccino", "description": "Equal parts espresso, steamed milk, and thick milk foam", "price": 3.50, "category": "Coffee", "emoji": "☕", "is_hot": True},
    {"name": "Caffe Latte", "description": "Espresso with silky steamed milk and a thin layer of foam", "price": 4.00, "category": "Coffee", "emoji": "☕", "is_hot": True},
    {"name": "Flat White", "description": "Velvety microfoam milk over a double ristretto shot", "price": 4.00, "category": "Coffee", "emoji": "☕", "is_hot": True},
    {"name": "Cold Brew", "description": "12-hour cold-steeped coffee, smooth and never bitter", "price": 4.50, "category": "Coffee", "emoji": "🧊", "is_hot": False},
    {"name": "Iced Latte", "description": "Espresso poured over ice with chilled milk", "price": 4.50, "category": "Coffee", "emoji": "🧊", "is_hot": False},
    # Chai
    {"name": "Masala Chai", "description": "Aromatic Indian spiced tea with ginger, cardamom, cinnamon and cloves", "price": 3.50, "category": "Chai", "emoji": "🫖", "is_hot": True},
    {"name": "Ginger Chai", "description": "Strong black tea infused with fresh ginger and honey", "price": 3.00, "category": "Chai", "emoji": "🫖", "is_hot": True},
    {"name": "Kashmiri Kahwa", "description": "Saffron-infused green tea with rose petals and almonds", "price": 4.50, "category": "Chai", "emoji": "🫖", "is_hot": True},
    {"name": "Dirty Chai", "description": "Classic masala chai with a bold shot of espresso", "price": 4.50, "category": "Chai", "emoji": "🫖", "is_hot": True},
    {"name": "Iced Chai Latte", "description": "Chilled spiced chai concentrate with oat milk over ice", "price": 4.50, "category": "Chai", "emoji": "🧊", "is_hot": False},
    # Matcha
    {"name": "Matcha Latte", "description": "Ceremonial-grade matcha whisked with steamed oat milk", "price": 4.50, "category": "Matcha", "emoji": "🍵", "is_hot": True},
    {"name": "Iced Matcha", "description": "Vibrant matcha with cold oat milk poured over ice", "price": 5.00, "category": "Matcha", "emoji": "🍵", "is_hot": False},
    {"name": "Matcha Frappuccino", "description": "Blended matcha, milk, and ice topped with cream", "price": 5.50, "category": "Matcha", "emoji": "🍵", "is_hot": False},
    {"name": "Matcha Espresso Fusion", "description": "Double espresso layered over ceremonial matcha", "price": 5.50, "category": "Matcha", "emoji": "🍵", "is_hot": True},
    # Specials
    {"name": "Caramel Macchiato", "description": "Vanilla-infused milk, espresso shots, and caramel drizzle", "price": 5.00, "category": "Specials", "emoji": "✨", "is_hot": True},
    {"name": "Hot Chocolate", "description": "Rich Belgian dark chocolate with steamed whole milk", "price": 4.00, "category": "Specials", "emoji": "🍫", "is_hot": True},
    {"name": "Mocha", "description": "Espresso blended with dark chocolate syrup and steamed milk", "price": 4.50, "category": "Specials", "emoji": "🍫", "is_hot": True},
    {"name": "Hazelnut Latte", "description": "Espresso with house-made hazelnut syrup and steamed milk", "price": 4.50, "category": "Specials", "emoji": "✨", "is_hot": True},
    {"name": "Strawberry Smoothie", "description": "Fresh strawberries blended with yogurt and honey", "price": 5.00, "category": "Specials", "emoji": "🍓", "is_hot": False},
    # Pastries
    {"name": "Butter Croissant", "description": "Classic laminated pastry, golden and flaky", "price": 3.00, "category": "Pastries", "emoji": "🥐", "is_hot": False},
    {"name": "Blueberry Muffin", "description": "Moist muffin bursting with fresh blueberries and lemon zest", "price": 2.50, "category": "Pastries", "emoji": "🧁", "is_hot": False},
    {"name": "Cinnamon Roll", "description": "Soft roll with brown sugar cinnamon swirl and cream cheese icing", "price": 3.50, "category": "Pastries", "emoji": "🌀", "is_hot": True},
    {"name": "Almond Danish", "description": "Flaky pastry filled with almond cream and topped with toasted almonds", "price": 3.50, "category": "Pastries", "emoji": "🥐", "is_hot": False},
    {"name": "Banana Bread", "description": "Moist homestyle banana bread with walnuts", "price": 3.00, "category": "Pastries", "emoji": "🍞", "is_hot": False},
]


def seed_menu():
    db = SessionLocal()
    try:
        if db.query(models.MenuItem).count() == 0:
            for item in MENU_SEED:
                db.add(models.MenuItem(**item))
            db.commit()
    finally:
        db.close()


@app.on_event("startup")
async def startup():
    seed_menu()


@app.get("/")
def root():
    return {"message": "Welcome to Illianos Coffee Shop!", "status": "open"}


@app.get("/menu", response_model=List[schemas.MenuItemResponse])
def get_menu(db: Session = Depends(get_db)):
    return db.query(models.MenuItem).filter(models.MenuItem.is_available == True).all()


@app.get("/menu/category/{category}", response_model=List[schemas.MenuItemResponse])
def get_menu_by_category(category: str, db: Session = Depends(get_db)):
    items = db.query(models.MenuItem).filter(
        models.MenuItem.category.ilike(category),
        models.MenuItem.is_available == True
    ).all()
    return items


@app.get("/categories")
def get_categories(db: Session = Depends(get_db)):
    results = db.query(models.MenuItem.category).distinct().all()
    return [r[0] for r in results]


@app.post("/orders", response_model=schemas.OrderResponse)
def create_order(order: schemas.OrderCreate, db: Session = Depends(get_db)):
    total = 0.0
    validated_items = []

    for item in order.items:
        menu_item = db.query(models.MenuItem).filter(
            models.MenuItem.id == item.menu_item_id,
            models.MenuItem.is_available == True
        ).first()
        if not menu_item:
            raise HTTPException(status_code=404, detail=f"Menu item {item.menu_item_id} not found")
        if item.quantity < 1:
            raise HTTPException(status_code=400, detail="Quantity must be at least 1")
        total += menu_item.price * item.quantity
        validated_items.append((menu_item, item.quantity))

    db_order = models.Order(
        customer_name=order.customer_name,
        customer_email=order.customer_email,
        customer_phone=order.customer_phone,
        notes=order.notes,
        total_amount=round(total, 2),
    )
    db.add(db_order)
    db.flush()

    for menu_item, qty in validated_items:
        db.add(models.OrderItem(
            order_id=db_order.id,
            menu_item_id=menu_item.id,
            quantity=qty,
            unit_price=menu_item.price,
        ))

    db.commit()
    db.refresh(db_order)
    return db_order


@app.get("/orders", response_model=List[schemas.OrderResponse])
def get_orders(db: Session = Depends(get_db)):
    return db.query(models.Order).order_by(models.Order.created_at.desc()).all()


@app.get("/orders/{order_id}", response_model=schemas.OrderResponse)
def get_order(order_id: int, db: Session = Depends(get_db)):
    order = db.query(models.Order).filter(models.Order.id == order_id).first()
    if not order:
        raise HTTPException(status_code=404, detail="Order not found")
    return order


@app.put("/orders/{order_id}/status")
def update_status(order_id: int, status: str, db: Session = Depends(get_db)):
    valid = ["pending", "preparing", "ready", "completed", "cancelled"]
    if status not in valid:
        raise HTTPException(status_code=400, detail=f"Invalid status. Must be one of: {valid}")
    order = db.query(models.Order).filter(models.Order.id == order_id).first()
    if not order:
        raise HTTPException(status_code=404, detail="Order not found")
    order.status = status
    db.commit()
    return {"message": "Status updated", "order_id": order_id, "status": status}
