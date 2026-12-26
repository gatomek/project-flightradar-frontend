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
import {makeRoutePath, makeRoutePathPoints} from './routePathTools.ts';
import {flightPointIcon} from './icon/flightPointIconUtils.ts';
import type {RoutePathMode} from '../../app/route-path-mode-slice.ts';
import type {AircraftData} from '../query/model/AircraftData.ts';
import type {CurrentFlight} from '../query/model/CurrentFlight.ts';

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

const iconSize = L.point(33, 33, true);

const createClusterCustomIcon = (cluster: L.MarkerCluster) => {
    const count = cluster.getChildCount();
    return L.divIcon({
        html: `<span>${count}</span>`,
        className: `cluster-icon ${getClassNameByMarkerCount(count)}`,
        iconSize: iconSize
    });
};

const featureToFlightPointMarker = (f: Feature<Point>) => (
    <Marker
        key={f.properties?.desc}
        title={new Date(f.properties?.desc).toLocaleString()}
        position={[f.geometry.coordinates[1], f.geometry.coordinates[0]]}
        icon={flightPointIcon}
        zIndexOffset={-100}
        bubblingMouseEvents={false}
        eventHandlers={{
            click: () => {
                /* empty */
            }
        }}
    />
);

const routePathToPolyline = (f: Feature<LineString, GeoJsonProperties>) => {
    return <Polyline pathOptions={routeOptions} positions={f.geometry.coordinates.map((p) => [p[1], p[0]])} />;
};

function normalizeCurrentFlight(
    currentFlight: CurrentFlight,
    data: AircraftData
): CurrentFlight | undefined {
    const icao = currentFlight.icao;
    const tst = new Date(data.now);
    const filtered = currentFlight.route?.filter((p) => new Date(p.ts).getTime() <= tst.getTime());
    return {
        icao: icao,
        route: filtered
    };
}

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

    const normalizedCurrentFlight = useMemo(
        () => currentFlight && data && normalizeCurrentFlight(currentFlight, data),
        [currentFlight, data]
    );

    const routePointCollection: undefined | Feature<Point>[] = useMemo(
        () => normalizedCurrentFlight && makeRoutePathPoints(normalizedCurrentFlight),
        [normalizedCurrentFlight]
    );

    const routePath: undefined | Feature<LineString, GeoJsonProperties> = useMemo(
        () => normalizedCurrentFlight && makeRoutePath(normalizedCurrentFlight),
        [normalizedCurrentFlight]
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

    const featureToMarker = useCallback(
        (f: Feature<Point>) => {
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
        },
        [onMarkerClickHandler]
    );

    const {markerAircrafts, clusteredAircrafts} = useMemo(() => {
        const markers: Feature<Point>[] = [];
        const clustered: Feature<Point>[] = [];

        for (const f of aircraftCollection) {
            if (f.properties?.type === 'TWR' || f.properties?.icao === icao) {
                markers.push(f);
            } else {
                clustered.push(f);
            }
        }

        return {markerAircrafts: markers, clusteredAircrafts: clustered};
    }, [aircraftCollection, icao]);

    const icaoFound = useMemo(
        () => aircraftCollection.find((l) => l.properties?.icao === icao),
        [aircraftCollection, icao]
    );

    return (
        <MapContainer
            className={styles.root}
            center={DEFAULT_POSITION}
            zoom={10}
            scrollWheelZoom={true}
            doubleClickZoom={false}
            preferCanvas={true}
        >
            <TileLayerSetter url={tileLayer.url} attribution={tileLayer.attribution} />
            <MapClickHandler onMapClick={onMapClickHandler} />
            {clusteredAircrafts.length > 0 && (
                <MarkerClusterGroup
                    chunkedLoading={true}
                    maxClusterRadius={100}
                    disableClusteringAtZoom={8}
                    animateAddingMarkers={false}
                    animate={true}
                    removeOutsideVisibleBounds={true}
                    showCoverageOnHover={false}
                    chunkDelay={1000}
                    chunkInterval={1000}
                    iconCreateFunction={createClusterCustomIcon}
                    spiderfyOnMaxZoom={false}
                >
                    {clusteredAircrafts.map((f) => featureToMarker(f))}
                </MarkerClusterGroup>
            )}
            {markerAircrafts.map((f) => featureToMarker(f))}
            {icao.length > 0 &&
                icaoFound &&
                routePathMode === 'pointLine' &&
                routePointCollection &&
                routePointCollection.map((f) => featureToFlightPointMarker(f))}
            {icao.length > 0 &&
                icaoFound &&
                routePath &&
                routePathToPolyline(routePath)}
        </MapContainer>
    );
}
