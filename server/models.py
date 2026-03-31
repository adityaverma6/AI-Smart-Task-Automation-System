from pydantic import BaseModel, Field
from typing import Optional
from datetime import datetime

class TaskModel(BaseModel):
    text: str = Field(..., description="The task text or description")
    type: str = Field("Task", description="Category or type of task")
    status: str = Field("pending", description="Current status of the task")
    scheduledTime: Optional[datetime] = Field(None, description="Optional scheduled time")

    class Config:
        populate_by_name = True
        json_schema_extra = {
            "example": {
                "text": "Schedule meeting with John",
                "type": "Task",
                "status": "pending"
            }
        }
