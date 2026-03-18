import { notFound } from 'next/navigation';
import Link from 'next/link';
import { carriers, getCarrierById } from '@/data/carriers';

function StarRating({ rating, size = 'md' }: { rating: number; size?: 'sm' | 'md' | 'lg' }) {
  const sizeClasses = {
    sm: 'w-4 h-4',
    md: 'w-5 h-5',
    lg: 'w-6 h-6',
  };

  return (
    <div className="flex items-center gap-1">
      {[1, 2, 3, 4, 5].map((star) => (
        <svg
          key={star}
          className={`${sizeClasses[size]} ${star <= rating ? 'text-[#f97316]' : 'text-gray-300'}`}
          fill="currentColor"
          viewBox="0 0 20 20"
        >
          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
        </svg>
      ))}
    </div>
  );
}

export function generateStaticParams() {
  return carriers.map((carrier) => ({
    id: carrier.id,
  }));
}

export default async function CarrierProfilePage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const carrier = getCarrierById(id);

  if (!carrier) {
    notFound();
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <section className="bg-[#1e3a5f] text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Link href="/carriers" className="text-gray-300 hover:text-white flex items-center gap-2 mb-6">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
            Back to Search
          </Link>

          <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-6">
            <div>
              <div className="flex items-center gap-3 mb-2">
                <h1 className="text-3xl md:text-4xl font-bold">{carrier.name}</h1>
                <span className={`px-3 py-1 rounded-full text-sm font-medium ${
                  carrier.type === 'carrier' 
                    ? 'bg-blue-500 text-white' 
                    : 'bg-purple-500 text-white'
                }`}>
                  {carrier.type === 'carrier' ? 'Carrier' : 'Broker'}
                </span>
              </div>
              <p className="text-gray-300 flex items-center gap-2">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
                {carrier.location}
              </p>
            </div>

            <div className="bg-white/10 backdrop-blur rounded-xl p-6 text-center">
              <div className="text-4xl font-bold text-[#f97316] mb-2">{carrier.rating.toFixed(1)}</div>
              <StarRating rating={carrier.rating} size="lg" />
              <p className="text-gray-300 mt-2">{carrier.reviewCount} verified reviews</p>
            </div>
          </div>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-8">
            {/* About */}
            <div className="bg-white rounded-xl shadow-sm p-6">
              <h2 className="text-xl font-semibold text-[#1e3a5f] mb-4">About</h2>
              <p className="text-gray-600 mb-4">{carrier.description}</p>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-4 text-sm">
                <div>
                  <span className="text-gray-500">Established</span>
                  <p className="font-semibold text-[#1e3a5f]">{carrier.established}</p>
                </div>
                <div>
                  <span className="text-gray-500">MC Number</span>
                  <p className="font-semibold text-[#1e3a5f]">{carrier.mcNumber}</p>
                </div>
                {carrier.fleetSize && (
                  <div>
                    <span className="text-gray-500">Fleet Size</span>
                    <p className="font-semibold text-[#1e3a5f]">{carrier.fleetSize}</p>
                  </div>
                )}
              </div>
            </div>

            {/* Reviews */}
            <div className="bg-white rounded-xl shadow-sm p-6">
              <h2 className="text-xl font-semibold text-[#1e3a5f] mb-6">Verified Reviews</h2>
              <div className="space-y-6">
                {carrier.reviews.map((review) => (
                  <div key={review.id} className="border-b border-gray-100 pb-6 last:border-0 last:pb-0">
                    <div className="flex items-start justify-between mb-3">
                      <div>
                        <div className="flex items-center gap-2">
                          <span className="font-semibold text-[#1e3a5f]">{review.shipper}</span>
                          {review.verified && (
                            <span className="flex items-center gap-1 text-xs text-green-600 bg-green-50 px-2 py-0.5 rounded-full">
                              <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 20 20">
                                <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                              </svg>
                              Verified Shipper
                            </span>
                          )}
                        </div>
                        <p className="text-sm text-gray-500">{review.company}</p>
                      </div>
                      <div className="text-right">
                        <StarRating rating={review.rating} size="sm" />
                        <p className="text-sm text-gray-400 mt-1">{review.date}</p>
                      </div>
                    </div>
                    <h4 className="font-medium text-gray-900 mb-2">{review.title}</h4>
                    <p className="text-gray-600 text-sm">{review.content}</p>
                    <div className="flex gap-2 mt-3">
                      {review.lanes.map((lane) => (
                        <span key={lane} className="px-2 py-1 bg-[#1e3a5f]/10 rounded text-xs text-[#1e3a5f]">
                          {lane}
                        </span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Equipment */}
            <div className="bg-white rounded-xl shadow-sm p-6">
              <h3 className="font-semibold text-[#1e3a5f] mb-4">Equipment Types</h3>
              <div className="flex flex-wrap gap-2">
                {carrier.equipment.map((eq) => (
                  <span key={eq} className="px-3 py-1.5 bg-gray-100 rounded-lg text-sm text-gray-700">
                    {eq}
                  </span>
                ))}
              </div>
            </div>

            {/* Lanes */}
            <div className="bg-white rounded-xl shadow-sm p-6">
              <h3 className="font-semibold text-[#1e3a5f] mb-4">Top Lanes</h3>
              <div className="space-y-2">
                {carrier.lanes.map((lane) => (
                  <div key={lane} className="flex items-center gap-2 px-3 py-2 bg-[#1e3a5f]/5 rounded-lg">
                    <svg className="w-4 h-4 text-[#f97316]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                    </svg>
                    <span className="text-sm text-[#1e3a5f]">{lane}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Account Managers */}
            <div className="bg-white rounded-xl shadow-sm p-6">
              <h3 className="font-semibold text-[#1e3a5f] mb-4">Account Managers</h3>
              <div className="space-y-4">
                {carrier.accountManagers.map((am) => (
                  <div key={am.email} className="border border-gray-100 rounded-lg p-4">
                    <div className="flex justify-between items-start mb-2">
                      <div>
                        <p className="font-medium text-gray-900">{am.name}</p>
                        <p className="text-sm text-gray-500">{am.title}</p>
                      </div>
                      <div className="flex items-center gap-1">
                        <svg className="w-4 h-4 text-[#f97316]" fill="currentColor" viewBox="0 0 20 20">
                          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                        </svg>
                        <span className="text-sm font-medium">{am.rating.toFixed(1)}</span>
                      </div>
                    </div>
                    <a href={`mailto:${am.email}`} className="text-sm text-[#f97316] hover:underline">
                      {am.email}
                    </a>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
