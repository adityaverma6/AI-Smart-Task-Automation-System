import fitz  # PyMuPDF
import os
from openai import OpenAI

def extract_text_from_pdf(file_bytes: bytes) -> str:
    """Extract all text from the given PDF bytes."""
    text = ""
    try:
        # Open PDF from memory
        pdf_document = fitz.open(stream=file_bytes, filetype="pdf")
        
        for page_num in range(len(pdf_document)):
            page = pdf_document.load_page(page_num)
            text += page.get_text()
            
        return text
    except Exception as e:
        print(f"PDF Parsing error: {e}")
        return ""

def generate_summary(text: str) -> str:
    """Send text to OpenAI to generate a tasks summary."""
    api_key = os.getenv("OPENAI_API_KEY")
    if not api_key or api_key == "your_openai_api_key":
        # Return mock data if no key is provided just for testing
        return "MOCK SUMMARY: Looks like you have 3 action items related to the project deadline. Please provide OpenAI key for real parsing in server/.env."

    try:
        client = OpenAI(api_key=api_key)
        
        response = client.chat.completions.create(
            model="gpt-3.5-turbo",
            messages=[
                {"role": "system", "content": "You are a helpful assistant that extracts a list of tasks or action items from documents. Return a clear, concise bulleted summary of tasks."},
                {"role": "user", "content": f"Extract the action items from the following document text:\n\n{text[:3000]}"} # limiting chars for safety
            ],
            max_tokens=250
        )
        
        return response.choices[0].message.content
    except Exception as e:
        print(f"OpenAI error: {e}")
        return f"Error communicating with OpenAI: {str(e)}"

def parse_task_intent(text: str) -> dict:
    """Use AI to extract priority, category, and scheduled time from a natural task string."""
    api_key = os.getenv("OPENAI_API_KEY")
    if not api_key or api_key == "your_openai_api_key":
        # Mock behavior
        import datetime
        return {
            "type": "Task",
            "priority": "medium",
            "scheduledTime": (datetime.datetime.utcnow() + datetime.timedelta(days=1)).isoformat() + "Z" if "tomorrow" in text.lower() else None
        }

    try:
        import json
        client = OpenAI(api_key=api_key)
        response = client.chat.completions.create(
            model="gpt-3.5-turbo",
            messages=[
                {"role": "system", "content": "You are a helpful assistant that parses task descriptions and extracts metadata. Return ONLY valid JSON with properties: \"type\" (string e.g., 'meeting', 'development', 'personal', 'email'), \"priority\" (string: 'low', 'medium', 'high'), and \"scheduledTime\" (an ISO 8601 string if a specific time is mentioned, otherwise null). Do not wrap the JSON in backticks."},
                {"role": "user", "content": f"Parse this task: '{text}'"}
            ],
            max_tokens=150
        )
        
        reply = response.choices[0].message.content.strip()
        # Clean up possible markdown code block
        if reply.startswith("```json"):
            reply = reply[7:-3]
        elif reply.startswith("```"):
            reply = reply[3:-3]
            
        parsed = json.loads(reply)
        return {
            "type": parsed.get("type", "Task"),
            "priority": parsed.get("priority", "medium"),
            "scheduledTime": parsed.get("scheduledTime", None)
        }
    except Exception as e:
        print(f"Failed to parse task intent with AI: {e}")
        return {"type": "Task", "priority": "medium", "scheduledTime": None}
