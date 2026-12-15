import type {Feature, GeoJsonProperties, Point} from 'geojson';
import type {FlightPoint} from '../query/model/FlightPoint.ts';

export function makeRoutePointCollection(data?: FlightPoint[]): Feature<Point>[] {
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
                desc: {ts}
            }
        };
    });
}
