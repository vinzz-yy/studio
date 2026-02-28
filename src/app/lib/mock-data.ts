export interface Space {
  id: string;
  name: string;
  type: 'Office' | 'Retail' | 'Industrial' | 'Warehouse';
  sqft: number;
  rent: number;
  status: 'Available' | 'Occupied' | 'Maintenance';
  location: string;
  amenities: string[];
  features: string[];
}

export interface Tenant {
  id: string;
  name: string;
  email: string;
  phone: string;
  spaceId: string;
  leaseStart: string;
  leaseEnd: string;
  rentAmount: number;
}

export const MOCK_SPACES: Space[] = [
  {
    id: 'sp-1',
    name: 'TechHub North - Suite 402',
    type: 'Office',
    sqft: 2500,
    rent: 4500,
    status: 'Occupied',
    location: 'Downtown Tech District',
    amenities: ['High-speed Fiber', 'Kitchenette', '24/7 Access'],
    features: ['Floor-to-ceiling windows', 'Exposed brick', 'Smart HVAC']
  },
  {
    id: 'sp-2',
    name: 'Liberty Plaza - Unit 12',
    type: 'Retail',
    sqft: 1200,
    rent: 3200,
    status: 'Available',
    location: 'Shopping Corridor',
    amenities: ['CCTV', 'Display Windows', 'Signage Space'],
    features: ['High foot traffic', 'Ground floor access', 'Renovated in 2023']
  },
  {
    id: 'sp-3',
    name: 'Industrial Park East - Bay 5',
    type: 'Industrial',
    sqft: 10000,
    rent: 8500,
    status: 'Occupied',
    location: 'Logistics Hub',
    amenities: ['Loading Dock', '3-Phase Power', 'On-site Security'],
    features: ['30ft ceilings', 'Concrete flooring', 'Close to HWY 101']
  },
  {
    id: 'sp-4',
    name: 'Creative Loft - Suite 201',
    type: 'Office',
    sqft: 1800,
    rent: 3800,
    status: 'Available',
    location: 'Arts District',
    amenities: ['Natural Light', 'Bike Storage', 'Shared Lounge'],
    features: ['Open floor plan', 'Original hardwood floors', 'High ceilings']
  }
];

export const MOCK_TENANTS: Tenant[] = [
  {
    id: 'tn-1',
    name: 'Quantum Solutions Inc.',
    email: 'ops@quantum.io',
    phone: '(555) 123-4567',
    spaceId: 'sp-1',
    leaseStart: '2023-01-01',
    leaseEnd: '2025-12-31',
    rentAmount: 4500
  },
  {
    id: 'tn-2',
    name: 'Global Logistics Group',
    email: 'leasing@glg.com',
    phone: '(555) 987-6543',
    spaceId: 'sp-3',
    leaseStart: '2022-06-01',
    leaseEnd: '2024-05-31',
    rentAmount: 8500
  }
];