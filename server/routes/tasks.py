from fastapi import APIRouter, Request, HTTPException
from fastapi.encoders import jsonable_encoder
from datetime import datetime
from models import TaskModel
from utils.ai_parser import parse_task_intent
from bson import ObjectId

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
    
    # Only parse if they didn't manually set priority/category properties
    if task_dict.get("type") == "Task" and task_dict.get("priority") == "medium" and task_dict.get("scheduledTime") is None:
        ai_data = parse_task_intent(task.text)
        task_dict["type"] = ai_data.get("type", "Task")
        task_dict["priority"] = ai_data.get("priority", "medium")
        if ai_data.get("scheduledTime"):
            task_dict["scheduledTime"] = ai_data["scheduledTime"]

    try:
        new_task = db["tasks"].insert_one(task_dict)
        created_task = db["tasks"].find_one({"_id": new_task.inserted_id})
        created_task["_id"] = str(created_task["_id"])
        return created_task
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Failed to create task: {str(e)}")

@router.put("/{task_id}")
def update_task(task_id: str, request: Request, task_update: dict):
    """Update a task's status or other fields."""
    db = getattr(request.app, "database", None)
    if db is None:
        raise HTTPException(status_code=500, detail="Database connection failed")
        
    try:
        updated = db["tasks"].find_one_and_update(
            {"_id": ObjectId(task_id)},
            {"$set": task_update},
            return_document=True
        )
        if not updated:
            raise HTTPException(status_code=404, detail="Task not found")
            
        updated["_id"] = str(updated["_id"])
        return updated
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Failed to update task: {str(e)}")

@router.delete("/{task_id}")
def delete_task(task_id: str, request: Request):
    """Delete a task."""
    db = getattr(request.app, "database", None)
    if db is None:
        raise HTTPException(status_code=500, detail="Database connection failed")
        
    try:
        result = db["tasks"].delete_one({"_id": ObjectId(task_id)})
        if result.deleted_count == 0:
            raise HTTPException(status_code=404, detail="Task not found")
        return {"message": "Task deleted successfully"}
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Failed to delete task: {str(e)}")
