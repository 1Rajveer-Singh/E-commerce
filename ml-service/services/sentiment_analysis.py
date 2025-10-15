"""
Sentiment Analysis Service
Analyze product reviews and customer feedback
"""

from typing import Dict, List
import re
from collections import Counter

class SentimentAnalysisService:
    def __init__(self):
        """Initialize sentiment analysis service"""
        # Simple sentiment lexicon (can be enhanced with NLTK or transformers)
        self.positive_words = set([
            'good', 'great', 'excellent', 'amazing', 'wonderful', 'fantastic', 
            'love', 'best', 'perfect', 'awesome', 'nice', 'happy', 'satisfied',
            'quality', 'recommend', 'beautiful', 'impressed', 'outstanding'
        ])
        
        self.negative_words = set([
            'bad', 'terrible', 'awful', 'poor', 'worst', 'hate', 'disappointed',
            'useless', 'waste', 'broke', 'defective', 'horrible', 'annoying',
            'complaint', 'issue', 'problem', 'unhappy', 'dissatisfied'
        ])
        
        print("✅ Sentiment Analysis Service initialized")
    
    def analyze_text(self, text: str) -> Dict:
        """
        Analyze sentiment of a single text
        
        Args:
            text: Text to analyze
        
        Returns:
            Dictionary with sentiment score and classification
        """
        if not text:
            return {'sentiment': 'neutral', 'score': 0.0, 'confidence': 0.0}
        
        # Preprocess text
        text = text.lower()
        words = re.findall(r'\b\w+\b', text)
        
        # Count positive and negative words
        positive_count = sum(1 for word in words if word in self.positive_words)
        negative_count = sum(1 for word in words if word in self.negative_words)
        
        # Calculate sentiment score (-1 to 1)
        total_sentiment_words = positive_count + negative_count
        if total_sentiment_words == 0:
            score = 0.0
            sentiment = 'neutral'
            confidence = 0.0
        else:
            score = (positive_count - negative_count) / total_sentiment_words
            confidence = total_sentiment_words / len(words)
            
            if score > 0.2:
                sentiment = 'positive'
            elif score < -0.2:
                sentiment = 'negative'
            else:
                sentiment = 'neutral'
        
        return {
            'sentiment': sentiment,
            'score': float(score),
            'confidence': float(confidence),
            'positive_words_count': positive_count,
            'negative_words_count': negative_count
        }
    
    def analyze_reviews(self, reviews: List[Dict]) -> Dict:
        """
        Analyze multiple reviews
        
        Args:
            reviews: List of reviews with 'text' and optional 'rating'
        
        Returns:
            Aggregated sentiment analysis
        """
        if not reviews:
            return {'error': 'No reviews provided'}
        
        sentiments = []
        scores = []
        ratings = []
        
        for review in reviews:
            text = review.get('text', review.get('comment', ''))
            analysis = self.analyze_text(text)
            sentiments.append(analysis['sentiment'])
            scores.append(analysis['score'])
            
            if 'rating' in review:
                ratings.append(review['rating'])
        
        # Calculate aggregates
        sentiment_counts = Counter(sentiments)
        
        result = {
            'total_reviews': len(reviews),
            'average_sentiment_score': float(sum(scores) / len(scores)) if scores else 0.0,
            'sentiment_distribution': dict(sentiment_counts),
            'positive_percentage': float(sentiment_counts.get('positive', 0) / len(reviews) * 100),
            'negative_percentage': float(sentiment_counts.get('negative', 0) / len(reviews) * 100),
            'neutral_percentage': float(sentiment_counts.get('neutral', 0) / len(reviews) * 100)
        }
        
        if ratings:
            result['average_rating'] = float(sum(ratings) / len(ratings))
            result['rating_distribution'] = dict(Counter(ratings))
        
        return result
    
    def product_sentiment_summary(self, product_id: str, reviews: List[Dict]) -> Dict:
        """
        Generate sentiment summary for a specific product
        
        Args:
            product_id: Product identifier
            reviews: List of product reviews
        
        Returns:
            Product sentiment summary
        """
        product_reviews = [r for r in reviews if r.get('product_id') == product_id]
        
        if not product_reviews:
            return {'error': f'No reviews found for product {product_id}'}
        
        analysis = self.analyze_reviews(product_reviews)
        
        # Extract common themes (simple keyword extraction)
        all_text = ' '.join([r.get('text', '') for r in product_reviews])
        words = re.findall(r'\b\w+\b', all_text.lower())
        word_freq = Counter([w for w in words if len(w) > 4])  # Words longer than 4 chars
        
        return {
            'product_id': product_id,
            **analysis,
            'top_keywords': [{'word': word, 'count': count} for word, count in word_freq.most_common(10)],
            'overall_sentiment': 'positive' if analysis['average_sentiment_score'] > 0.2 else 
                               'negative' if analysis['average_sentiment_score'] < -0.2 else 'mixed'
        }

# Export service instance
sentiment_service = SentimentAnalysisService()
