import Link from 'next/link';

export default function Footer() {
  return (
    <footer className="bg-[#152a45] text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="col-span-1 md:col-span-2">
            <div className="flex items-center space-x-2 mb-4">
              <svg className="w-8 h-8 text-[#f97316]" fill="currentColor" viewBox="0 0 24 24">
                <path d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              <span className="font-bold text-xl">Shipper Verified</span>
            </div>
            <p className="text-gray-400 max-w-md">
              The trusted voice of American shippers. Real reviews from verified shippers 
              helping you find reliable carriers and brokers.
            </p>
          </div>

          <div>
            <h3 className="font-semibold text-lg mb-4">Platform</h3>
            <ul className="space-y-2 text-gray-400">
              <li><Link href="/carriers" className="hover:text-[#f97316] transition">Find Carriers</Link></li>
              <li><Link href="/verify" className="hover:text-[#f97316] transition">Get Verified</Link></li>
              <li><Link href="/dashboard" className="hover:text-[#f97316] transition">Shipper Dashboard</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="font-semibold text-lg mb-4">Company</h3>
            <ul className="space-y-2 text-gray-400">
              <li><Link href="/about" className="hover:text-[#f97316] transition">About Us</Link></li>
              <li><Link href="/about#contact" className="hover:text-[#f97316] transition">Contact</Link></li>
              <li><Link href="/about#privacy" className="hover:text-[#f97316] transition">Privacy Policy</Link></li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-700 mt-8 pt-8 text-center text-gray-400">
          <p>&copy; {new Date().getFullYear()} Shipper Verified. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
