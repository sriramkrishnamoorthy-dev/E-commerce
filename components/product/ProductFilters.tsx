'use client';

import { Card, Slider, Rate, Select, Button } from 'antd';
import { FilterOptions } from '@/types';
import { useState } from 'react';

interface ProductFiltersProps {
  onFilterChange: (filters: FilterOptions) => void;
}

export default function ProductFilters({ onFilterChange }: ProductFiltersProps) {
  const [priceRange, setPriceRange] = useState<[number, number]>([0, 1000]);
  const [rating, setRating] = useState<number>(0);
  const [sortBy, setSortBy] = useState<FilterOptions['sortBy']>();

  const handleApplyFilters = () => {
    onFilterChange({
      minPrice: priceRange[0],
      maxPrice: priceRange[1],
      minRating: rating,
      sortBy,
    });
  };

  const handleReset = () => {
    setPriceRange([0, 1000]);
    setRating(0);
    setSortBy(undefined);
    onFilterChange({});
  };

  return (
    <Card title="Filters" className="sticky top-20">
      <div className="space-y-6">
        <div>
          <h4 className="font-semibold mb-3">Sort By</h4>
          <Select
            className="w-full"
            placeholder="Select sorting"
            value={sortBy}
            onChange={setSortBy}
            allowClear
            options={[
              { label: 'Price: Low to High', value: 'price-asc' },
              { label: 'Price: High to Low', value: 'price-desc' },
              { label: 'Most Popular', value: 'popularity' },
              { label: 'Newest', value: 'newest' },
            ]}
          />
        </div>

        <div>
          <h4 className="font-semibold mb-3">Price Range</h4>
          <Slider
            range
            min={0}
            max={1000}
            value={priceRange}
            onChange={(value) => setPriceRange(value as [number, number])}
            tooltip={{ formatter: (value) => `$${value}` }}
          />
          <div className="flex justify-between text-sm text-gray-600 mt-2">
            <span>${priceRange[0]}</span>
            <span>${priceRange[1]}</span>
          </div>
        </div>

        <div>
          <h4 className="font-semibold mb-3">Minimum Rating</h4>
          <Rate value={rating} onChange={setRating} />
        </div>

        <div className="flex gap-2">
          <Button type="primary" onClick={handleApplyFilters} className="flex-1">
            Apply
          </Button>
          <Button onClick={handleReset}>Reset</Button>
        </div>
      </div>
    </Card>
  );
}
