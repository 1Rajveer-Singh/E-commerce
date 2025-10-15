"""
Recommendation Engine Service
Collaborative filtering and content-based recommendations
"""

import numpy as np
import pandas as pd
from typing import Dict, List, Optional
from collections import defaultdict
from sklearn.metrics.pairwise import cosine_similarity
from sklearn.feature_extraction.text import TfidfVectorizer

class RecommendationService:
    def __init__(self):
        """Initialize the recommendation service"""
        self.user_item_matrix = None
        self.item_similarity_matrix = None
        self.product_features = None
        print("✅ Recommendation Service initialized")
    
    def build_user_item_matrix(self, interactions: List[Dict]) -> np.ndarray:
        """
        Build user-item interaction matrix
        
        Args:
            interactions: List of {'user_id', 'product_id', 'rating' or 'quantity'}
        
        Returns:
            User-item matrix as numpy array
        """
        df = pd.DataFrame(interactions)
        
        # Create pivot table
        matrix = df.pivot_table(
            index='user_id',
            columns='product_id',
            values='rating' if 'rating' in df.columns else 'quantity',
            fill_value=0
        )
        
        self.user_item_matrix = matrix
        return matrix.values
    
    def collaborative_filtering(
        self,
        user_id: str,
        interactions: List[Dict],
        n_recommendations: int = 10
    ) -> List[Dict]:
        """
        Generate recommendations using collaborative filtering
        
        Args:
            user_id: User identifier
            interactions: List of user-product interactions
            n_recommendations: Number of recommendations to return
        
        Returns:
            List of recommended products with scores
        """
        try:
            # Build user-item matrix
            matrix = self.build_user_item_matrix(interactions)
            
            # Calculate user similarity
            user_similarity = cosine_similarity(matrix)
            
            # Get user index
            user_idx = self.user_item_matrix.index.get_loc(user_id)
            
            # Find similar users
            similar_users = user_similarity[user_idx].argsort()[::-1][1:11]  # Top 10 similar users
            
            # Get recommendations from similar users
            user_ratings = matrix[user_idx]
            recommendations = defaultdict(float)
            
            for similar_user_idx in similar_users:
                similarity_score = user_similarity[user_idx][similar_user_idx]
                similar_user_ratings = matrix[similar_user_idx]
                
                # Find items the similar user liked but current user hasn't interacted with
                for item_idx, rating in enumerate(similar_user_ratings):
                    if user_ratings[item_idx] == 0 and rating > 0:
                        product_id = self.user_item_matrix.columns[item_idx]
                        recommendations[product_id] += rating * similarity_score
            
            # Sort and return top N
            sorted_recs = sorted(recommendations.items(), key=lambda x: x[1], reverse=True)[:n_recommendations]
            
            return [
                {
                    'product_id': str(product_id),
                    'score': float(score),
                    'method': 'collaborative_filtering'
                }
                for product_id, score in sorted_recs
            ]
        
        except Exception as e:
            print(f"Collaborative filtering error: {str(e)}")
            return []
    
    def content_based_recommendations(
        self,
        product_id: str,
        products: List[Dict],
        n_recommendations: int = 10
    ) -> List[Dict]:
        """
        Generate recommendations based on product content similarity
        
        Args:
            product_id: Product identifier
            products: List of products with 'id', 'name', 'category', 'description'
            n_recommendations: Number of recommendations
        
        Returns:
            List of similar products
        """
        try:
            df = pd.DataFrame(products)
            
            # Create content features (combine name, category, description)
            df['content'] = df.apply(
                lambda x: f"{x.get('name', '')} {x.get('category', '')} {x.get('description', '')}",
                axis=1
            )
            
            # TF-IDF vectorization
            tfidf = TfidfVectorizer(stop_words='english', max_features=100)
            tfidf_matrix = tfidf.fit_transform(df['content'])
            
            # Calculate similarity
            similarity_matrix = cosine_similarity(tfidf_matrix)
            
            # Find product index
            product_idx = df[df['id'] == product_id].index[0]
            
            # Get similar products
            similarity_scores = list(enumerate(similarity_matrix[product_idx]))
            similarity_scores = sorted(similarity_scores, key=lambda x: x[1], reverse=True)[1:n_recommendations+1]
            
            recommendations = []
            for idx, score in similarity_scores:
                recommendations.append({
                    'product_id': str(df.iloc[idx]['id']),
                    'name': df.iloc[idx]['name'],
                    'score': float(score),
                    'method': 'content_based'
                })
            
            return recommendations
        
        except Exception as e:
            print(f"Content-based filtering error: {str(e)}")
            return []
    
    def hybrid_recommendations(
        self,
        user_id: str,
        product_id: Optional[str],
        interactions: List[Dict],
        products: List[Dict],
        n_recommendations: int = 10,
        cf_weight: float = 0.6,
        cb_weight: float = 0.4
    ) -> List[Dict]:
        """
        Generate hybrid recommendations combining collaborative and content-based
        
        Args:
            user_id: User identifier
            product_id: Optional product for content-based similarity
            interactions: User-product interactions
            products: Product catalog
            n_recommendations: Number of recommendations
            cf_weight: Weight for collaborative filtering
            cb_weight: Weight for content-based filtering
        
        Returns:
            Combined recommendations
        """
        recommendations = {}
        
        # Collaborative filtering
        cf_recs = self.collaborative_filtering(user_id, interactions, n_recommendations * 2)
        for rec in cf_recs:
            recommendations[rec['product_id']] = rec['score'] * cf_weight
        
        # Content-based filtering (if product_id provided)
        if product_id:
            cb_recs = self.content_based_recommendations(product_id, products, n_recommendations * 2)
            for rec in cb_recs:
                if rec['product_id'] in recommendations:
                    recommendations[rec['product_id']] += rec['score'] * cb_weight
                else:
                    recommendations[rec['product_id']] = rec['score'] * cb_weight
        
        # Sort and return top N
        sorted_recs = sorted(recommendations.items(), key=lambda x: x[1], reverse=True)[:n_recommendations]
        
        # Get product details
        product_map = {str(p['id']): p for p in products}
        
        return [
            {
                'product_id': product_id,
                'score': float(score),
                'method': 'hybrid',
                'product_name': product_map.get(product_id, {}).get('name', 'Unknown'),
                'category': product_map.get(product_id, {}).get('category', 'Unknown')
            }
            for product_id, score in sorted_recs
            if product_id in product_map
        ]
    
    def trending_products(
        self,
        interactions: List[Dict],
        time_window_days: int = 30,
        n_recommendations: int = 10
    ) -> List[Dict]:
        """
        Get trending products based on recent interactions
        
        Args:
            interactions: User-product interactions with 'created_at' timestamp
            time_window_days: Time window for trending calculation
            n_recommendations: Number of products to return
        
        Returns:
            List of trending products
        """
        try:
            df = pd.DataFrame(interactions)
            df['created_at'] = pd.to_datetime(df['created_at'])
            
            # Filter recent interactions
            cutoff_date = df['created_at'].max() - pd.Timedelta(days=time_window_days)
            recent_df = df[df['created_at'] >= cutoff_date]
            
            # Calculate trending score (frequency * recency)
            product_stats = recent_df.groupby('product_id').agg({
                'created_at': ['count', 'max'],
                'user_id': 'nunique'
            })
            
            product_stats.columns = ['frequency', 'last_interaction', 'unique_users']
            
            # Recency score (days from now)
            product_stats['recency_score'] = (
                (df['created_at'].max() - product_stats['last_interaction']).dt.days.max() -
                (df['created_at'].max() - product_stats['last_interaction']).dt.days
            )
            
            # Calculate trending score
            product_stats['trending_score'] = (
                product_stats['frequency'] * 0.4 +
                product_stats['recency_score'] * 0.3 +
                product_stats['unique_users'] * 0.3
            )
            
            # Sort and get top products
            trending = product_stats.sort_values('trending_score', ascending=False).head(n_recommendations)
            
            return [
                {
                    'product_id': str(product_id),
                    'trending_score': float(row['trending_score']),
                    'frequency': int(row['frequency']),
                    'unique_users': int(row['unique_users']),
                    'method': 'trending'
                }
                for product_id, row in trending.iterrows()
            ]
        
        except Exception as e:
            print(f"Trending products error: {str(e)}")
            return []
    
    def personalized_recommendations(
        self,
        user_id: str,
        user_segment: str,
        interactions: List[Dict],
        products: List[Dict],
        n_recommendations: int = 10
    ) -> List[Dict]:
        """
        Generate personalized recommendations based on user segment
        
        Args:
            user_id: User identifier
            user_segment: User's customer segment
            interactions: User interactions
            products: Product catalog
            n_recommendations: Number of recommendations
        
        Returns:
            Personalized recommendations
        """
        # Segment-based rules
        segment_preferences = {
            'Champions': {'min_price': 50000, 'categories': ['Premium', 'High-end']},
            'Loyal Customers': {'min_price': 20000, 'categories': ['Popular', 'Mid-range']},
            'Potential Loyalists': {'min_price': 10000, 'categories': ['Trending', 'Budget']},
            'At Risk': {'max_price': 30000, 'discount': True},
            'Lost Customers': {'max_price': 20000, 'discount': True}
        }
        
        preferences = segment_preferences.get(user_segment, {})
        
        # Filter products based on segment preferences
        filtered_products = products
        if 'min_price' in preferences:
            filtered_products = [p for p in filtered_products if p.get('price', 0) >= preferences['min_price']]
        if 'max_price' in preferences:
            filtered_products = [p for p in filtered_products if p.get('price', 0) <= preferences['max_price']]
        
        # Get hybrid recommendations
        return self.hybrid_recommendations(
            user_id=user_id,
            product_id=None,
            interactions=interactions,
            products=filtered_products,
            n_recommendations=n_recommendations
        )

# Export service instance
recommendation_service = RecommendationService()
