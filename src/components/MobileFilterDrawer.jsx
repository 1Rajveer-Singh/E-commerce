import React, { useState } from 'react';
import {
  XMarkIcon,
  ChevronDownIcon,
  ChevronUpIcon,
  FunnelIcon,
  StarIcon
} from '@heroicons/react/24/outline';
import { StarIcon as StarSolidIcon } from '@heroicons/react/24/solid';
import { TouchButton, ResponsiveModal } from '../utils/responsive';

const MobileFilterDrawer = ({ 
  isOpen, 
  onClose, 
  filters, 
  onFilterChange, 
  onClearFilters,
  categories,
  brands,
  priceRanges,
  ratingOptions 
}) => {
  const [expandedSections, setExpandedSections] = useState({
    category: true,
    brand: false,
    price: false,
    rating: false,
    quick: true
  });

  const toggleSection = (section) => {
    setExpandedSections(prev => ({
      ...prev,
      [section]: !prev[section]
    }));
  };

  const renderStars = (rating) => {
    return (
      <div className="flex items-center space-x-1">
        {[1, 2, 3, 4, 5].map((star) => (
          <StarSolidIcon
            key={star}
            className={`h-4 w-4 ${
              star <= parseInt(rating) ? 'text-yellow-400' : 'text-gray-300'
            }`}
          />
        ))}
      </div>
    );
  };

  const activeFiltersCount = Object.entries(filters).reduce((count, [key, value]) => {
    if (Array.isArray(value)) {
      return count + value.length;
    }
    return count + (value ? 1 : 0);
  }, 0);

  const FilterSection = ({ title, sectionKey, children, count = null }) => (
    <div className="border-b border-gray-200">
      <button
        onClick={() => toggleSection(sectionKey)}
        className="w-full flex items-center justify-between py-4 px-6 text-left"
      >
        <div className="flex items-center space-x-2">
          <span className="font-medium text-gray-900">{title}</span>
          {count !== null && (
            <span className="bg-gray-100 text-gray-700 text-xs px-2 py-1 rounded-full">
              {count}
            </span>
          )}
        </div>
        {expandedSections[sectionKey] ? (
          <ChevronUpIcon className="h-5 w-5 text-gray-400" />
        ) : (
          <ChevronDownIcon className="h-5 w-5 text-gray-400" />
        )}
      </button>
      {expandedSections[sectionKey] && (
        <div className="px-6 pb-4">
          {children}
        </div>
      )}
    </div>
  );

  return (
    <ResponsiveModal
      isOpen={isOpen}
      onClose={onClose}
      size="drawer"
    >
      {/* Header */}
      <div className="flex items-center justify-between p-6 border-b border-gray-200 bg-white sticky top-0 z-10">
        <div className="flex items-center space-x-2">
          <FunnelIcon className="h-6 w-6 text-gray-600" />
          <h2 className="text-xl font-semibold text-gray-900">Filters</h2>
          {activeFiltersCount > 0 && (
            <span className="bg-blue-100 text-blue-800 text-sm px-3 py-1 rounded-full">
              {activeFiltersCount}
            </span>
          )}
        </div>
        <div className="flex items-center space-x-2">
          {activeFiltersCount > 0 && (
            <TouchButton
              variant="outline"
              size="sm"
              onClick={onClearFilters}
            >
              Clear All
            </TouchButton>
          )}
          <button
            onClick={onClose}
            className="p-2 text-gray-400 hover:text-gray-600 rounded-full hover:bg-gray-100"
          >
            <XMarkIcon className="h-6 w-6" />
          </button>
        </div>
      </div>

      {/* Filter Content */}
      <div className="flex-1 overflow-y-auto">
        {/* Category Filter */}
        <FilterSection 
          title="Category" 
          sectionKey="category" 
          count={filters.category && filters.category !== 'All Categories' ? 1 : null}
        >
          <select
            value={filters.category}
            onChange={(e) => onFilterChange('category', e.target.value)}
            className="w-full border border-gray-300 rounded-lg px-4 py-3 text-base bg-white"
          >
            {categories.map(category => (
              <option key={category} value={category}>
                {category}
              </option>
            ))}
          </select>
        </FilterSection>

        {/* Brand Filter */}
        <FilterSection 
          title="Brand" 
          sectionKey="brand" 
          count={filters.brand.length}
        >
          <div className="space-y-3 max-h-48 overflow-y-auto">
            {brands.map(brand => (
              <label key={brand} className="flex items-center space-x-3 py-2">
                <input
                  type="checkbox"
                  checked={filters.brand.includes(brand)}
                  onChange={(e) => onFilterChange('brand', brand, e.target.checked)}
                  className="rounded border-gray-300 text-blue-600 h-5 w-5 focus:ring-blue-500"
                />
                <span className="text-base text-gray-700">{brand}</span>
              </label>
            ))}
          </div>
        </FilterSection>

        {/* Price Range */}
        <FilterSection 
          title="Price Range" 
          sectionKey="price" 
          count={filters.priceMin || filters.priceMax ? 1 : null}
        >
          <div className="space-y-4">
            <div className="flex space-x-3">
              <div className="flex-1">
                <label className="block text-sm font-medium text-gray-700 mb-2">Min Price</label>
                <input
                  type="number"
                  placeholder="$0"
                  value={filters.priceMin}
                  onChange={(e) => onFilterChange('priceMin', e.target.value)}
                  className="w-full border border-gray-300 rounded-lg px-4 py-3 text-base"
                />
              </div>
              <div className="flex-1">
                <label className="block text-sm font-medium text-gray-700 mb-2">Max Price</label>
                <input
                  type="number"
                  placeholder="Any"
                  value={filters.priceMax}
                  onChange={(e) => onFilterChange('priceMax', e.target.value)}
                  className="w-full border border-gray-300 rounded-lg px-4 py-3 text-base"
                />
              </div>
            </div>
            <div className="space-y-2">
              <p className="text-sm font-medium text-gray-700">Quick Ranges</p>
              {priceRanges.map(range => (
                <button
                  key={range.label}
                  onClick={() => {
                    onFilterChange('priceMin', range.min.toString());
                    onFilterChange('priceMax', range.max === 9999999 ? '' : range.max.toString());
                  }}
                  className="block w-full text-left text-base text-blue-600 hover:text-blue-700 py-2 px-3 rounded-lg hover:bg-blue-50"
                >
                  {range.label}
                </button>
              ))}
            </div>
          </div>
        </FilterSection>

        {/* Rating Filter */}
        <FilterSection 
          title="Customer Rating" 
          sectionKey="rating" 
          count={filters.rating ? 1 : null}
        >
          <div className="space-y-3">
            {ratingOptions.map(option => (
              <label key={option.value} className="flex items-center space-x-3 py-2">
                <input
                  type="radio"
                  name="rating"
                  value={option.value}
                  checked={filters.rating === option.value}
                  onChange={(e) => onFilterChange('rating', e.target.value)}
                  className="h-5 w-5 text-blue-600 focus:ring-blue-500"
                />
                <div className="flex items-center space-x-2">
                  {renderStars(parseInt(option.value))}
                  <span className="text-base text-gray-700">& Up</span>
                </div>
              </label>
            ))}
          </div>
        </FilterSection>

        {/* Quick Filters */}
        <FilterSection 
          title="Quick Filters" 
          sectionKey="quick" 
          count={[filters.inStock, filters.onSale, filters.freeShipping].filter(Boolean).length}
        >
          <div className="space-y-4">
            <label className="flex items-center space-x-3 py-2">
              <input
                type="checkbox"
                checked={filters.inStock}
                onChange={(e) => onFilterChange('inStock', e.target.checked)}
                className="rounded border-gray-300 text-blue-600 h-5 w-5 focus:ring-blue-500"
              />
              <div className="flex-1">
                <span className="text-base font-medium text-gray-900">In Stock Only</span>
                <p className="text-sm text-gray-500">Show only available products</p>
              </div>
            </label>
            <label className="flex items-center space-x-3 py-2">
              <input
                type="checkbox"
                checked={filters.onSale}
                onChange={(e) => onFilterChange('onSale', e.target.checked)}
                className="rounded border-gray-300 text-blue-600 h-5 w-5 focus:ring-blue-500"
              />
              <div className="flex-1">
                <span className="text-base font-medium text-gray-900">On Sale</span>
                <p className="text-sm text-gray-500">Discounted products only</p>
              </div>
            </label>
            <label className="flex items-center space-x-3 py-2">
              <input
                type="checkbox"
                checked={filters.freeShipping}
                onChange={(e) => onFilterChange('freeShipping', e.target.checked)}
                className="rounded border-gray-300 text-blue-600 h-5 w-5 focus:ring-blue-500"
              />
              <div className="flex-1">
                <span className="text-base font-medium text-gray-900">Free Shipping</span>
                <p className="text-sm text-gray-500">No shipping charges</p>
              </div>
            </label>
          </div>
        </FilterSection>
      </div>

      {/* Footer */}
      <div className="border-t border-gray-200 p-6 bg-white">
        <div className="flex space-x-3">
          <TouchButton
            variant="outline"
            onClick={onClearFilters}
            className="flex-1"
          >
            Clear All
          </TouchButton>
          <TouchButton
            onClick={onClose}
            className="flex-1"
          >
            Apply Filters
          </TouchButton>
        </div>
      </div>
    </ResponsiveModal>
  );
};

export default MobileFilterDrawer;
export { MobileFilterDrawer };