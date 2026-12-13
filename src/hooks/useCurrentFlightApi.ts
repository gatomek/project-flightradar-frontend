import {useQuery} from '@tanstack/react-query';
import {useKeycloak} from '@react-keycloak/web';
import {useAppSelector} from './hooks.ts';
import type {CurrentFlight} from '../components/query/model/CurrentFlight.ts';

export function useCurrentFlightApi() {
    const {keycloak} = useKeycloak();
    const icao: string = useAppSelector((state) => state.aircraft.icao);
    const url = 'https://analyzer.gatomek.dev:12100/api/current-flight';
    const {data, isLoading, isFetching, isError, refetch} = useQuery({
        queryKey: ['currentFlightApi'],
        queryFn: async (): Promise<CurrentFlight> => {
            const res = await fetch(url + '/' + icao.toLowerCase(), {
                method: 'GET',
                headers: keycloak.token
                    ? {
                          Authorization: `Bearer ${keycloak.token}`
                      }
                    : {}
            });
            if (!res.ok) {
                throw new Error(`Failed to fetch current flight data: ${res.status} ${res.statusText}`);
            }
            const json = await res.json();
            return json as CurrentFlight;
        },
        refetchInterval: 15_000,
        retry: 1,
        refetchOnReconnect: true,
        refetchOnWindowFocus: true,
        refetchOnMount: true,
        enabled: icao.length > 0
    });

    return {
        data,
        isLoading,
        isFetching,
        isError,
        refetch
    };
}
