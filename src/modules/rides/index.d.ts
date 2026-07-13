import { AuthUser } from "../auth/store/store";

export interface CurrentRide {
    customer: string & AuthUser | null;
    start_time: string | null;
    end_time?: Date | null;
    pickup_address: any | null;
    dropoff_address: any | null;
    route_line?: RouteLine | null;
    driver_route_line?: RouteLine | null;
    status?: string | null;
    payments_methods?: any | null;
    request_type?: string | null;
    amount?: number | null;
    request_seats?: number | null;
    vehicle?: Vehicle | null;
    notes?: string;
}


export interface RideList {
    driver: AuthUser;
    start_time: string;
    pickup_address: Place | null;
    dropoff_address: Place | null;
    status: string;
    request_type: string;
    request_seats: number;
}
  
export interface Place {
    address: string;
    position: Position;
}
  
interface Position {
    lng: number;
    lat: number;
}
  
interface RouteStep {
    distance: {
      text: string;
      value: number;
    };
    duration: {
      text: string;
      value: number;
    };
    end_location: {
      lat: number;
      lng: number;
    };
    html_instructions: string;
    polyline: {
      points: string;
    };
    start_location: {
      lat: number;
      lng: number;
    };
    travel_mode: string;
    maneuver?: string; 
}
  