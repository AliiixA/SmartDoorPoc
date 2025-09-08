# main.py
from fastapi import FastAPI, Depends
from sqlalchemy import create_engine, Table, Column, Integer, String, DateTime, func
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from sqlalchemy.orm import sessionmaker, declarative_base, Session
import uvicorn

app = FastAPI(title="SmartDoor API")
# Autoriser ton front
origins = [
    "http://localhost:3000",
]

app.add_middleware(
    CORSMiddleware,
    allow_origins=origins,  # ou ["*"] pour autoriser tous les fronts (pas top en prod)
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)
# ---------------------
# Database setup -
# ---------------------
DATABASE_URL = "postgresql://smartdoor:smartdoor@localhost:5432/smartdoor"
engine = create_engine(DATABASE_URL)
SessionLocal = sessionmaker(autocommit=False, autoflush=False, bind=engine)
Base = declarative_base()


# -----------------------------
# Pydantic schemas
# -----------------------------
class UserCreate(BaseModel):
    first_name: str
    last_name: str


class UserRead(BaseModel):
    id: int
    first_name: str
    last_name: str

    class Config:
        orm_mode = True


class User(Base):
    __tablename__ = "users"
    id = Column(Integer, primary_key=True, index=True)
    first_name = Column(String, nullable=False)
    last_name = Column(String, nullable=False)
    created_at = Column(DateTime(timezone=True), server_default=func.now())


# Créer les tables si elles n’existent pas
Base.metadata.create_all(bind=engine)


# Dependency
def get_db():
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()


# ---------------------
# Endpoint simple pour ajouter un utilisateur
# ---------------------
@app.post("/users/")
def create_user(user: UserCreate, db: Session = Depends(get_db)):
    db_user = User(first_name=user.first_name, last_name=user.last_name)
    db.add(db_user)
    db.commit()
    db.refresh(db_user)
    return db_user


@app.get("/users/")
def read_users():
    # ouvrir une session
    db: Session = SessionLocal()
    try:
        # récupérer tous les utilisateurs via ORM
        users = db.query(User).all()
        return [
            {"id": u.id, "first_name": u.first_name, "last_name": u.last_name}
            for u in users
        ]
    finally:
        db.close()


if __name__ == "__main__":
    uvicorn.run(app, host="0.0.0.0", port=8000)
