from fastapi import APIRouter, Query
from app.database import iocs_collection
from app.utils.normalize import normalize_ioc

router = APIRouter()

@router.get('/iocs')
def get_iocs():
    return list(iocs_collection.find({}, {'_id': 0}))

@router.get('/iocs/search')
def search_iocs(q: str = Query(...)):
    return list(iocs_collection.find({'indicator': {'$regex': q, '$options': 'i'}}, {'_id': 0}))

@router.post('/iocs')
def add_ioc(ioc: dict):
    doc = normalize_ioc(ioc)
    iocs_collection.insert_one(doc)
    return {'status': 'IOC added'}
