import type {Airplane} from './model/Airplane.ts';
import type {AircraftData} from '../query/model/AircraftData.ts';
import type {Aircraft} from '../query/model/Aircraft.ts';

export function makeFlightData(data: undefined | AircraftData, icao: string): Airplane[] {
    if (!data || !data.ac) {
        return [];
    }

    return data.ac
        .toSorted((a: Aircraft, b: Aircraft) => a.hex.localeCompare(b.hex))
        .map((ac: Aircraft) => {
            const hex = ac.hex;
            const selected: boolean = hex === icao;
            return {
                hex,
                type: ac.t,
                desc: ac.desc,
                registration: ac.r,
                flight: ac.flight,
                latitude: ac.lat,
                longitude: ac.lon,
                altitude: ac.alt_baro,
                selected
            } satisfies Airplane;
        });
}
