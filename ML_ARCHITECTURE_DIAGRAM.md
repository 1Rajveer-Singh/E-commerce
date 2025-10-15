# AI/ML Architecture Overview

```
┌─────────────────────────────────────────────────────────────────────────┐
│                           FRONTEND (React + Redux)                       │
│                         http://localhost:3003                            │
├─────────────────────────────────────────────────────────────────────────┤
│                                                                           │
│  ┌────────────────────┐  ┌──────────────────────┐  ┌─────────────────┐ │
│  │  Admin Dashboards  │  │  User Components     │  │  Redux Store    │ │
│  ├────────────────────┤  ├──────────────────────┤  ├─────────────────┤ │
│  │ • CustomerSegments │  │ • AIRecommendations  │  │ • mlSlice.js    │ │
│  │ • Analytics        │  │ • SentimentAnalysis  │  │ • store.js      │ │
│  │                    │  │                      │  │                 │ │
│  └────────┬───────────┘  └──────────┬───────────┘  └────────┬────────┘ │
│           │                         │                       │          │
│           └─────────────────────────┴───────────────────────┘          │
│                                     │                                   │
│                          ┌──────────▼──────────┐                        │
│                          │    mlAPI.js         │                        │
│                          │  (API Service Layer)│                        │
│                          └──────────┬──────────┘                        │
└─────────────────────────────────────┼────────────────────────────────────┘
                                      │
                                      │ HTTP Requests
                                      ▼
┌─────────────────────────────────────────────────────────────────────────┐
│                     BACKEND (Express.js + MongoDB)                       │
│                         http://localhost:5000                            │
├─────────────────────────────────────────────────────────────────────────┤
│                                                                           │
│  ┌────────────────────────────────────────────────────────────────────┐ │
│  │                     API Routes (Express Router)                     │ │
│  ├────────────────────────────────────────────────────────────────────┤ │
│  │ • authRoutes         • productRoutes      • orderRoutes            │ │
│  │ • cartRoutes         • reviewRoutes       • categoryRoutes         │ │
│  │ • mlRoutes ← ────────────────────────────────────────────────────┐ │ │
│  └──────────────────────────────────────────────────────────┬────────┘ │ │
│                                                              │          │ │
│  ┌──────────────────────────────────────────────────────────▼────────┐ │ │
│  │                     mlRoutes.js (Proxy Layer)                     │ │ │
│  ├───────────────────────────────────────────────────────────────────┤ │ │
│  │ • Validates requests                                              │ │ │
│  │ • Forwards to ML Service (axios)                                  │ │ │
│  │ • Handles errors                                                  │ │ │
│  │ • Returns formatted responses                                     │ │ │
│  └───────────────────────────────────────┬───────────────────────────┘ │ │
│                                          │                             │ │
│  ┌────────────────────┐  ┌───────────────▼────────────┐  ┌──────────┐ │ │
│  │   MongoDB          │  │  Database Models           │  │  Utils   │ │ │
│  ├────────────────────┤  ├────────────────────────────┤  ├──────────┤ │ │
│  │ • users            │◄─┤ • Transaction.js (RFM)     │  │ • auth   │ │ │
│  │ • products         │◄─┤ • Order.js (LTV, Churn)    │  │ • email  │ │ │
│  │ • orders           │◄─┤ • Review.js (Sentiment)    │  │ • valid  │ │ │
│  │ • reviews          │◄─┤ • ProductInteraction.js    │  │          │ │ │
│  │ • transactions     │  └────────────────────────────┘  └──────────┘ │ │
│  └────────────────────┘                                                │ │
└─────────────────────────────────────────┼──────────────────────────────┘ │
                                          │                                 │
                                          │ HTTP Proxy (axios)              │
                                          ▼                                 │
┌─────────────────────────────────────────────────────────────────────────┐
│                    ML SERVICE (FastAPI + Python)                         │
│                         http://localhost:8000                            │
├─────────────────────────────────────────────────────────────────────────┤
│                                                                           │
│  ┌────────────────────────────────────────────────────────────────────┐ │
│  │                     FastAPI Application (main.py)                   │ │
│  ├────────────────────────────────────────────────────────────────────┤ │
│  │ • CORS configured for frontend/backend                             │ │
│  │ • Pydantic models for validation                                   │ │
│  │ • REST API endpoints                                               │ │
│  └────────────────────────────────────────────────────────────────────┘ │
│                                                                           │
│  ┌──────────────────────┐  ┌──────────────────────┐  ┌───────────────┐ │
│  │  Segmentation API    │  │  Recommendation API  │  │  Analytics API│ │
│  ├──────────────────────┤  ├──────────────────────┤  ├───────────────┤ │
│  │ POST /analyze        │  │ POST /collaborative  │  │ POST /forecast│ │
│  │ POST /predict        │  │ POST /content-based  │  │ POST /cohort  │ │
│  │ GET  /segments       │  │ POST /hybrid         │  │ POST /churn   │ │
│  │ GET  /segment/:name  │  │ POST /trending       │  │ POST /ltv     │ │
│  │ POST /journey        │  │ GET  /user/:id       │  │ POST /insights│ │
│  └──────────┬───────────┘  └──────────┬───────────┘  └───────┬───────┘ │
│             │                         │                      │         │
│             ▼                         ▼                      ▼         │
│  ┌──────────────────────────────────────────────────────────────────┐ │
│  │                       ML Service Modules                          │ │
│  ├──────────────────────────────────────────────────────────────────┤ │
│  │ • segmentation_service.py  • recommendation_service.py           │ │
│  │ • analytics_service.py     • sentiment_service.py                │ │
│  └──────────────────────────────────────────────────────────────────┘ │
│                                     │                                   │
│                                     ▼                                   │
│  ┌──────────────────────────────────────────────────────────────────┐ │
│  │                     ML Models & Algorithms                        │ │
│  ├──────────────────────────────────────────────────────────────────┤ │
│  │ • KMeans Clustering (Customer Segmentation)                      │ │
│  │ • Neural Network (Segment Prediction)                            │ │
│  │ • Collaborative Filtering (User-Item Matrix)                     │ │
│  │ • Content-Based Filtering (TF-IDF, Cosine Similarity)            │ │
│  │ • Hybrid Recommender (Weighted Combination)                      │ │
│  │ • ARIMA (Time Series Forecasting)                                │ │
│  │ • NLP Sentiment Classifier (VADER/TextBlob)                      │ │
│  │ • Cohort Analysis (Retention Matrices)                           │ │
│  │ • Churn Prediction (Classification)                              │ │
│  │ • LTV Calculation (Regression)                                   │ │
│  └──────────────────────────────────────────────────────────────────┘ │
│                                                                           │
│  ┌──────────────────────┐                                               │
│  │  Sentiment API       │                                               │
│  ├──────────────────────┤                                               │
│  │ POST /analyze        │                                               │
│  │ POST /batch          │                                               │
│  │ POST /trends         │                                               │
│  │ POST /product/:id    │                                               │
│  └──────────────────────┘                                               │
│                                                                           │
└───────────────────────────────────────────────────────────────────────────┘


                    DATA FLOW EXAMPLE: Customer Segmentation
                    ═════════════════════════════════════════

    USER              →  FRONTEND          →  BACKEND         →  ML SERVICE
    ────                 ────────              ───────             ──────────
    
    1. Admin visits      2. React renders     3. Express       4. FastAPI
       /admin/segments      CustomerSegments     mlRoutes          main.py
                            component             receives          receives
    
    5. useEffect         6. dispatch(            request          POST data
       triggers             fetchSegments())
                                                7. Validates      8. Runs
    7. Redux async       8. mlAPI.segmentation    request           RFM analysis
       thunk calls API      .getAllSegments()      data
                                                                 9. KMeans
    11. Redux state      10. Returns JSON     9. Proxies to       clustering
        updates              response             ML service
                                                                 10. Calculates
    12. Component        11. Catches errors   10. Returns           metrics
        re-renders           gracefully           formatted
                                                  response       11. Returns
    13. Displays                                                    segments
        5 segments                              12. Logs
                                                    request


                    5 CUSTOMER SEGMENTS (RFM Analysis)
                    ═══════════════════════════════════

    ┌─────────────────┐    ┌─────────────────┐    ┌─────────────────┐
    │   CHAMPIONS     │    │ LOYAL CUSTOMERS │    │ POTENTIAL       │
    │                 │    │                 │    │ LOYALISTS       │
    ├─────────────────┤    ├─────────────────┤    ├─────────────────┤
    │ RFM: High-High  │    │ RFM: Med-High   │    │ RFM: High-Med   │
    │ Color: Yellow   │    │ Color: Blue     │    │ Color: Green    │
    │ Strategy: VIP   │    │ Strategy: Reward│    │ Strategy: Engage│
    └─────────────────┘    └─────────────────┘    └─────────────────┘

    ┌─────────────────┐    ┌─────────────────┐
    │   AT RISK       │    │ LOST CUSTOMERS  │
    │                 │    │                 │
    ├─────────────────┤    ├─────────────────┤
    │ RFM: Low-Med    │    │ RFM: Low-Low    │
    │ Color: Orange   │    │ Color: Gray     │
    │ Strategy: Winback│   │ Strategy: Revive│
    └─────────────────┘    └─────────────────┘


                    RECOMMENDATION ALGORITHMS
                    ═════════════════════════

    ┌─────────────────────────────────────────────────────────────┐
    │             COLLABORATIVE FILTERING                          │
    ├─────────────────────────────────────────────────────────────┤
    │ 1. Build User-Item interaction matrix                       │
    │ 2. Calculate user-user similarity (cosine/pearson)          │
    │ 3. Find k-nearest neighbors                                 │
    │ 4. Predict ratings for unseen items                         │
    │ 5. Rank and return top N recommendations                    │
    └─────────────────────────────────────────────────────────────┘

    ┌─────────────────────────────────────────────────────────────┐
    │             CONTENT-BASED FILTERING                          │
    ├─────────────────────────────────────────────────────────────┤
    │ 1. Extract product features (name, desc, category)          │
    │ 2. Create TF-IDF vectors for text features                  │
    │ 3. Calculate item-item similarity (cosine)                  │
    │ 4. Find similar items to user's history                     │
    │ 5. Rank and return top N recommendations                    │
    └─────────────────────────────────────────────────────────────┘

    ┌─────────────────────────────────────────────────────────────┐
    │             HYBRID RECOMMENDER                               │
    ├─────────────────────────────────────────────────────────────┤
    │ 1. Get collaborative recommendations (weight: 0.6)           │
    │ 2. Get content-based recommendations (weight: 0.4)           │
    │ 3. Combine scores with weighted average                     │
    │ 4. De-duplicate and rank combined results                   │
    │ 5. Return top N recommendations                             │
    └─────────────────────────────────────────────────────────────┘


                    TECH STACK SUMMARY
                    ═══════════════════

    Frontend:           Backend:            ML Service:
    ─────────          ────────            ───────────
    • React 18         • Node.js           • Python 3.x
    • Redux Toolkit    • Express.js        • FastAPI
    • React Router v6  • MongoDB           • Pandas
    • Axios            • Mongoose          • NumPy
    • Tailwind CSS     • JWT Auth          • Scikit-learn
    • Lucide Icons     • Bcrypt            • TensorFlow
    • React Helmet     • Cors              • NLTK
    • Vite             • Dotenv            • Uvicorn


                    FILE SIZE STATISTICS
                    ═════════════════════

    Component/File                Lines    Size
    ─────────────────────────────────────────────
    mlAPI.js                      200      ~8KB
    mlSlice.js                    410      ~15KB
    CustomerSegments.jsx          420      ~18KB
    AnalyticsDashboard.jsx        280      ~12KB
    AIRecommendations.jsx         180      ~8KB
    SentimentAnalysis.jsx         230      ~10KB
    ─────────────────────────────────────────────
    TOTAL                         1,720    ~71KB


                    STATUS: ✅ FULLY OPERATIONAL
                    ═════════════════════════════

    ✅ API Layer Complete
    ✅ Redux State Management Ready
    ✅ Admin Dashboards Built
    ✅ User Components Created
    ✅ Routes Configured
    ✅ Documentation Complete
    ✅ Quick Start Guide Created

    Ready for production use!
```