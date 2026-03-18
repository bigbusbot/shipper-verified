import Link from 'next/link';

export default function DashboardPage() {
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <section className="bg-[#1e3a5f] text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-3xl md:text-4xl font-bold">Shipper Dashboard</h1>
          <p className="text-gray-300 mt-2">Manage your lanes, reviews, and matches</p>
        </div>
      </section>

      {/* Coming Soon Content */}
      <section className="py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="bg-white rounded-2xl shadow-lg p-12">
            <div className="w-20 h-20 bg-[#f97316]/10 rounded-full flex items-center justify-center mx-auto mb-8">
              <svg className="w-10 h-10 text-[#f97316]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
            
            <h2 className="text-3xl font-bold text-[#1e3a5f] mb-4">Coming Soon</h2>
            <p className="text-gray-600 text-lg mb-8 max-w-md mx-auto">
              We&apos;re building something powerful. The Shipper Dashboard will give you tools to:
            </p>

            <div className="grid md:grid-cols-3 gap-6 text-left mb-10">
              <div className="bg-gray-50 rounded-xl p-6">
                <div className="w-10 h-10 bg-[#1e3a5f]/10 rounded-lg flex items-center justify-center mb-4">
                  <svg className="w-5 h-5 text-[#1e3a5f]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-8l-4-4m0 0L8 8m4-4v12" />
                  </svg>
                </div>
                <h3 className="font-semibold text-[#1e3a5f] mb-2">Upload Lane Lists</h3>
                <p className="text-sm text-gray-600">Import your regular lanes via CSV or manual entry to find matching opportunities.</p>
              </div>

              <div className="bg-gray-50 rounded-xl p-6">
                <div className="w-10 h-10 bg-[#1e3a5f]/10 rounded-lg flex items-center justify-center mb-4">
                  <svg className="w-5 h-5 text-[#1e3a5f]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7h12m0 0l-4-4m4 4l-4 4m0 6H4m0 0l4 4m-4-4l4-4" />
                  </svg>
                </div>
                <h3 className="font-semibold text-[#1e3a5f] mb-2">Match with Shippers</h3>
                <p className="text-sm text-gray-600">Find other shippers with complementary lanes to eliminate deadhead miles.</p>
              </div>

              <div className="bg-gray-50 rounded-xl p-6">
                <div className="w-10 h-10 bg-[#1e3a5f]/10 rounded-lg flex items-center justify-center mb-4">
                  <svg className="w-5 h-5 text-[#1e3a5f]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                  </svg>
                </div>
                <h3 className="font-semibold text-[#1e3a5f] mb-2">Manage Reviews</h3>
                <p className="text-sm text-gray-600">Write, edit, and track all your carrier and broker reviews in one place.</p>
              </div>
            </div>

            <div className="bg-[#1e3a5f]/5 rounded-xl p-6 mb-8">
              <h3 className="font-semibold text-[#1e3a5f] mb-2">Get Early Access</h3>
              <p className="text-gray-600 text-sm mb-4">
                Join the waitlist to be notified when the dashboard launches.
              </p>
              <div className="flex gap-2 max-w-md mx-auto">
                <input
                  type="email"
                  placeholder="Enter your email"
                  className="flex-1 px-4 py-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-[#f97316]"
                />
                <button className="bg-[#f97316] hover:bg-[#ea580c] text-white px-6 py-3 rounded-lg font-semibold transition">
                  Notify Me
                </button>
              </div>
            </div>

            <Link
              href="/verify"
              className="inline-flex items-center gap-2 text-[#f97316] hover:text-[#ea580c] font-semibold"
            >
              Get verified while you wait
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </Link>
          </div>
        </div>
      </section>

      {/* Preview of Features */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl font-bold text-center text-[#1e3a5f] mb-12">Dashboard Preview</h2>
          
          {/* Mockup placeholder */}
          <div className="bg-gray-100 rounded-2xl p-8 border-2 border-dashed border-gray-300">
            <div className="grid md:grid-cols-4 gap-4 mb-6">
              {['Active Lanes', 'Pending Matches', 'Total Reviews', 'Savings'].map((stat) => (
                <div key={stat} className="bg-white rounded-lg p-4 text-center">
                  <div className="text-2xl font-bold text-[#1e3a5f]">--</div>
                  <div className="text-sm text-gray-500">{stat}</div>
                </div>
              ))}
            </div>
            <div className="grid md:grid-cols-2 gap-6">
              <div className="bg-white rounded-lg p-6">
                <h3 className="font-semibold text-gray-400 mb-4">Your Lanes</h3>
                <div className="space-y-2">
                  {[1, 2, 3].map((i) => (
                    <div key={i} className="h-10 bg-gray-100 rounded animate-pulse" />
                  ))}
                </div>
              </div>
              <div className="bg-white rounded-lg p-6">
                <h3 className="font-semibold text-gray-400 mb-4">Recent Matches</h3>
                <div className="space-y-2">
                  {[1, 2, 3].map((i) => (
                    <div key={i} className="h-10 bg-gray-100 rounded animate-pulse" />
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
