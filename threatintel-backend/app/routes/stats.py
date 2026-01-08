from fastapi import APIRouter
from app.database import iocs_collection

router = APIRouter()

@router.get('/stats')
def get_stats():
    total = iocs_collection.count_documents({})
    high = iocs_collection.count_documents({'confidence': {'$gte': 80}})
    pipeline = [{'$group': {'_id': '$type', 'count': {'$sum': 1}}}]
    breakdown = [{'type': d['_id'], 'count': d['count']} for d in iocs_collection.aggregate(pipeline)]
    return {'total': total, 'high': high, 'breakdown': breakdown}
