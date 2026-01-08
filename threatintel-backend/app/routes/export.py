from fastapi import APIRouter
from app.database import iocs_collection
from app.utils.stix import ioc_to_stix

router = APIRouter()

@router.get('/export/json')
def export_json():
    return list(iocs_collection.find({}, {'_id': 0}))

@router.get('/export/stix')
def export_stix():
    return [ioc_to_stix(ioc) for ioc in iocs_collection.find({}, {'_id': 0})]

@router.get('/export/sigma')
def export_sigma():
    return {'title': 'ThreatIntel IOC Sigma', 'detection': {'selection': {'ioc': [ioc['indicator'] for ioc in iocs_collection.find()]}, 'condition': 'selection'}}

@router.get('/export/soar')
def export_soar():
    return {'playbook': 'block_and_alert', 'iocs': list(iocs_collection.find({}, {'_id': 0}))}
