import Link from 'next/link';

export default function VerifyPage() {
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero */}
      <section className="bg-gradient-to-br from-[#1e3a5f] to-[#152a45] text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mx-auto text-center">
            <div className="w-20 h-20 bg-[#f97316] rounded-full flex items-center justify-center mx-auto mb-8">
              <svg className="w-10 h-10 text-white" fill="currentColor" viewBox="0 0 24 24">
                <path d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
              </svg>
            </div>
            <h1 className="text-4xl md:text-5xl font-bold mb-6">Get Verified as a Shipper</h1>
            <p className="text-xl text-gray-300">
              Join the trusted community of verified shippers. Your voice matters.
            </p>
          </div>
        </div>
      </section>

      {/* Benefits */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-center text-[#1e3a5f] mb-16">Why Get Verified?</h2>
          <div className="grid md:grid-cols-3 gap-10">
            <div className="text-center">
              <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
                <svg className="w-8 h-8 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <h3 className="text-xl font-semibold text-[#1e3a5f] mb-4">Trusted Reviews</h3>
              <p className="text-gray-600">
                Your reviews get the verified badge, meaning carriers and other shippers know your feedback is legitimate.
              </p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-6">
                <svg className="w-8 h-8 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                </svg>
              </div>
              <h3 className="text-xl font-semibold text-[#1e3a5f] mb-4">Lane Matching Access</h3>
              <p className="text-gray-600">
                Only verified shippers can access lane matching features to find partners and reduce empty miles.
              </p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-6">
                <svg className="w-8 h-8 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
                </svg>
              </div>
              <h3 className="text-xl font-semibold text-[#1e3a5f] mb-4">Join the Community</h3>
              <p className="text-gray-600">
                Connect with other verified shippers, share insights, and shape the future of freight transparency.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-center text-[#1e3a5f] mb-16">How Verification Works</h2>
          
          <div className="max-w-4xl mx-auto">
            <div className="space-y-8">
              <div className="flex gap-6">
                <div className="flex-shrink-0">
                  <div className="w-12 h-12 bg-[#1e3a5f] text-white rounded-full flex items-center justify-center text-xl font-bold">
                    1
                  </div>
                </div>
                <div className="pt-2">
                  <h3 className="text-xl font-semibold text-[#1e3a5f] mb-2">Submit Your Information</h3>
                  <p className="text-gray-600">
                    Provide your company name, MC/DOT number (if applicable), and work email address. 
                    We need to verify you&apos;re a legitimate shipper.
                  </p>
                </div>
              </div>

              <div className="flex gap-6">
                <div className="flex-shrink-0">
                  <div className="w-12 h-12 bg-[#1e3a5f] text-white rounded-full flex items-center justify-center text-xl font-bold">
                    2
                  </div>
                </div>
                <div className="pt-2">
                  <h3 className="text-xl font-semibold text-[#1e3a5f] mb-2">Verify Your Role</h3>
                  <p className="text-gray-600">
                    We&apos;ll send a verification email to your company address. You may also be asked to 
                    provide a recent BOL or load tender to confirm you actively ship freight.
                  </p>
                </div>
              </div>

              <div className="flex gap-6">
                <div className="flex-shrink-0">
                  <div className="w-12 h-12 bg-[#1e3a5f] text-white rounded-full flex items-center justify-center text-xl font-bold">
                    3
                  </div>
                </div>
                <div className="pt-2">
                  <h3 className="text-xl font-semibold text-[#1e3a5f] mb-2">Review & Approval</h3>
                  <p className="text-gray-600">
                    Our team reviews your submission within 24-48 hours. We may reach out for 
                    additional information if needed.
                  </p>
                </div>
              </div>

              <div className="flex gap-6">
                <div className="flex-shrink-0">
                  <div className="w-12 h-12 bg-[#f97316] text-white rounded-full flex items-center justify-center text-xl font-bold">
                    ✓
                  </div>
                </div>
                <div className="pt-2">
                  <h3 className="text-xl font-semibold text-[#1e3a5f] mb-2">You&apos;re Verified!</h3>
                  <p className="text-gray-600">
                    Once approved, you&apos;ll get access to all verified shipper features: lane matching, 
                    verified review badges, and the shipper community.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Start Verification Form */}
      <section className="py-20">
        <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-white rounded-2xl shadow-lg p-8 md:p-12">
            <h2 className="text-2xl font-bold text-[#1e3a5f] mb-6 text-center">Start Your Verification</h2>
            
            <form className="space-y-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Full Name *
                </label>
                <input
                  type="text"
                  placeholder="John Smith"
                  className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-[#f97316] focus:border-transparent"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Work Email *
                </label>
                <input
                  type="email"
                  placeholder="john@company.com"
                  className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-[#f97316] focus:border-transparent"
                />
                <p className="text-sm text-gray-500 mt-1">Must be a company email (no Gmail, Yahoo, etc.)</p>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Company Name *
                </label>
                <input
                  type="text"
                  placeholder="Acme Manufacturing"
                  className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-[#f97316] focus:border-transparent"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Title/Role *
                </label>
                <input
                  type="text"
                  placeholder="Transportation Manager"
                  className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-[#f97316] focus:border-transparent"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Annual Freight Spend (Approximate)
                </label>
                <select className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-[#f97316] focus:border-transparent">
                  <option value="">Select range</option>
                  <option value="under1m">Under $1M</option>
                  <option value="1m-5m">$1M - $5M</option>
                  <option value="5m-20m">$5M - $20M</option>
                  <option value="20m-100m">$20M - $100M</option>
                  <option value="over100m">Over $100M</option>
                </select>
              </div>

              <div className="pt-4">
                <button
                  type="submit"
                  className="w-full bg-[#f97316] hover:bg-[#ea580c] text-white py-4 rounded-lg font-semibold text-lg transition"
                >
                  Submit for Verification
                </button>
              </div>

              <p className="text-center text-sm text-gray-500">
                By submitting, you agree to our{' '}
                <Link href="/about#privacy" className="text-[#f97316] hover:underline">
                  Privacy Policy
                </Link>
              </p>
            </form>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-20 bg-white">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-center text-[#1e3a5f] mb-12">Frequently Asked Questions</h2>
          
          <div className="space-y-6">
            <div className="border-b border-gray-200 pb-6">
              <h3 className="font-semibold text-[#1e3a5f] mb-2">Who can get verified?</h3>
              <p className="text-gray-600">
                Any company that ships freight can get verified. This includes manufacturers, distributors, 
                retailers, and 3PLs that tender loads to carriers.
              </p>
            </div>

            <div className="border-b border-gray-200 pb-6">
              <h3 className="font-semibold text-[#1e3a5f] mb-2">How long does verification take?</h3>
              <p className="text-gray-600">
                Most verifications are completed within 24-48 business hours. Complex cases may take longer.
              </p>
            </div>

            <div className="border-b border-gray-200 pb-6">
              <h3 className="font-semibold text-[#1e3a5f] mb-2">Is verification free?</h3>
              <p className="text-gray-600">
                Yes, basic verification is completely free. Premium features for enterprise shippers 
                will be available in the future.
              </p>
            </div>

            <div className="pb-6">
              <h3 className="font-semibold text-[#1e3a5f] mb-2">What if I&apos;m not approved?</h3>
              <p className="text-gray-600">
                If your verification is denied, we&apos;ll explain why and let you know what additional 
                documentation might help. You can reapply at any time.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
