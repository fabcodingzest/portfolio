from fastapi import APIRouter, HTTPException
from models import ContactMessageCreate, ContactMessageResponse, ContactMessage
from motor.motor_asyncio import AsyncIOMotorClient
import os
import logging

router = APIRouter(prefix="/api/contact", tags=["contact"])
logger = logging.getLogger(__name__)

# MongoDB connection
mongo_url = os.environ['MONGO_URL']
client = AsyncIOMotorClient(mongo_url)
db = client[os.environ['DB_NAME']]

@router.post("/submit", response_model=ContactMessageResponse)
async def submit_contact_form(contact_data: ContactMessageCreate):
    """
    Submit a contact form message
    """
    try:
        # Create contact message object
        contact_message = ContactMessage(**contact_data.dict())
        
        # Save to database
        result = await db.contact_messages.insert_one(contact_message.dict())
        
        if result.inserted_id:
            logger.info(f"Contact message received from {contact_data.email}")
            return ContactMessageResponse(
                success=True,
                message="Thank you for reaching out! I'll get back to you soon."
            )
        else:
            raise HTTPException(status_code=500, detail="Failed to save message")
            
    except Exception as e:
        logger.error(f"Error saving contact message: {str(e)}")
        raise HTTPException(
            status_code=500,
            detail="Something went wrong. Please try again or email me directly."
        )

@router.get("/messages")
async def get_all_messages():
    """
    Get all contact messages (for admin)
    """
    try:
        messages = await db.contact_messages.find().sort("created_at", -1).to_list(100)
        return {"success": True, "count": len(messages), "messages": messages}
    except Exception as e:
        logger.error(f"Error fetching messages: {str(e)}")
        raise HTTPException(status_code=500, detail="Failed to fetch messages")
