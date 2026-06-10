from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from pymongo import MongoClient
from bson import ObjectId
import os

app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_methods=["*"],
    allow_headers=["*"],
)

client = MongoClient("mongodb+srv://urgenmunikar_db_user:1bwsett2Xuz1MspE@cluster0.pavcqav.mongodb.net/todos?appName=Cluster0")
db = client.todos

@app.get("/todos")
def get_todos():
    todos = list(db.todos.find())
    for todo in todos:
        todo["id"] = str(todo["_id"])
        del todo["_id"]
    return todos

@app.post("/todos")
def create_todo(todo: dict):
    db.todos.insert_one(todo)
    return {"message": "created"}

@app.delete("/todos/{id}")
def delete_todo(id: str):
    db.todos.delete_one({"_id": ObjectId(id)})
    return {"message": "deleted"}
