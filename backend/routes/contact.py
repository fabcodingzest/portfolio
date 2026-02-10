from fastapi import APIRouter, HTTPException, Depends
from models import ContactMessageCreate, ContactMessageResponse, ContactMessage
from motor.motor_asyncio import AsyncIOMotorDatabase
import logging

router = APIRouter(prefix="/api/contact", tags=["contact"])
logger = logging.getLogger(__name__)

# We'll pass the db as a dependency from the main app
async def get_db():
    from server import db
    return db

@router.post("/submit", response_model=ContactMessageResponse)
async def submit_contact_form(
    contact_data: ContactMessageCreate,
    db: AsyncIOMotorDatabase = Depends(get_db)
):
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
async def get_all_messages(db: AsyncIOMotorDatabase = Depends(get_db)):
    """
    Get all contact messages (for admin)
    """
    try:
        messages = await db.contact_messages.find().sort("created_at", -1).to_list(100)
        return {"success": True, "count": len(messages), "messages": messages}
    except Exception as e:
        logger.error(f"Error fetching messages: {str(e)}")
        raise HTTPException(status_code=500, detail="Failed to fetch messages")
