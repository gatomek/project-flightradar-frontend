import type {Feature, GeoJsonProperties, LineString, Point} from 'geojson';
import type {FlightPoint} from '../../query/model/FlightPoint.ts';
import type {CurrentFlight} from '../../query/model/CurrentFlight.ts';

export function makeRoutePathPoints(currentFlight: CurrentFlight): Feature<Point>[] {
    const route = currentFlight.route;
    if (!route) {
        return [];
    }

    return route.map((point: FlightPoint): Feature<Point, GeoJsonProperties> => {
        const {lng, lat, ts} = point;
        return {
            type: 'Feature',
            geometry: {
                type: 'Point',
                coordinates: [lng, lat]
            },
            properties: {
                desc: ts,
                icao: currentFlight.icao
            }
        };
    });
}

export function makeRoutePath(currentFlight: CurrentFlight): Feature<LineString, GeoJsonProperties> {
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
            icao: currentFlight.icao
        }
    };
}
