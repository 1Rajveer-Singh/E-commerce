from fastapi import FastAPI, HTTPException, Body
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel, Field
from typing import List, Optional, Dict, Any
import uvicorn
import os
from dotenv import load_dotenv

# Import ML services
from services.customer_segmentation import segmentation_service
from services.recommendation_engine import recommendation_service
from services.analytics_service import analytics_service
from services.sentiment_analysis import sentiment_service

# Load environment variables
load_dotenv()

app = FastAPI(
    title="Elecxo ML Service",
    description="AI/ML microservice for customer segmentation, recommendations, and analytics",
    version="1.0.0",
    docs_url="/api/docs",
    redoc_url="/api/redoc"
)

# CORS middleware
app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://localhost:3000",
        "http://localhost:3001",
        "http://localhost:5000",
        os.getenv("CLIENT_URL", "*")
    ],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Pydantic models for request validation
class Transaction(BaseModel):
    customer_id: str
    transaction_date: str
    amount: float
    items_purchased: Optional[int] = 1
    product_id: Optional[str] = None

class RFMData(BaseModel):
    recency: int = Field(..., description="Days since last purchase")
    frequency: int = Field(..., description="Number of transactions")
    monetary: float = Field(..., description="Total spend")
    avg_purchase_value: float = Field(..., description="Average transaction value")
    total_items: int = Field(..., description="Total items purchased")

class SegmentationRequest(BaseModel):
    transactions: List[Transaction]

class PredictSegmentRequest(BaseModel):
    rfm_data: RFMData

class RecommendationRequest(BaseModel):
    user_id: str
    interactions: List[Dict[str, Any]]
    products: List[Dict[str, Any]]
    n_recommendations: Optional[int] = 10

class ReviewAnalysisRequest(BaseModel):
    reviews: List[Dict[str, Any]]
    product_id: Optional[str] = None

# Root and health endpoints
@app.get("/")
async def root():
    return {
        "message": "Elecxo ML Service is running",
        "status": "healthy",
        "version": "1.0.0",
        "services": [
            "Customer Segmentation",
            "Product Recommendations",
            "Business Analytics",
            "Sentiment Analysis"
        ]
    }

@app.get("/health")
async def health_check():
    return {
        "status": "healthy",
        "service": "ml-service",
        "models_loaded": {
            "segmentation": segmentation_service.nn_model is not None,
            "kmeans": segmentation_service.kmeans_model is not None
        }
    }

# ============================================================================
# CUSTOMER SEGMENTATION ENDPOINTS
# ============================================================================

@app.post("/api/ml/segmentation/analyze")
async def analyze_customers(request: SegmentationRequest):
    """
    Perform complete RFM analysis and customer segmentation
    
    Returns segments, distribution, and business recommendations
    """
    try:
        transactions = [t.dict() for t in request.transactions]
        result = segmentation_service.segment_customers(transactions)
        return {"success": True, "data": result}
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

@app.post("/api/ml/segmentation/predict")
async def predict_customer_segment(request: PredictSegmentRequest):
    """
    Predict segment for a single customer based on RFM metrics
    """
    try:
        rfm_data = request.rfm_data.dict()
        prediction = segmentation_service.predict_segment(rfm_data)
        return {"success": True, "data": prediction}
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

@app.get("/api/ml/segmentation/segments")
async def get_all_segments():
    """
    Get all available customer segments with characteristics
    """
    try:
        segments = {}
        for segment_name in ['Champions', 'Loyal Customers', 'Potential Loyalists', 'At Risk', 'Lost Customers']:
            segment_info = segmentation_service.get_segment_insights(segment_name)
            if 'error' not in segment_info:
                segments[segment_name] = segment_info
        
        return {"success": True, "data": segments}
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

@app.get("/api/ml/segmentation/segment/{segment_name}")
async def get_segment_details(segment_name: str):
    """
    Get detailed insights for a specific segment
    """
    try:
        insights = segmentation_service.get_segment_insights(segment_name)
        
        if 'error' in insights:
            raise HTTPException(status_code=404, detail=insights['error'])
        
        return {"success": True, "data": insights}
    except HTTPException:
        raise
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

@app.post("/api/ml/segmentation/customer-journey")
async def analyze_customer_journey(customer_id: str = Body(...), transactions: List[Transaction] = Body(...)):
    """
    Analyze a single customer's journey and segment evolution
    """
    try:
        transactions_dict = [t.dict() for t in transactions]
        journey = segmentation_service.analyze_customer_journey(customer_id, transactions_dict)
        
        if 'error' in journey:
            raise HTTPException(status_code=404, detail=journey['error'])
        
        return {"success": True, "data": journey}
    except HTTPException:
        raise
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

# ============================================================================
# RECOMMENDATION ENDPOINTS
# ============================================================================

@app.post("/api/ml/recommendations/collaborative")
async def get_collaborative_recommendations(request: RecommendationRequest):
    """
    Get collaborative filtering recommendations
    """
    try:
        recommendations = recommendation_service.collaborative_filtering(
            user_id=request.user_id,
            interactions=request.interactions,
            n_recommendations=request.n_recommendations
        )
        return {"success": True, "data": recommendations}
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

@app.post("/api/ml/recommendations/content-based")
async def get_content_recommendations(
    product_id: str = Body(...),
    products: List[Dict[str, Any]] = Body(...),
    n_recommendations: int = Body(10)
):
    """
    Get content-based recommendations for similar products
    """
    try:
        recommendations = recommendation_service.content_based_recommendations(
            product_id=product_id,
            products=products,
            n_recommendations=n_recommendations
        )
        return {"success": True, "data": recommendations}
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

@app.post("/api/ml/recommendations/hybrid")
async def get_hybrid_recommendations(request: RecommendationRequest):
    """
    Get hybrid recommendations (collaborative + content-based)
    """
    try:
        recommendations = recommendation_service.hybrid_recommendations(
            user_id=request.user_id,
            product_id=None,
            interactions=request.interactions,
            products=request.products,
            n_recommendations=request.n_recommendations
        )
        return {"success": True, "data": recommendations}
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

@app.post("/api/ml/recommendations/trending")
async def get_trending_products(
    interactions: List[Dict[str, Any]] = Body(...),
    time_window_days: int = Body(30),
    n_recommendations: int = Body(10)
):
    """
    Get trending products based on recent interactions
    """
    try:
        trending = recommendation_service.trending_products(
            interactions=interactions,
            time_window_days=time_window_days,
            n_recommendations=n_recommendations
        )
        return {"success": True, "data": trending}
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

@app.post("/api/ml/recommendations/personalized")
async def get_personalized_recommendations(
    user_id: str = Body(...),
    user_segment: str = Body(...),
    interactions: List[Dict[str, Any]] = Body(...),
    products: List[Dict[str, Any]] = Body(...),
    n_recommendations: int = Body(10)
):
    """
    Get personalized recommendations based on user segment
    """
    try:
        recommendations = recommendation_service.personalized_recommendations(
            user_id=user_id,
            user_segment=user_segment,
            interactions=interactions,
            products=products,
            n_recommendations=n_recommendations
        )
        return {"success": True, "data": recommendations}
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

# ============================================================================
# ANALYTICS ENDPOINTS
# ============================================================================

@app.post("/api/ml/analytics/clv")
async def calculate_clv(
    customer_id: str = Body(...),
    transactions: List[Transaction] = Body(...),
    prediction_months: int = Body(12)
):
    """
    Calculate Customer Lifetime Value (CLV)
    """
    try:
        transactions_dict = [t.dict() for t in transactions]
        clv = analytics_service.calculate_customer_lifetime_value(
            customer_id=customer_id,
            transactions=transactions_dict,
            prediction_months=prediction_months
        )
        
        if 'error' in clv:
            raise HTTPException(status_code=404, detail=clv['error'])
        
        return {"success": True, "data": clv}
    except HTTPException:
        raise
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

@app.post("/api/ml/analytics/churn")
async def predict_churn(
    customer_id: str = Body(...),
    transactions: List[Transaction] = Body(...),
    threshold_days: int = Body(90)
):
    """
    Predict customer churn probability
    """
    try:
        transactions_dict = [t.dict() for t in transactions]
        churn = analytics_service.predict_churn(
            customer_id=customer_id,
            transactions=transactions_dict,
            threshold_days=threshold_days
        )
        return {"success": True, "data": churn}
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

@app.post("/api/ml/analytics/forecast")
async def forecast_sales(
    transactions: List[Transaction] = Body(...),
    forecast_days: int = Body(30)
):
    """
    Forecast future sales
    """
    try:
        transactions_dict = [t.dict() for t in transactions]
        forecast = analytics_service.sales_forecast(
            transactions=transactions_dict,
            forecast_days=forecast_days
        )
        return {"success": True, "data": forecast}
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

@app.post("/api/ml/analytics/cohort")
async def cohort_analysis(transactions: List[Transaction] = Body(...)):
    """
    Perform cohort analysis
    """
    try:
        transactions_dict = [t.dict() for t in transactions]
        cohorts = analytics_service.cohort_analysis(transactions=transactions_dict)
        return {"success": True, "data": cohorts}
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

@app.post("/api/ml/analytics/product-performance")
async def product_performance(
    transactions: List[Transaction] = Body(...),
    top_n: int = Body(20)
):
    """
    Analyze product performance metrics
    """
    try:
        transactions_dict = [t.dict() for t in transactions]
        performance = analytics_service.product_performance(
            transactions=transactions_dict,
            top_n=top_n
        )
        return {"success": True, "data": performance}
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

@app.post("/api/ml/analytics/business-metrics")
async def business_metrics(
    transactions: List[Transaction] = Body(...),
    period_days: int = Body(30)
):
    """
    Calculate comprehensive business metrics
    """
    try:
        transactions_dict = [t.dict() for t in transactions]
        metrics = analytics_service.business_metrics_summary(
            transactions=transactions_dict,
            period_days=period_days
        )
        return {"success": True, "data": metrics}
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

# ============================================================================
# SENTIMENT ANALYSIS ENDPOINTS
# ============================================================================

@app.post("/api/ml/sentiment/analyze")
async def analyze_sentiment(text: str = Body(...)):
    """
    Analyze sentiment of a single text
    """
    try:
        analysis = sentiment_service.analyze_text(text)
        return {"success": True, "data": analysis}
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

@app.post("/api/ml/sentiment/reviews")
async def analyze_reviews(request: ReviewAnalysisRequest):
    """
    Analyze sentiment of multiple reviews
    """
    try:
        if request.product_id:
            analysis = sentiment_service.product_sentiment_summary(
                product_id=request.product_id,
                reviews=request.reviews
            )
        else:
            analysis = sentiment_service.analyze_reviews(reviews=request.reviews)
        
        if 'error' in analysis:
            raise HTTPException(status_code=404, detail=analysis['error'])
        
        return {"success": True, "data": analysis}
    except HTTPException:
        raise
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

@app.post("/api/ml/sentiment/product/{product_id}")
async def product_sentiment(
    product_id: str,
    reviews: List[Dict[str, Any]] = Body(...)
):
    """
    Get sentiment summary for a specific product
    """
    try:
        summary = sentiment_service.product_sentiment_summary(
            product_id=product_id,
            reviews=reviews
        )
        
        if 'error' in summary:
            raise HTTPException(status_code=404, detail=summary['error'])
        
        return {"success": True, "data": summary}
    except HTTPException:
        raise
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

if __name__ == "__main__":
    port = int(os.getenv("ML_PORT", 8000))
    uvicorn.run("main:app", host="0.0.0.0", port=port, reload=True)