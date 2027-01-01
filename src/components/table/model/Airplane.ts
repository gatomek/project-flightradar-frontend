export interface Airplane {
    hex: string;
    flight?: string;
    type: string;
    registration?: string;
    desc?: string;
    latitude: number;
    longitude: number;
    altitude: number | string;
    heading?: number;
    selected: boolean;
}
