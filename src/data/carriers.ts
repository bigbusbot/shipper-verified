export interface AccountManager {
  name: string;
  title: string;
  email: string;
  rating: number;
}

export interface Review {
  id: string;
  shipper: string;
  company: string;
  rating: number;
  date: string;
  title: string;
  content: string;
  verified: boolean;
  lanes: string[];
}

export interface Carrier {
  id: string;
  name: string;
  type: 'carrier' | 'broker';
  rating: number;
  reviewCount: number;
  location: string;
  equipment: string[];
  lanes: string[];
  description: string;
  established: number;
  fleetSize?: string;
  mcNumber: string;
  accountManagers: AccountManager[];
  reviews: Review[];
}

export const carriers: Carrier[] = [
  {
    id: 'swift-transport',
    name: 'Swift Transport LLC',
    type: 'carrier',
    rating: 4.6,
    reviewCount: 234,
    location: 'Phoenix, AZ',
    equipment: ['Dry Van', 'Reefer', 'Flatbed'],
    lanes: ['CA → TX', 'AZ → IL', 'TX → FL'],
    description: 'One of the largest truckload carriers in North America with nationwide coverage.',
    established: 1966,
    fleetSize: '18,000+ trucks',
    mcNumber: 'MC-123456',
    accountManagers: [
      { name: 'Mike Johnson', title: 'Senior Account Manager', email: 'mike.j@swift.com', rating: 4.8 },
      { name: 'Sarah Chen', title: 'Account Executive', email: 'sarah.c@swift.com', rating: 4.5 },
    ],
    reviews: [
      {
        id: '1',
        shipper: 'John D.',
        company: 'ABC Manufacturing',
        rating: 5,
        date: '2024-03-10',
        title: 'Consistently reliable service',
        content: 'Been working with Swift for 3 years now. They handle our CA to TX lane with near-perfect on-time delivery. Mike Johnson is incredibly responsive.',
        verified: true,
        lanes: ['CA → TX'],
      },
      {
        id: '2',
        shipper: 'Maria S.',
        company: 'FoodCo Distribution',
        rating: 4,
        date: '2024-02-28',
        title: 'Good reefer capacity',
        content: 'Great for temperature-controlled shipments. Occasionally have capacity issues during peak season but communication is always solid.',
        verified: true,
        lanes: ['AZ → IL'],
      },
    ],
  },
  {
    id: 'heartland-logistics',
    name: 'Heartland Logistics',
    type: 'broker',
    rating: 4.3,
    reviewCount: 156,
    location: 'Kansas City, MO',
    equipment: ['Dry Van', 'Reefer', 'Power Only'],
    lanes: ['MO → CA', 'KS → WA', 'NE → GA'],
    description: 'Midwest-based brokerage specializing in agricultural and food products.',
    established: 2008,
    mcNumber: 'MC-654321',
    accountManagers: [
      { name: 'Tom Bradley', title: 'VP of Operations', email: 'tom@heartlandlog.com', rating: 4.7 },
      { name: 'Lisa Park', title: 'Account Manager', email: 'lisa@heartlandlog.com', rating: 4.2 },
    ],
    reviews: [
      {
        id: '3',
        shipper: 'Robert K.',
        company: 'Midwest Grain Co',
        rating: 5,
        date: '2024-03-05',
        title: 'Best broker for ag products',
        content: 'Tom and his team understand agricultural shipping like nobody else. They find capacity even during harvest season.',
        verified: true,
        lanes: ['KS → WA'],
      },
      {
        id: '4',
        shipper: 'Jennifer L.',
        company: 'Fresh Produce Inc',
        rating: 4,
        date: '2024-02-15',
        title: 'Reliable but pricing could be better',
        content: 'Good service and communication. Rates are a bit higher than some competitors but you get what you pay for in reliability.',
        verified: true,
        lanes: ['MO → CA'],
      },
    ],
  },
  {
    id: 'coastal-freight',
    name: 'Coastal Freight Services',
    type: 'carrier',
    rating: 4.8,
    reviewCount: 89,
    location: 'Jacksonville, FL',
    equipment: ['Dry Van', 'Flatbed', 'Step Deck'],
    lanes: ['FL → NY', 'GA → NJ', 'SC → MA'],
    description: 'East coast specialist with expertise in port drayage and intermodal connections.',
    established: 2012,
    fleetSize: '450 trucks',
    mcNumber: 'MC-789012',
    accountManagers: [
      { name: 'David Martinez', title: 'Director of Sales', email: 'david@coastalfreight.com', rating: 4.9 },
    ],
    reviews: [
      {
        id: '5',
        shipper: 'Amanda W.',
        company: 'East Coast Imports',
        rating: 5,
        date: '2024-03-12',
        title: 'Port expertise is unmatched',
        content: 'Nobody handles port pickups in Jacksonville better. David knows every terminal and never misses a pickup appointment.',
        verified: true,
        lanes: ['FL → NY'],
      },
    ],
  },
  {
    id: 'pacific-rim-transport',
    name: 'Pacific Rim Transport',
    type: 'carrier',
    rating: 4.4,
    reviewCount: 178,
    location: 'Los Angeles, CA',
    equipment: ['Container', 'Reefer', 'Dry Van'],
    lanes: ['CA → WA', 'CA → NV', 'CA → AZ'],
    description: 'West coast intermodal and drayage specialist serving major Pacific ports.',
    established: 1998,
    fleetSize: '1,200 trucks',
    mcNumber: 'MC-345678',
    accountManagers: [
      { name: 'Kevin Nguyen', title: 'Account Manager', email: 'kevin@pacificrim.com', rating: 4.6 },
      { name: 'Rachel Green', title: 'Customer Success', email: 'rachel@pacificrim.com', rating: 4.3 },
    ],
    reviews: [
      {
        id: '6',
        shipper: 'Steve H.',
        company: 'Import Solutions LLC',
        rating: 4,
        date: '2024-03-01',
        title: 'Great port coverage',
        content: 'They handle all our LA/Long Beach drayage. Good capacity even when ports are congested.',
        verified: true,
        lanes: ['CA → NV'],
      },
    ],
  },
  {
    id: 'midwest-express',
    name: 'Midwest Express Trucking',
    type: 'carrier',
    rating: 4.7,
    reviewCount: 203,
    location: 'Chicago, IL',
    equipment: ['Dry Van', 'Reefer'],
    lanes: ['IL → TX', 'OH → CA', 'MI → FL'],
    description: 'Family-owned carrier with strong Midwest presence and coast-to-coast capabilities.',
    established: 1985,
    fleetSize: '800 trucks',
    mcNumber: 'MC-567890',
    accountManagers: [
      { name: 'Brian O\'Connor', title: 'Owner/Operator Relations', email: 'brian@midwestexp.com', rating: 4.9 },
      { name: 'Michelle Torres', title: 'Account Manager', email: 'michelle@midwestexp.com', rating: 4.6 },
    ],
    reviews: [
      {
        id: '7',
        shipper: 'Paul M.',
        company: 'Automotive Parts Inc',
        rating: 5,
        date: '2024-03-08',
        title: 'Never lets us down',
        content: 'Been with Midwest Express for 10 years. They understand JIT delivery and have never caused a line shutdown.',
        verified: true,
        lanes: ['MI → FL'],
      },
      {
        id: '8',
        shipper: 'Karen B.',
        company: 'Consumer Goods Co',
        rating: 4,
        date: '2024-02-20',
        title: 'Solid carrier, good people',
        content: 'Michelle is fantastic to work with. Some minor issues with tracking visibility but always on time.',
        verified: true,
        lanes: ['IL → TX'],
      },
    ],
  },
  {
    id: 'alliance-brokerage',
    name: 'Alliance Freight Brokerage',
    type: 'broker',
    rating: 3.9,
    reviewCount: 67,
    location: 'Atlanta, GA',
    equipment: ['Dry Van', 'Flatbed', 'Reefer', 'Specialized'],
    lanes: ['GA → CA', 'TN → WA', 'NC → TX'],
    description: 'Full-service brokerage with specialized equipment capabilities.',
    established: 2015,
    mcNumber: 'MC-901234',
    accountManagers: [
      { name: 'Chris Anderson', title: 'Managing Partner', email: 'chris@alliancefreight.com', rating: 4.0 },
    ],
    reviews: [
      {
        id: '9',
        shipper: 'Daniel R.',
        company: 'Heavy Equipment LLC',
        rating: 4,
        date: '2024-02-25',
        title: 'Good for specialized loads',
        content: 'They found a carrier for our oversized equipment when others couldn\'t. Pricing was fair.',
        verified: true,
        lanes: ['GA → CA'],
      },
      {
        id: '10',
        shipper: 'Nancy T.',
        company: 'Retail Distribution',
        rating: 3,
        date: '2024-01-30',
        title: 'Mixed experience',
        content: 'Hit or miss with carrier quality. Communication could be better on load status updates.',
        verified: true,
        lanes: ['TN → WA'],
      },
    ],
  },
];

export function getCarrierById(id: string): Carrier | undefined {
  return carriers.find(c => c.id === id);
}

export function searchCarriers(query: string): Carrier[] {
  const lowerQuery = query.toLowerCase();
  return carriers.filter(c => 
    c.name.toLowerCase().includes(lowerQuery) ||
    c.location.toLowerCase().includes(lowerQuery) ||
    c.lanes.some(l => l.toLowerCase().includes(lowerQuery)) ||
    c.equipment.some(e => e.toLowerCase().includes(lowerQuery))
  );
}
