"""
Analytics Service
Business intelligence and predictive analytics
"""

import pandas as pd
import numpy as np
from datetime import datetime, timedelta
from typing import Dict, List, Optional
from collections import defaultdict

class AnalyticsService:
    def __init__(self):
        """Initialize analytics service"""
        print("✅ Analytics Service initialized")
    
    def calculate_customer_lifetime_value(
        self,
        customer_id: str,
        transactions: List[Dict],
        prediction_months: int = 12
    ) -> Dict:
        """
        Calculate Customer Lifetime Value (CLV)
        
        CLV = (Average Purchase Value × Purchase Frequency) × Average Customer Lifespan
        """
        try:
            customer_txns = [t for t in transactions if t.get('customer_id') == customer_id]
            
            if not customer_txns:
                return {'error': 'No transactions found'}
            
            df = pd.DataFrame(customer_txns)
            df['transaction_date'] = pd.to_datetime(df['transaction_date'])
            df = df.sort_values('transaction_date')
            
            # Calculate metrics
            total_revenue = df['amount'].sum()
            num_transactions = len(df)
            avg_purchase_value = total_revenue / num_transactions
            
            # Calculate purchase frequency
            days_active = (df['transaction_date'].max() - df['transaction_date'].min()).days
            purchase_frequency = num_transactions / max(days_active / 30, 1)  # Purchases per month
            
            # Calculate churn probability (simple model)
            days_since_last_purchase = (datetime.now() - df['transaction_date'].max()).days
            churn_probability = min(days_since_last_purchase / 365, 0.9)
            
            # Calculate CLV
            monthly_value = avg_purchase_value * purchase_frequency
            predicted_lifespan_months = prediction_months * (1 - churn_probability)
            clv = monthly_value * predicted_lifespan_months
            
            return {
                'customer_id': customer_id,
                'clv': float(clv),
                'avg_purchase_value': float(avg_purchase_value),
                'purchase_frequency_monthly': float(purchase_frequency),
                'predicted_lifespan_months': float(predicted_lifespan_months),
                'total_revenue': float(total_revenue),
                'num_transactions': int(num_transactions),
                'churn_probability': float(churn_probability),
                'days_since_last_purchase': int(days_since_last_purchase)
            }
        
        except Exception as e:
            return {'error': f'CLV calculation error: {str(e)}'}
    
    def predict_churn(
        self,
        customer_id: str,
        transactions: List[Dict],
        threshold_days: int = 90
    ) -> Dict:
        """
        Predict customer churn probability
        """
        try:
            customer_txns = [t for t in transactions if t.get('customer_id') == customer_id]
            
            if not customer_txns:
                return {'error': 'No transactions found', 'churn_probability': 1.0}
            
            df = pd.DataFrame(customer_txns)
            df['transaction_date'] = pd.to_datetime(df['transaction_date'])
            
            # Calculate churn indicators
            last_purchase = df['transaction_date'].max()
            days_since_last_purchase = (datetime.now() - last_purchase).days
            
            # Calculate purchase intervals
            intervals = df['transaction_date'].diff().dt.days.dropna()
            avg_interval = intervals.mean() if len(intervals) > 0 else threshold_days
            
            # Churn probability based on multiple factors
            recency_score = min(days_since_last_purchase / threshold_days, 1.0)
            interval_score = min(days_since_last_purchase / max(avg_interval, 1), 1.0)
            
            # Frequency score (lower frequency = higher churn)
            num_transactions = len(df)
            frequency_score = 1 / (1 + np.log1p(num_transactions))
            
            # Combined churn probability
            churn_probability = (recency_score * 0.5 + interval_score * 0.3 + frequency_score * 0.2)
            
            # Churn risk level
            if churn_probability < 0.3:
                risk_level = 'Low'
            elif churn_probability < 0.6:
                risk_level = 'Medium'
            else:
                risk_level = 'High'
            
            return {
                'customer_id': customer_id,
                'churn_probability': float(churn_probability),
                'risk_level': risk_level,
                'days_since_last_purchase': int(days_since_last_purchase),
                'avg_purchase_interval': float(avg_interval),
                'num_transactions': int(num_transactions),
                'last_purchase_date': last_purchase.isoformat()
            }
        
        except Exception as e:
            return {'error': f'Churn prediction error: {str(e)}'}
    
    def sales_forecast(
        self,
        transactions: List[Dict],
        forecast_days: int = 30
    ) -> Dict:
        """
        Forecast future sales using moving average
        """
        try:
            df = pd.DataFrame(transactions)
            df['transaction_date'] = pd.to_datetime(df['transaction_date'])
            
            # Aggregate daily sales
            daily_sales = df.groupby(df['transaction_date'].dt.date)['amount'].sum()
            daily_sales.index = pd.to_datetime(daily_sales.index)
            
            # Calculate moving averages
            ma_7 = daily_sales.rolling(window=7).mean()
            ma_30 = daily_sales.rolling(window=30).mean()
            
            # Simple forecast (using 7-day MA)
            forecast_value = ma_7.iloc[-1] if len(ma_7) > 0 else daily_sales.mean()
            forecast_total = forecast_value * forecast_days
            
            # Calculate trend
            if len(daily_sales) >= 30:
                recent_avg = daily_sales.tail(7).mean()
                past_avg = daily_sales.tail(30).head(7).mean()
                trend = 'increasing' if recent_avg > past_avg else 'decreasing'
                trend_percentage = ((recent_avg - past_avg) / past_avg * 100) if past_avg > 0 else 0
            else:
                trend = 'stable'
                trend_percentage = 0
            
            return {
                'forecast_days': forecast_days,
                'forecast_daily_avg': float(forecast_value),
                'forecast_total': float(forecast_total),
                'current_daily_avg': float(daily_sales.tail(7).mean()),
                'trend': trend,
                'trend_percentage': float(trend_percentage),
                'confidence': 'medium'  # Simple model, medium confidence
            }
        
        except Exception as e:
            return {'error': f'Forecast error: {str(e)}'}
    
    def cohort_analysis(
        self,
        transactions: List[Dict]
    ) -> Dict:
        """
        Perform cohort analysis based on customer acquisition month
        """
        try:
            df = pd.DataFrame(transactions)
            df['transaction_date'] = pd.to_datetime(df['transaction_date'])
            
            # Get first purchase date for each customer (cohort)
            df['cohort'] = df.groupby('customer_id')['transaction_date'].transform('min').dt.to_period('M')
            df['transaction_month'] = df['transaction_date'].dt.to_period('M')
            
            # Calculate months since first purchase
            df['cohort_age'] = (df['transaction_month'] - df['cohort']).apply(lambda x: x.n)
            
            # Calculate cohort metrics
            cohort_data = df.groupby(['cohort', 'cohort_age']).agg({
                'customer_id': 'nunique',
                'amount': 'sum'
            }).reset_index()
            
            cohort_data.columns = ['cohort', 'cohort_age', 'customers', 'revenue']
            
            # Calculate retention rate
            cohort_sizes = cohort_data[cohort_data['cohort_age'] == 0].set_index('cohort')['customers']
            cohort_data['retention_rate'] = cohort_data.apply(
                lambda x: x['customers'] / cohort_sizes[x['cohort']] * 100 if x['cohort'] in cohort_sizes else 0,
                axis=1
            )
            
            # Convert to dict
            cohorts = defaultdict(dict)
            for _, row in cohort_data.iterrows():
                cohort_key = str(row['cohort'])
                age = int(row['cohort_age'])
                cohorts[cohort_key][age] = {
                    'customers': int(row['customers']),
                    'revenue': float(row['revenue']),
                    'retention_rate': float(row['retention_rate'])
                }
            
            return {
                'cohorts': dict(cohorts),
                'total_cohorts': len(cohorts)
            }
        
        except Exception as e:
            return {'error': f'Cohort analysis error: {str(e)}'}
    
    def product_performance(
        self,
        transactions: List[Dict],
        top_n: int = 20
    ) -> Dict:
        """
        Analyze product performance metrics
        """
        try:
            df = pd.DataFrame(transactions)
            
            if 'product_id' not in df.columns:
                return {'error': 'product_id not found in transactions'}
            
            # Aggregate by product
            product_stats = df.groupby('product_id').agg({
                'amount': ['sum', 'mean', 'count'],
                'customer_id': 'nunique'
            })
            
            product_stats.columns = ['total_revenue', 'avg_price', 'units_sold', 'unique_customers']
            product_stats['revenue_per_customer'] = product_stats['total_revenue'] / product_stats['unique_customers']
            
            # Sort by revenue
            top_products = product_stats.sort_values('total_revenue', ascending=False).head(top_n)
            
            return {
                'top_products': [
                    {
                        'product_id': str(product_id),
                        'total_revenue': float(row['total_revenue']),
                        'units_sold': int(row['units_sold']),
                        'avg_price': float(row['avg_price']),
                        'unique_customers': int(row['unique_customers']),
                        'revenue_per_customer': float(row['revenue_per_customer'])
                    }
                    for product_id, row in top_products.iterrows()
                ],
                'total_products_analyzed': len(product_stats)
            }
        
        except Exception as e:
            return {'error': f'Product performance error: {str(e)}'}
    
    def business_metrics_summary(
        self,
        transactions: List[Dict],
        period_days: int = 30
    ) -> Dict:
        """
        Calculate comprehensive business metrics
        """
        try:
            df = pd.DataFrame(transactions)
            df['transaction_date'] = pd.to_datetime(df['transaction_date'])
            
            # Filter for period
            cutoff_date = df['transaction_date'].max() - timedelta(days=period_days)
            period_df = df[df['transaction_date'] >= cutoff_date]
            
            # Previous period for comparison
            prev_cutoff = cutoff_date - timedelta(days=period_days)
            prev_period_df = df[(df['transaction_date'] >= prev_cutoff) & (df['transaction_date'] < cutoff_date)]
            
            # Calculate metrics
            metrics = {
                'current_period': {
                    'total_revenue': float(period_df['amount'].sum()),
                    'num_transactions': int(len(period_df)),
                    'unique_customers': int(period_df['customer_id'].nunique()),
                    'avg_order_value': float(period_df['amount'].mean()),
                    'avg_revenue_per_customer': float(period_df.groupby('customer_id')['amount'].sum().mean())
                },
                'previous_period': {
                    'total_revenue': float(prev_period_df['amount'].sum()),
                    'num_transactions': int(len(prev_period_df)),
                    'unique_customers': int(prev_period_df['customer_id'].nunique())
                }
            }
            
            # Calculate growth rates
            if metrics['previous_period']['total_revenue'] > 0:
                metrics['growth'] = {
                    'revenue_growth': float(
                        (metrics['current_period']['total_revenue'] - metrics['previous_period']['total_revenue'])
                        / metrics['previous_period']['total_revenue'] * 100
                    ),
                    'transaction_growth': float(
                        (metrics['current_period']['num_transactions'] - metrics['previous_period']['num_transactions'])
                        / metrics['previous_period']['num_transactions'] * 100
                    ),
                    'customer_growth': float(
                        (metrics['current_period']['unique_customers'] - metrics['previous_period']['unique_customers'])
                        / metrics['previous_period']['unique_customers'] * 100
                    )
                }
            
            return metrics
        
        except Exception as e:
            return {'error': f'Business metrics error: {str(e)}'}

# Export service instance
analytics_service = AnalyticsService()
