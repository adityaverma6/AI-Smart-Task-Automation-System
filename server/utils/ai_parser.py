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
