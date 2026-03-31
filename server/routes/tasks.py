from fastapi import APIRouter, Request, HTTPException
from fastapi.encoders import jsonable_encoder
from datetime import datetime
from models import TaskModel

router = APIRouter()

@router.get("/")
def get_tasks(request: Request):
    """Fetch all tasks from MongoDB."""
    try:
        db = getattr(request.app, "database", None)
        if db is None:
            return []
            
        tasks = list(db["tasks"].find(limit=100))
        # Convert ObjectId to string for JSON serialization
        for task in tasks:
            task["_id"] = str(task["_id"])
        return tasks
    except Exception as e:
        print(f"Error fetching tasks: {e}")
        return []

@router.post("/")
def create_task(request: Request, task: TaskModel):
    """Create a new task in MongoDB."""
    db = getattr(request.app, "database", None)
    if db is None:
        raise HTTPException(status_code=500, detail="Database connection failed")
        
    task_dict = jsonable_encoder(task)
    # Give it a creation timestamp if not present
    task_dict["createdAt"] = datetime.utcnow().isoformat()
    
    try:
        new_task = db["tasks"].insert_one(task_dict)
        created_task = db["tasks"].find_one({"_id": new_task.inserted_id})
        created_task["_id"] = str(created_task["_id"])
        return created_task
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Failed to create task: {str(e)}")
