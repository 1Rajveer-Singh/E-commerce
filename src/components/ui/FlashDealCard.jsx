import React, { useState, useEffect } from 'react';
import { formatPriceWithDiscount } from '../../utils/currency';
import Badge from '../ui/Badge';
import Button from '../ui/Button';
import Card from '../ui/Card';

const FlashDealCard = ({ deal, onAddToCart, onGrabDeal }) => {
  const [timeLeft, setTimeLeft] = useState(deal.endTime);
  const [isExpired, setIsExpired] = useState(false);

  useEffect(() => {
    const timer = setInterval(() => {
      const now = new Date().getTime();
      const distance = deal.endTime - now;
      
      if (distance < 0) {
        setIsExpired(true);
        clearInterval(timer);
        setTimeLeft("EXPIRED");
        return;
      }

      const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
      const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
      const seconds = Math.floor((distance % (1000 * 60)) / 1000);

      setTimeLeft(`${hours.toString().padStart(2, '0')}:${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`);
    }, 1000);

    return () => clearInterval(timer);
  }, [deal.endTime]);

  const priceInfo = formatPriceWithDiscount(deal.originalPrice, deal.salePrice);

  const handleGrabDeal = () => {
    if (!isExpired && onGrabDeal) {
      onGrabDeal(deal);
    }
  };

  const handleAddToCart = () => {
    if (!isExpired && onAddToCart) {
      onAddToCart(deal);
    }
  };

  return (
    <Card className={`relative overflow-hidden group transition-all duration-300 ${
      isExpired ? 'opacity-60 grayscale' : 'hover:shadow-xl hover:scale-[1.02]'
    }`}>
      {/* Discount Badge */}
      <div className="absolute top-4 right-4 z-10">
        <Badge 
          variant={isExpired ? "secondary" : "urgency"} 
          className={isExpired ? "" : "animate-pulse shadow-lg"}
        >
          {isExpired ? "EXPIRED" : `-${priceInfo.discount}%`}
        </Badge>
      </div>

      {/* Flash Deal Badge */}
      <div className="absolute top-4 left-4 z-10">
        <Badge 
          variant="warning" 
          className="bg-gradient-to-r from-yellow-400 to-orange-500 text-black font-bold animate-bounce"
        >
          ⚡ FLASH DEAL
        </Badge>
      </div>

      {/* Product Image */}
      <div className="bg-gray-100 rounded-lg overflow-hidden mb-4 aspect-square relative">
        <img
          src={deal.image}
          alt={deal.name}
          className={`w-full h-full object-cover transition-transform duration-300 ${
            isExpired ? '' : 'group-hover:scale-110'
          }`}
        />
        {/* Urgency Overlay */}
        {!isExpired && (
          <div className="absolute inset-0 bg-gradient-to-t from-red-500/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
        )}
      </div>

      {/* Deal Content */}
      <div className="space-y-3">
        <h3 className="font-semibold text-gray-900 line-clamp-2 group-hover:text-indigo-600 transition-colors">
          {deal.name}
        </h3>

        {/* Price Section */}
        <div className="space-y-2">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <span className="text-2xl font-bold text-red-600">
                {priceInfo.salePrice}
              </span>
              {priceInfo.hasDiscount && (
                <span className="text-lg text-gray-500 line-through">
                  {priceInfo.originalPrice}
                </span>
              )}
            </div>
            <div className="text-sm font-medium text-green-600">
              Save {priceInfo.savings}
            </div>
          </div>
        </div>

        {/* Timer Section */}
        <div className={`flex items-center justify-between p-3 rounded-lg ${
          isExpired 
            ? 'bg-gray-100 text-gray-500' 
            : 'bg-gradient-to-r from-red-50 to-orange-50 border border-red-200'
        }`}>
          <div className="flex items-center gap-2">
            <span className={`text-sm font-medium ${isExpired ? 'text-gray-500' : 'text-red-600'}`}>
              {isExpired ? '⏰ Deal Expired' : '⏰ Ends in:'}
            </span>
          </div>
          <div className={`font-mono text-lg font-bold ${
            isExpired ? 'text-gray-500' : 'text-red-600'
          }`}>
            {timeLeft}
          </div>
        </div>

        {/* Stock Indicator */}
        {deal.stock && (
          <div className="bg-gray-50 rounded-lg p-2">
            <div className="flex items-center justify-between text-sm">
              <span className="text-gray-600">Available:</span>
              <span className={`font-semibold ${
                deal.stock < 10 ? 'text-red-600' : 'text-green-600'
              }`}>
                {deal.stock} left
              </span>
            </div>
            {/* Stock Progress Bar */}
            <div className="mt-2 w-full bg-gray-200 rounded-full h-2">
              <div 
                className={`h-2 rounded-full transition-all duration-300 ${
                  deal.stock < 10 ? 'bg-red-500' : 'bg-green-500'
                }`}
                style={{ 
                  width: `${Math.max(10, (deal.stock / deal.originalStock) * 100)}%` 
                }}
              />
            </div>
          </div>
        )}

        {/* Action Buttons */}
        <div className="space-y-2">
          <Button
            variant={isExpired ? "secondary" : "urgency"}
            size="sm"
            className={`w-full transition-all duration-300 ${
              isExpired 
                ? 'cursor-not-allowed' 
                : 'hover:bg-red-700 hover:shadow-lg transform hover:scale-105'
            }`}
            disabled={isExpired}
            onClick={handleGrabDeal}
          >
            {isExpired ? 'Deal Expired' : 'Grab Deal Now'}
          </Button>
          
          <Button
            variant="outline"
            size="sm"
            className="w-full"
            disabled={isExpired}
            onClick={handleAddToCart}
          >
            {isExpired ? 'Unavailable' : 'Add to Cart'}
          </Button>
        </div>

        {/* Deal Popularity Indicator */}
        {deal.viewCount && (
          <div className="flex items-center justify-center text-xs text-gray-500 space-x-2">
            <span>👀 {deal.viewCount} people viewing</span>
            <span>•</span>
            <span>🔥 {deal.purchaseCount || 0} sold</span>
          </div>
        )}
      </div>
    </Card>
  );
};

export default FlashDealCard;