import type {Feature, GeoJsonProperties, LineString, Point} from 'geojson';
import type {FlightPoint} from '../query/model/FlightPoint.ts';

export function makeRoutePointCollection(hex?: string, data?: FlightPoint[]): Feature<Point>[] {
    if (!data) {
        return [];
    }

    return data.map((point: FlightPoint): Feature<Point, GeoJsonProperties> => {
        const {lng, lat, ts} = point;
        return {
            type: 'Feature',
            geometry: {
                type: 'Point',
                coordinates: [lng, lat]
            },
            properties: {
                desc: ts,
                icao: hex
            }
        };
    });
}

export function makeRouteLineCollection(hex?: string, data?: FlightPoint[]): Feature<LineString, GeoJsonProperties> {
    const points: undefined | [number, number][] = data?.map((point: FlightPoint) => {
        const {lng, lat} = point;
        return [lng, lat];
    });

    return {
        type: 'Feature',
        geometry: {
            type: 'LineString',
            coordinates: points ?? []
        },
        properties: {
            icao: hex ?? undefined
        }
    };
}
