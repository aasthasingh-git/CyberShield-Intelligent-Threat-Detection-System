
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from urllib.parse import urlsplit

# 1. Create the FastAPI application first
app = FastAPI(
    title="CyberShield API",
    description="Intelligent Threat Detection Platform",
    version="1.0.0"
)

# 2. Configure CORS
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# 3. Define the request model
class URLRequest(BaseModel):
    url: str

# 4. Home endpoint
@app.get("/")
def home():
    return {
        "message": "Welcome to CyberShield API",
        "status": "running"
    }

# 5. Health endpoint
@app.get("/api/health")
def health_check():
    return {
        "status": "healthy",
        "application": "CyberShield"
    }

# 6. URL analysis endpoint

@app.post("/api/analyze-url")
def analyze_url(request: URLRequest):
    url = request.url.strip()

    try:
        parsed_url = urlsplit(url)

        if parsed_url.scheme not in ["http", "https"]:
            return {
                "success": False,
                "message": "Invalid URL protocol"
            }

        if not parsed_url.hostname:
            return {
                "success": False,
                "message": "Invalid URL"
            }

        # Extract features
        features = extract_features(url)

        # Detect suspicious characteristics
        detection = detect_phishing(features)

        # Return the result
        return {
            "success": True,
            "url": url,
            "domain": parsed_url.hostname,
            "features": features,
            "detection": detection
        }

    except ValueError:
        return {
            "success": False,
            "message": "Invalid URL format"
        }





def extract_features(url):

    parsed_url = urlsplit(url)

    features = {
        "url_length": len(url),
        "domain_length": len(parsed_url.hostname or ""),
        "dot_count": url.count("."),
        "hyphen_count": url.count("-"),
        "has_https": 1 if parsed_url.scheme == "https" else 0,
        "has_at_symbol": 1 if "@" in url else 0
    }

    return features


def detect_phishing(features):

    risk_score = 0

    if features["url_length"] > 75:
        risk_score += 1

    if features["dot_count"] > 3:
        risk_score += 1

    if features["hyphen_count"] > 3:
        risk_score += 1

    if features["has_https"] == 0:
        risk_score += 1

    if features["has_at_symbol"] == 1:
        risk_score += 1

    if risk_score >= 2:
        prediction = "Potentially Suspicious"
    else:
        prediction = "No suspicious indicators detected"

    return {
        "prediction": prediction,
        "risk_score": risk_score
    }
