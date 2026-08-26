export interface Route {
  id: number;
  origin: string;
  destination: string;
  origin_code: string;
  destination_code: string;
  distance_km?: number | null;
  duration_minutes?: number | null;
  is_active?: boolean;
}

export interface Trip {
  id: number;
  route_id: number;
  flight_number: string;
  aircraft_name?: string | null;
  departure_time: string;
  arrival_time: string;
  total_seats: number;
  available_seats: number;
  base_price: number;
  status: string;
}

export interface Seat {
  id: number;
  trip_id: number;
  seat_number: string;
  seat_class: string;
  price: number;
  is_available: boolean;
}

export interface Passenger {
  id: number;
  user_id?: number | null;
  full_name: string;
  email: string;
  phone?: string | null;
  passport_no?: string | null;
  nationality?: string | null;
}

export interface Booking {
  id: number;
  pnr_code: string;
  trip_id: number;
  passenger_id: number;
  seat_id: number;
  total_price: number;
  status: string;
  created_at: string;
}

export interface Branding {
  airline_name: string;
  logo_url?: string | null;
  support_email?: string | null;
  support_phone?: string | null;
}

export interface FlightSearchCriteria {
  from_city?: string | null;
  to_city?: string | null;
  departure_date?: string | null;
  airline?: string | null;
  min_price?: number | null;
  max_price?: number | null;
  page?: number;
  page_size?: number;
}
