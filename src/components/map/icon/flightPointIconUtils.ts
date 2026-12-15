import flightPointSvg from '../../../assets/flightPoint.svg';
import L from 'leaflet';

export const flightPointIcon = L.icon({
    iconUrl: flightPointSvg,
    iconSize: [30, 30],
    iconAnchor: [15, 15],
    tooltipAnchor: [0, -15]
});
