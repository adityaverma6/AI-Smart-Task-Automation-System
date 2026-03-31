from pydantic import BaseModel, Field
from typing import Optional
from datetime import datetime

class TaskModel(BaseModel):
    text: str = Field(..., description="The task text or description")
    type: str = Field("Task", description="Category or type of task (e.g., meeting, development, email)")
    status: str = Field("pending", description="Current status of the task")
    priority: str = Field("medium", description="Priority level of the task: low, medium, high")
    scheduledTime: Optional[str] = Field(None, description="Optional scheduled time as an ISO string")

    class Config:
        populate_by_name = True
        json_schema_extra = {
            "example": {
                "text": "Schedule meeting with John",
                "type": "Task",
                "status": "pending"
            }
        }
