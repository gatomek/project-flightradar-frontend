import type {Feature, GeoJsonProperties, LineString, Point} from 'geojson';
import type {FlightPoint} from '../query/model/FlightPoint.ts';
import type {CurrentFlight} from '../query/model/CurrentFlight.ts';

export function makeRoutePathPoints(currentFlight: CurrentFlight): Feature<Point>[] {
    const icao = currentFlight.icao;
    const data = currentFlight?.route;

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
                icao: icao
            }
        };
    });
}

export function makeRoutePath(currentFlight: CurrentFlight): Feature<LineString, GeoJsonProperties> {
    const icao = currentFlight.icao;
    const data = currentFlight?.route;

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
            icao: icao
        }
    };
}
