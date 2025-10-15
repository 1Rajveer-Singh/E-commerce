"""
Customer Segmentation Service
Handles RFM analysis, K-Means clustering, and neural network predictions
"""

import numpy as np
import pandas as pd
from datetime import datetime, timedelta
from typing import Dict, List, Optional
import joblib
import json
import os
from tensorflow import keras

class CustomerSegmentationService:
    def __init__(self):
        """Initialize the customer segmentation service"""
        self.models_dir = os.path.join(os.path.dirname(__file__), '..', 'models')
        self.kmeans_model = None
        self.nn_model = None
        self.scaler = None
        self.segment_mapping = None
        self.recommendations = None
        self.load_models()
    
    def load_models(self):
        """Load pre-trained models and mappings"""
        try:
            # Load K-Means model
            kmeans_path = os.path.join(self.models_dir, 'kmeans_model.pkl')
            if os.path.exists(kmeans_path):
                self.kmeans_model = joblib.load(kmeans_path)
                print("✅ K-Means model loaded")
            
            # Load Neural Network model
            nn_path = os.path.join(self.models_dir, 'segment_predictor_nn.h5')
            if os.path.exists(nn_path):
                self.nn_model = keras.models.load_model(nn_path)
                print("✅ Neural Network model loaded")
            
            # Load scaler
            scaler_path = os.path.join(self.models_dir, 'scaler.pkl')
            if os.path.exists(scaler_path):
                self.scaler = joblib.load(scaler_path)
                print("✅ Scaler loaded")
            
            # Load segment mapping
            mapping_path = os.path.join(self.models_dir, 'segment_mapping.json')
            if os.path.exists(mapping_path):
                with open(mapping_path, 'r') as f:
                    self.segment_mapping = json.load(f)
                print("✅ Segment mapping loaded")
            
            # Load recommendations
            rec_path = os.path.join(self.models_dir, 'segment_recommendations.json')
            if os.path.exists(rec_path):
                with open(rec_path, 'r') as f:
                    self.recommendations = json.load(f)
                print("✅ Recommendations loaded")
            
        except Exception as e:
            print(f"⚠️ Error loading models: {str(e)}")
            print("Models will be created on first segmentation request")
    
    def calculate_rfm(self, transactions: List[Dict]) -> pd.DataFrame:
        """
        Calculate RFM (Recency, Frequency, Monetary) metrics from transaction data
        
        Args:
            transactions: List of transaction dictionaries with keys:
                - customer_id: str
                - transaction_date: str (ISO format) or datetime
                - amount: float
                - items_purchased: int (optional)
        
        Returns:
            DataFrame with RFM metrics for each customer
        """
        # Convert to DataFrame
        df = pd.DataFrame(transactions)
        
        # Ensure transaction_date is datetime
        if 'transaction_date' in df.columns:
            df['transaction_date'] = pd.to_datetime(df['transaction_date'])
        else:
            raise ValueError("transactions must contain 'transaction_date' field")
        
        # Calculate snapshot date (1 day after last transaction)
        snapshot_date = df['transaction_date'].max() + timedelta(days=1)
        
        # Calculate RFM metrics
        rfm = df.groupby('customer_id').agg({
            'transaction_date': lambda x: (snapshot_date - x.max()).days,  # Recency
            'customer_id': 'count',  # Frequency
            'amount': 'sum'  # Monetary
        })
        
        rfm.columns = ['Recency', 'Frequency', 'Monetary']
        rfm['Recency'] = rfm['Recency'].astype(int)
        
        # Additional features
        rfm['AvgPurchaseValue'] = df.groupby('customer_id')['amount'].mean()
        
        if 'items_purchased' in df.columns:
            rfm['TotalItems'] = df.groupby('customer_id')['items_purchased'].sum()
            rfm['AvgItemsPerTransaction'] = df.groupby('customer_id')['items_purchased'].mean()
        else:
            rfm['TotalItems'] = rfm['Frequency']  # Default to transaction count
            rfm['AvgItemsPerTransaction'] = 1
        
        # Calculate RFM Scores (1-5 scale)
        rfm['R_Score'] = pd.qcut(rfm['Recency'], 5, labels=[5, 4, 3, 2, 1], duplicates='drop')
        rfm['F_Score'] = pd.qcut(rfm['Frequency'].rank(method='first'), 5, labels=[1, 2, 3, 4, 5], duplicates='drop')
        rfm['M_Score'] = pd.qcut(rfm['Monetary'], 5, labels=[1, 2, 3, 4, 5], duplicates='drop')
        
        rfm['RFM_Score'] = rfm['R_Score'].astype(str) + rfm['F_Score'].astype(str) + rfm['M_Score'].astype(str)
        rfm['RFM_Total'] = rfm['R_Score'].astype(int) + rfm['F_Score'].astype(int) + rfm['M_Score'].astype(int)
        
        return rfm.reset_index()
    
    def predict_segment(self, rfm_data: Dict) -> Dict:
        """
        Predict customer segment based on RFM metrics
        
        Args:
            rfm_data: Dictionary with keys:
                - recency: int (days since last purchase)
                - frequency: int (number of transactions)
                - monetary: float (total spend)
                - avg_purchase_value: float (average transaction value)
                - total_items: int (total items purchased)
        
        Returns:
            Dictionary with segment prediction and confidence
        """
        if not all([self.nn_model, self.scaler, self.segment_mapping]):
            return {
                'error': 'Models not loaded. Please run model training first.',
                'segment': 'Unknown',
                'confidence': 0.0
            }
        
        try:
            # Prepare input
            input_data = np.array([[
                rfm_data['recency'],
                rfm_data['frequency'],
                rfm_data['monetary'],
                rfm_data['avg_purchase_value'],
                rfm_data['total_items']
            ]])
            
            # Scale features
            input_scaled = self.scaler.transform(input_data)
            
            # Predict using neural network
            prediction = self.nn_model.predict(input_scaled, verbose=0)
            cluster = int(np.argmax(prediction))
            confidence = float(prediction[0][cluster])
            
            # Map cluster to segment
            cluster_to_segment = self.segment_mapping.get('cluster_to_segment', {})
            segment = cluster_to_segment.get(str(cluster), 'Unknown')
            
            # Get probabilities for all segments
            probabilities = {
                cluster_to_segment.get(str(i), f'Segment {i}'): float(prediction[0][i])
                for i in range(len(prediction[0]))
            }
            
            # Get recommendations
            segment_recommendations = self.recommendations.get(segment, {})
            
            return {
                'segment': segment,
                'cluster': cluster,
                'confidence': confidence,
                'probabilities': probabilities,
                'rfm_metrics': rfm_data,
                'recommendations': segment_recommendations
            }
        
        except Exception as e:
            return {
                'error': f'Prediction error: {str(e)}',
                'segment': 'Unknown',
                'confidence': 0.0
            }
    
    def segment_customers(self, transactions: List[Dict]) -> Dict:
        """
        Perform complete customer segmentation analysis
        
        Args:
            transactions: List of transaction dictionaries
        
        Returns:
            Dictionary with segmentation results and analytics
        """
        try:
            # Calculate RFM metrics
            rfm_df = self.calculate_rfm(transactions)
            
            # Predict segments for all customers
            segments = []
            for _, row in rfm_df.iterrows():
                prediction = self.predict_segment({
                    'recency': int(row['Recency']),
                    'frequency': int(row['Frequency']),
                    'monetary': float(row['Monetary']),
                    'avg_purchase_value': float(row['AvgPurchaseValue']),
                    'total_items': int(row['TotalItems'])
                })
                
                segments.append({
                    'customer_id': row['customer_id'],
                    'segment': prediction['segment'],
                    'confidence': prediction['confidence'],
                    'rfm_score': row['RFM_Score'],
                    'recency': int(row['Recency']),
                    'frequency': int(row['Frequency']),
                    'monetary': float(row['Monetary'])
                })
            
            # Calculate segment distribution
            segment_df = pd.DataFrame(segments)
            distribution = segment_df['segment'].value_counts().to_dict()
            
            # Calculate segment statistics
            stats = segment_df.groupby('segment').agg({
                'recency': 'mean',
                'frequency': 'mean',
                'monetary': 'mean',
                'confidence': 'mean'
            }).round(2).to_dict('index')
            
            return {
                'total_customers': len(segments),
                'segments': segments,
                'distribution': distribution,
                'statistics': stats,
                'recommendations_by_segment': self.recommendations or {}
            }
        
        except Exception as e:
            return {
                'error': f'Segmentation error: {str(e)}',
                'total_customers': 0,
                'segments': [],
                'distribution': {},
                'statistics': {}
            }
    
    def get_segment_insights(self, segment_name: str) -> Dict:
        """
        Get detailed insights and recommendations for a specific segment
        
        Args:
            segment_name: Name of the segment
        
        Returns:
            Dictionary with segment insights
        """
        if not self.recommendations:
            return {'error': 'Recommendations not loaded'}
        
        segment_info = self.recommendations.get(segment_name)
        
        if not segment_info:
            return {'error': f'Segment "{segment_name}" not found'}
        
        # Get characteristics from mapping
        characteristics = {}
        if self.segment_mapping and 'segment_characteristics' in self.segment_mapping:
            characteristics = self.segment_mapping['segment_characteristics'].get(segment_name, {})
        
        return {
            'segment': segment_name,
            'description': segment_info.get('description', ''),
            'characteristics': segment_info.get('characteristics', ''),
            'retention_priority': segment_info.get('retention_priority', ''),
            'actions': segment_info.get('actions', []),
            'average_metrics': characteristics
        }
    
    def analyze_customer_journey(self, customer_id: str, transactions: List[Dict]) -> Dict:
        """
        Analyze a single customer's journey and segment evolution
        
        Args:
            customer_id: Customer identifier
            transactions: List of customer's transactions
        
        Returns:
            Dictionary with journey analysis
        """
        # Filter transactions for this customer
        customer_transactions = [t for t in transactions if t.get('customer_id') == customer_id]
        
        if not customer_transactions:
            return {'error': f'No transactions found for customer {customer_id}'}
        
        # Sort by date
        customer_transactions.sort(key=lambda x: x['transaction_date'])
        
        # Calculate current RFM
        rfm = self.calculate_rfm(customer_transactions)
        
        if rfm.empty:
            return {'error': 'Unable to calculate RFM metrics'}
        
        current_rfm = rfm.iloc[0]
        
        # Predict current segment
        current_segment = self.predict_segment({
            'recency': int(current_rfm['Recency']),
            'frequency': int(current_rfm['Frequency']),
            'monetary': float(current_rfm['Monetary']),
            'avg_purchase_value': float(current_rfm['AvgPurchaseValue']),
            'total_items': int(current_rfm['TotalItems'])
        })
        
        # Calculate purchase trends
        df = pd.DataFrame(customer_transactions)
        df['transaction_date'] = pd.to_datetime(df['transaction_date'])
        df = df.sort_values('transaction_date')
        
        purchase_trend = {
            'first_purchase': df['transaction_date'].min().isoformat(),
            'last_purchase': df['transaction_date'].max().isoformat(),
            'total_transactions': len(df),
            'total_spent': float(df['amount'].sum()),
            'average_order_value': float(df['amount'].mean()),
            'purchase_frequency_days': float((df['transaction_date'].max() - df['transaction_date'].min()).days / max(len(df) - 1, 1))
        }
        
        return {
            'customer_id': customer_id,
            'current_segment': current_segment['segment'],
            'confidence': current_segment['confidence'],
            'rfm_metrics': {
                'recency': int(current_rfm['Recency']),
                'frequency': int(current_rfm['Frequency']),
                'monetary': float(current_rfm['Monetary']),
                'rfm_score': current_rfm['RFM_Score']
            },
            'purchase_trend': purchase_trend,
            'recommendations': current_segment['recommendations']
        }

# Export service instance
segmentation_service = CustomerSegmentationService()
