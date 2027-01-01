import type {Aircraft} from './Aircraft.ts';

export interface AircraftData {
    ac?: Aircraft[];
    total: number;
    now: number;
}
