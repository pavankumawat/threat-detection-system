from datetime import datetime

def normalize_ioc(data: dict):
    return {
        'indicator': data['indicator'],
        'type': data['type'],
        'source': data.get('source', 'manual'),
        'tags': data.get('tags', []),
        'confidence': data.get('confidence', 50),
        'created_at': datetime.utcnow()
    }
