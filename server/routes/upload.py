from fastapi import APIRouter, File, UploadFile, HTTPException
from utils.ai_parser import extract_text_from_pdf, generate_summary

router = APIRouter()

@router.post("/")
async def upload_pdf(file: UploadFile = File(...)):
    """Upload a PDF and use AI to parse its tasks."""
    if not file.filename.endswith('.pdf'):
        raise HTTPException(status_code=400, detail="Only PDF files are allowed")

    try:
        # Read file contents into memory
        file_bytes = await file.read()
        
        # Extract text from raw PDF bytes
        raw_text = extract_text_from_pdf(file_bytes)
        
        if not raw_text.strip():
            return {"summary": "No readable text found in PDF."}
        
        # Use OpenAI to summarize or extract tasks
        summary = generate_summary(raw_text)
        
        # The frontend expects { summary: ... }
        return {"summary": summary}
        
    except Exception as e:
        print(f"Error processing upload: {e}")
        raise HTTPException(status_code=500, detail=f"Failed to process PDF: {str(e)}")
