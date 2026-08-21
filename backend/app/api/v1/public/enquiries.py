from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.ext.asyncio import AsyncSession
from app.db.session import get_db
from app.models.enquiry import Enquiry, TourRequest, RegistrationRequest
from app.schemas.enquiry import (
    EnquiryCreate, EnquiryRead,
    TourRequestCreate, TourRequestRead,
    RegistrationRequestCreate, RegistrationRequestRead
)

router = APIRouter()

@router.post("/enquiries", response_model=EnquiryRead, status_code=status.HTTP_201_CREATED)
async def submit_general_enquiry(payload: EnquiryCreate, db: AsyncSession = Depends(get_db)):
    enquiry = Enquiry(
        name=payload.name,
        email=payload.email,
        phone=payload.phone or "",
        enquiry_type=payload.enquiry_type,
        child_age=payload.child_age or "",
        message=payload.message,
        status="new"
    )
    db.add(enquiry)
    await db.commit()
    await db.refresh(enquiry)
    return enquiry

@router.post("/tours", response_model=TourRequestRead, status_code=status.HTTP_201_CREATED)
async def submit_tour_booking(payload: TourRequestCreate, db: AsyncSession = Depends(get_db)):
    tour = TourRequest(
        parent_name=payload.parent_name,
        email=payload.email,
        phone=payload.phone,
        child_age=payload.child_age or "",
        child_stage=payload.child_stage,
        preferred_date=payload.preferred_date,
        preferred_time=payload.preferred_time,
        notes=payload.notes or "",
        status="new"
    )
    db.add(tour)
    await db.commit()
    await db.refresh(tour)
    return tour

@router.post("/registrations", response_model=RegistrationRequestRead, status_code=status.HTTP_201_CREATED)
async def submit_registration_request(payload: RegistrationRequestCreate, db: AsyncSession = Depends(get_db)):
    reg = RegistrationRequest(
        parent_name=payload.parent_name,
        email=payload.email,
        phone=payload.phone,
        postcode=payload.postcode or "",
        child_first_name=payload.child_first_name,
        child_dob_or_age=payload.child_dob_or_age,
        desired_start_date=payload.desired_start_date,
        days_needed=payload.days_needed,
        care_pattern=payload.care_pattern,
        funding_interest=payload.funding_interest,
        message=payload.message or "",
        status="new"
    )
    db.add(reg)
    await db.commit()
    await db.refresh(reg)
    return reg
