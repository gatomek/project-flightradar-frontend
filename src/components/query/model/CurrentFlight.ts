import type {FlightPoint} from './FlightPoint.ts';

export interface CurrentFlight {
    icao: string;
    route?: FlightPoint[];
}
