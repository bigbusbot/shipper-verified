'use client';

import { useState } from 'react';
import Link from 'next/link';
import { carriers, Carrier } from '@/data/carriers';

function StarRating({ rating }: { rating: number }) {
  return (
    <div className="flex items-center gap-1">
      {[1, 2, 3, 4, 5].map((star) => (
        <svg
          key={star}
          className={`w-5 h-5 ${star <= rating ? 'text-[#f97316]' : 'text-gray-300'}`}
          fill="currentColor"
          viewBox="0 0 20 20"
        >
          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
        </svg>
      ))}
      <span className="ml-2 text-gray-600 font-medium">{rating.toFixed(1)}</span>
    </div>
  );
}

function CarrierCard({ carrier }: { carrier: Carrier }) {
  return (
    <Link href={`/carriers/${carrier.id}`}>
      <div className="bg-white rounded-xl shadow-md hover:shadow-lg transition p-6 border border-gray-100">
        <div className="flex justify-between items-start mb-4">
          <div>
            <h3 className="text-xl font-semibold text-[#1e3a5f]">{carrier.name}</h3>
            <p className="text-gray-500 text-sm flex items-center gap-1 mt-1">
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
              </svg>
              {carrier.location}
            </p>
          </div>
          <span className={`px-3 py-1 rounded-full text-sm font-medium ${
            carrier.type === 'carrier' 
              ? 'bg-blue-100 text-blue-800' 
              : 'bg-purple-100 text-purple-800'
          }`}>
            {carrier.type === 'carrier' ? 'Carrier' : 'Broker'}
          </span>
        </div>

        <StarRating rating={carrier.rating} />
        <p className="text-gray-500 text-sm mt-1">{carrier.reviewCount} verified reviews</p>

        <div className="mt-4">
          <p className="text-sm text-gray-600 font-medium mb-2">Equipment:</p>
          <div className="flex flex-wrap gap-2">
            {carrier.equipment.slice(0, 3).map((eq) => (
              <span key={eq} className="px-2 py-1 bg-gray-100 rounded text-xs text-gray-600">
                {eq}
              </span>
            ))}
          </div>
        </div>

        <div className="mt-4">
          <p className="text-sm text-gray-600 font-medium mb-2">Top Lanes:</p>
          <div className="flex flex-wrap gap-2">
            {carrier.lanes.slice(0, 3).map((lane) => (
              <span key={lane} className="px-2 py-1 bg-[#1e3a5f]/10 rounded text-xs text-[#1e3a5f]">
                {lane}
              </span>
            ))}
          </div>
        </div>
      </div>
    </Link>
  );
}

export default function CarriersPage() {
  const [searchQuery, setSearchQuery] = useState('');
  const [typeFilter, setTypeFilter] = useState<'all' | 'carrier' | 'broker'>('all');
  const [ratingFilter, setRatingFilter] = useState<number>(0);

  const filteredCarriers = carriers.filter((carrier) => {
    const matchesSearch = 
      carrier.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      carrier.location.toLowerCase().includes(searchQuery.toLowerCase()) ||
      carrier.lanes.some(l => l.toLowerCase().includes(searchQuery.toLowerCase())) ||
      carrier.equipment.some(e => e.toLowerCase().includes(searchQuery.toLowerCase()));
    
    const matchesType = typeFilter === 'all' || carrier.type === typeFilter;
    const matchesRating = carrier.rating >= ratingFilter;

    return matchesSearch && matchesType && matchesRating;
  });

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Search Header */}
      <section className="bg-[#1e3a5f] text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-3xl md:text-4xl font-bold mb-6">Find Carriers & Brokers</h1>
          <div className="relative">
            <input
              type="text"
              placeholder="Search by name, location, lane, or equipment type..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full px-6 py-4 pr-12 rounded-lg text-gray-900 text-lg focus:outline-none focus:ring-2 focus:ring-[#f97316]"
            />
            <svg
              className="absolute right-4 top-1/2 transform -translate-y-1/2 w-6 h-6 text-gray-400"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
          </div>
        </div>
      </section>

      {/* Filters & Results */}
      <section className="py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Filters */}
          <div className="bg-white rounded-lg shadow-sm p-4 mb-8 flex flex-wrap gap-4 items-center">
            <div className="flex items-center gap-2">
              <label className="text-sm font-medium text-gray-700">Type:</label>
              <select
                value={typeFilter}
                onChange={(e) => setTypeFilter(e.target.value as 'all' | 'carrier' | 'broker')}
                className="border rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-[#f97316]"
              >
                <option value="all">All</option>
                <option value="carrier">Carriers Only</option>
                <option value="broker">Brokers Only</option>
              </select>
            </div>

            <div className="flex items-center gap-2">
              <label className="text-sm font-medium text-gray-700">Min Rating:</label>
              <select
                value={ratingFilter}
                onChange={(e) => setRatingFilter(Number(e.target.value))}
                className="border rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-[#f97316]"
              >
                <option value={0}>Any Rating</option>
                <option value={3}>3+ Stars</option>
                <option value={4}>4+ Stars</option>
                <option value={4.5}>4.5+ Stars</option>
              </select>
            </div>

            <div className="ml-auto text-sm text-gray-600">
              {filteredCarriers.length} results
            </div>
          </div>

          {/* Results Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredCarriers.map((carrier) => (
              <CarrierCard key={carrier.id} carrier={carrier} />
            ))}
          </div>

          {filteredCarriers.length === 0 && (
            <div className="text-center py-12">
              <p className="text-gray-500 text-lg">No carriers found matching your criteria.</p>
              <button
                onClick={() => {
                  setSearchQuery('');
                  setTypeFilter('all');
                  setRatingFilter(0);
                }}
                className="mt-4 text-[#f97316] hover:underline"
              >
                Clear filters
              </button>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
