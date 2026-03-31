import os
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from pymongo import MongoClient
from dotenv import load_dotenv

from routes import tasks, upload

load_dotenv()

app = FastAPI(title="AI Task Automation API")

# Configure CORS
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Initialize MongoDB client when the app starts
@app.on_event("startup")
def startup_db_client():
    mongo_uri = os.getenv("MONGO_URI")
    if getattr(app, "mongodb_client", None) is None:
        try:
            app.mongodb_client = MongoClient(mongo_uri)
            app.database = app.mongodb_client["ai_task_db"]
            print("Connected to the MongoDB database!")
        except Exception as e:
            print(f"Failed to connect to MongoDB: {e}")

@app.on_event("shutdown")
def shutdown_db_client():
    if getattr(app, "mongodb_client", None):
        app.mongodb_client.close()

# Include Routers
app.include_router(tasks.router, prefix="/api/tasks", tags=["tasks"])
app.include_router(upload.router, prefix="/api/upload", tags=["upload"])

@app.get("/")
def read_root():
    return {"message": "Welcome to the AI Task Automation API!"}
