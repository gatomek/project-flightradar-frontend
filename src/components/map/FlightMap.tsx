import {stadiaMapsTileLayer} from './tileLayers.ts';
import {useCallback, useMemo, useState} from 'react';
import {useLiveAirplanesApi} from '../../hooks/useLiveAirplanesApi.ts';
import MarkerClusterGroup from 'react-leaflet-cluster';
import type {Feature, GeoJsonProperties, LineString, Point} from 'geojson';
import L, {type LatLngTuple, type LeafletMouseEvent, type PathOptions} from 'leaflet';
import {MapContainer, Marker, Polyline, TileLayer, Tooltip, useMapEvent} from 'react-leaflet';
import {makeAircraftCollection} from './makeAircraftCollection.ts';
import {useAppDispatch, useAppSelector} from '../../hooks/hooks.ts';
import {resetIcao, setIcao} from '../../app/aircraft-slice.ts';
import 'leaflet/dist/leaflet.css';
import 'react-leaflet-cluster/dist/assets/MarkerCluster.css';
import 'react-leaflet-cluster/dist/assets/MarkerCluster.Default.css';
import 'leaflet-rotate';
import 'leaflet.markercluster';
import {type CustomTileLayer, type MapClickHandlerProps} from './FlightMap.types.ts';
import {degreeToRadians, getClassNameByMarkerCount, paramsToIcon} from './FlightMapTools.ts';
import styles from './FlightMap.module.css';
import {useCurrentFlightApi} from '../../hooks/useCurrentFlightApi.ts';
import {makeRouteLineCollection, makeRoutePointCollection} from './makeRoutePointCollection.ts';
import {flightPointIcon} from './icon/flightPointIconUtils.ts';
import type {RoutePathMode} from '../../app/route-path-mode-slice.ts';

const routeOptions: PathOptions = {
    color: 'blue',
    weight: 1,
    opacity: 1
};

const DEFAULT_POSITION: LatLngTuple = [52.162, 20.96];

function TileLayerSetter(props: Readonly<CustomTileLayer>) {
    return <TileLayer url={props.url} attribution={props.attribution} detectRetina={false} />;
}

const MapClickHandler = (props: Readonly<MapClickHandlerProps>) => {
    useMapEvent('click', props.onMapClick); // Attach a click event to the map
    return null;
};

const createClusterCustomIcon = (cluster: L.MarkerCluster) => {
    const count = cluster.getChildCount();
    return L.divIcon({
        html: `<span>${count}</span>`,
        className: `cluster-icon ${getClassNameByMarkerCount(count)}`,
        iconSize: L.point(33, 33, true)
    });
};

const featureToFlightPointMarker = (f: Feature<Point>) => (
    <Marker
        title={new Date(f.properties?.desc).toLocaleString()}
        position={[f.geometry.coordinates[1], f.geometry.coordinates[0]]}
        icon={flightPointIcon}
        zIndexOffset={-100}
    />
);

const featureToFlightLineRoute = (f: Feature<LineString, GeoJsonProperties>) => {
    return <Polyline pathOptions={routeOptions} positions={f.geometry.coordinates.map((p) => [p[1], p[0]])} />;
};

export function FlightMap() {
    const [tileLayer] = useState<CustomTileLayer>(stadiaMapsTileLayer);
    const {data, isError} = useLiveAirplanesApi();
    const icao: string = useAppSelector((state) => state.aircraft.icao);
    const routePathMode: RoutePathMode = useAppSelector((state) => state.routePathMode.mode);
    const {data: currentFlight} = useCurrentFlightApi();
    const dispatch = useAppDispatch();
    const aircraftCollection: Feature<Point>[] = useMemo(
        () => (isError ? [] : makeAircraftCollection(data, icao)),
        [data, icao, isError]
    );

    const routePointCollection: Feature<Point>[] = useMemo(
        () => makeRoutePointCollection(currentFlight?.icao, currentFlight?.route),
        [currentFlight]
    );

    const routeLineCollection: Feature<LineString, GeoJsonProperties> = useMemo(
        () => makeRouteLineCollection(currentFlight?.icao, currentFlight?.route),
        [currentFlight]
    );

    const onMapClickHandler = useCallback(() => {
        dispatch(resetIcao());
    }, [dispatch]);

    const onMarkerClickHandler = useCallback(
        (_evt: LeafletMouseEvent, feature: Feature): void => {
            dispatch(setIcao(feature.properties?.icao ?? ''));
        },
        [dispatch]
    );

    const featureToMarker = (f: Feature<Point>) => {
        const heading = f.properties?.heading ?? 0;
        return (
            <Marker
                bubblingMouseEvents={false}
                interactive={true}
                key={f.properties?.icao + ':' + heading}
                title={f.properties?.icao}
                position={[f.geometry.coordinates[1], f.geometry.coordinates[0]]}
                icon={paramsToIcon(f.properties?.colorMarker, f.properties?.marker, f.properties?.heading)}
                rotation={degreeToRadians(heading)}
                eventHandlers={{
                    click: (evt) => {
                        onMarkerClickHandler(evt, f);
                    }
                }}
            >
                <Tooltip direction={'top'} opacity={0.75} content={f.properties?.desc} />
            </Marker>
        );
    };

    const markerAircrafts: Feature<Point>[] = [];
    const otherAircrafts: Feature<Point>[] = [];
    for (const f of aircraftCollection) {
        const toMarkers = f.properties?.icao === icao || f.properties?.type === 'TWR';
        if (toMarkers) {
            markerAircrafts.push(f);
        } else {
            otherAircrafts.push(f);
        }
    }

    return (
        <MapContainer
            className={styles.root}
            center={DEFAULT_POSITION}
            zoom={10}
            scrollWheelZoom={true}
            doubleClickZoom={false}
        >
            <TileLayerSetter url={tileLayer.url} attribution={tileLayer.attribution} />
            <MapClickHandler onMapClick={onMapClickHandler} />
            <MarkerClusterGroup
                chunkedLoading={true}
                maxClusterRadius={100}
                disableClusteringAtZoom={8}
                animateAddingMarkers={false}
                animate={true}
                removeOutsideVisibleBounds={true}
                showCoverageOnHover={false}
                chunkDelay={300}
                chunkInterval={300}
                iconCreateFunction={createClusterCustomIcon}
                spiderfyOnMaxZoom={false}
            >
                {otherAircrafts.map((f) => featureToMarker(f))}
            </MarkerClusterGroup>
            {markerAircrafts.map((f) => featureToMarker(f))}
            {routePathMode === 'pointLine' && routePointCollection.map((f) => featureToFlightPointMarker(f))}
            {featureToFlightLineRoute(routeLineCollection)}
        </MapContainer>
    );
}
