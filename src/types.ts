export interface User {
  id: string;
  name: string;
  phone: string;
  avatar?: string;
}

export interface Driver {
  id: string;
  name: string;
  avatar: string;
  rating: number;
  carModel: string;
  plateNumber: string;
}

export interface Ride {
  id: string;
  driver: Driver;
  cost: number;
  date: string;
  pickup: string;
  destination: string;
  status: 'searching' | 'accepted' | 'arrived' | 'ongoing' | 'completed';
}

export type VehicleType = 'economy' | 'luxury' | 'family';
