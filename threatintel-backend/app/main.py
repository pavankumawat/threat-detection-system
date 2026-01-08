from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from app.routes import iocs, stats, export

app = FastAPI(title='ThreatIntel Backend')

app.add_middleware(CORSMiddleware, allow_origins=['*'], allow_methods=['*'], allow_headers=['*'])

app.include_router(iocs.router)
app.include_router(stats.router)
app.include_router(export.router)
