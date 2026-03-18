import Link from 'next/link';

export default function Home() {
  return (
    <div>
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-[#1e3a5f] to-[#152a45] text-white py-20 lg:py-32">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6">
              The Trusted Voice of{' '}
              <span className="text-[#f97316]">American Shippers</span>
            </h1>
            <p className="text-xl md:text-2xl text-gray-300 max-w-3xl mx-auto mb-10">
              Real reviews from verified shippers. Find reliable carriers, match lanes, 
              and eliminate empty miles.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                href="/carriers"
                className="bg-[#f97316] hover:bg-[#ea580c] text-white px-8 py-4 rounded-lg font-semibold text-lg transition"
              >
                Search Carriers
              </Link>
              <Link
                href="/verify"
                className="bg-white/10 hover:bg-white/20 backdrop-blur text-white px-8 py-4 rounded-lg font-semibold text-lg transition border border-white/30"
              >
                Join as a Shipper
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            <div>
              <div className="text-4xl font-bold text-[#1e3a5f]">2,500+</div>
              <div className="text-gray-600 mt-2">Verified Shippers</div>
            </div>
            <div>
              <div className="text-4xl font-bold text-[#1e3a5f]">8,400+</div>
              <div className="text-gray-600 mt-2">Carrier Reviews</div>
            </div>
            <div>
              <div className="text-4xl font-bold text-[#1e3a5f]">15,000+</div>
              <div className="text-gray-600 mt-2">Lanes Matched</div>
            </div>
            <div>
              <div className="text-4xl font-bold text-[#f97316]">98%</div>
              <div className="text-gray-600 mt-2">Shipper Satisfaction</div>
            </div>
          </div>
        </div>
      </section>

      {/* Value Props */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl md:text-4xl font-bold text-center text-[#1e3a5f] mb-16">
            Why Shippers Trust Us
          </h2>
          <div className="grid md:grid-cols-3 gap-10">
            <div className="text-center">
              <div className="w-16 h-16 bg-[#f97316]/10 rounded-full flex items-center justify-center mx-auto mb-6">
                <svg className="w-8 h-8 text-[#f97316]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                </svg>
              </div>
              <h3 className="text-xl font-semibold text-[#1e3a5f] mb-4">Verified Reviews</h3>
              <p className="text-gray-600">
                Every review comes from a verified shipper. No fake reviews, no carrier manipulation. 
                Just honest feedback from real shippers.
              </p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 bg-[#f97316]/10 rounded-full flex items-center justify-center mx-auto mb-6">
                <svg className="w-8 h-8 text-[#f97316]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                </svg>
              </div>
              <h3 className="text-xl font-semibold text-[#1e3a5f] mb-4">Lane Matching</h3>
              <p className="text-gray-600">
                Upload your lanes and connect with other shippers. Eliminate empty miles by 
                pairing complementary freight.
              </p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 bg-[#f97316]/10 rounded-full flex items-center justify-center mx-auto mb-6">
                <svg className="w-8 h-8 text-[#f97316]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
                </svg>
              </div>
              <h3 className="text-xl font-semibold text-[#1e3a5f] mb-4">Account Manager Ratings</h3>
              <p className="text-gray-600">
                Know who you&apos;re working with before you sign. Rate and review specific 
                account managers, not just companies.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl md:text-4xl font-bold text-center text-[#1e3a5f] mb-16">
            How It Works
          </h2>
          <div className="grid md:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="w-12 h-12 bg-[#1e3a5f] text-white rounded-full flex items-center justify-center mx-auto mb-4 text-xl font-bold">
                1
              </div>
              <h3 className="font-semibold text-[#1e3a5f] mb-2">Get Verified</h3>
              <p className="text-gray-600 text-sm">
                Verify your shipper status with MC number and load documentation.
              </p>
            </div>
            <div className="text-center">
              <div className="w-12 h-12 bg-[#1e3a5f] text-white rounded-full flex items-center justify-center mx-auto mb-4 text-xl font-bold">
                2
              </div>
              <h3 className="font-semibold text-[#1e3a5f] mb-2">Share Reviews</h3>
              <p className="text-gray-600 text-sm">
                Rate carriers and brokers you&apos;ve worked with. Help other shippers.
              </p>
            </div>
            <div className="text-center">
              <div className="w-12 h-12 bg-[#1e3a5f] text-white rounded-full flex items-center justify-center mx-auto mb-4 text-xl font-bold">
                3
              </div>
              <h3 className="font-semibold text-[#1e3a5f] mb-2">Upload Lanes</h3>
              <p className="text-gray-600 text-sm">
                Add your regular lanes to find shipper partners for backhauls.
              </p>
            </div>
            <div className="text-center">
              <div className="w-12 h-12 bg-[#f97316] text-white rounded-full flex items-center justify-center mx-auto mb-4 text-xl font-bold">
                4
              </div>
              <h3 className="font-semibold text-[#1e3a5f] mb-2">Match & Save</h3>
              <p className="text-gray-600 text-sm">
                Connect with shippers who have complementary lanes and reduce costs.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-[#1e3a5f] text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">
            Ready to Find Better Carriers?
          </h2>
          <p className="text-xl text-gray-300 mb-10">
            Join thousands of shippers who trust Shipper Verified for honest carrier reviews and lane matching.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/verify"
              className="bg-[#f97316] hover:bg-[#ea580c] px-8 py-4 rounded-lg font-semibold text-lg transition"
            >
              Get Verified Today
            </Link>
            <Link
              href="/carriers"
              className="bg-white/10 hover:bg-white/20 border border-white/30 px-8 py-4 rounded-lg font-semibold text-lg transition"
            >
              Browse Carriers
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
