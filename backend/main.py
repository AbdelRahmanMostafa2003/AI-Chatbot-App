from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from dotenv import load_dotenv
import os
import requests

# Load environment variables
load_dotenv()

# Read API key
api_key = os.getenv("OPENROUTER_API_KEY")
# Create FastAPI app
app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173", "http://127.0.0.1:5173"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


# Model for incoming request
class ChatRequest(BaseModel):
    message: str


# Function to communicate with OpenRouter
def ask_ai(message):

    url = "https://openrouter.ai/api/v1/chat/completions"

    headers = {
        "Authorization": f"Bearer {api_key}",
        "Content-Type": "application/json",
    }

    data = {
        "model": "openai/gpt-oss-20b:free",
        "messages": [
            {
                "role": "user",
                "content": message
            }
        ]
    }

    response = requests.post(
        url,
        headers=headers,
        json=data
    )

    result = response.json()

    return result["choices"][0]["message"]["content"]


# Home
@app.get("/")
def read_root():
    return {"Hello": "World"}


# About
@app.get("/about")
def read_about():
    return {"About": "This is a FastAPI application."}


# Chat Endpoint
@app.post("/chat")
def chat(request: ChatRequest):

    ai_response = ask_ai(request.message)

    return {
        "response": ai_response,
        "reply": ai_response,
    }