import {useQuery, useQueryClient} from '@tanstack/react-query';
import type {AircraftData} from '../components/query/model/AircraftData';
import {useKeycloak} from '@react-keycloak/web';
import {useAppSelector} from './hooks';
import type {Category} from '../app/filter-slice';

const BASE_URL = 'https://113-30-190-16.cloud-xip.com:12000/api/logs';

function buildLiveUrl(category: Category): string {
    const url = new URL(BASE_URL);
    if (category !== 'ALL') {
        url.searchParams.set('category', category);
    }
    return url.toString();
}

export function useLiveAirplanesApi() {
    const {keycloak} = useKeycloak();
    const category: Category = useAppSelector((state) => state.filter.category);
    const queryClient = useQueryClient();
    const targetUrl = buildLiveUrl(category);

    const {data, isLoading, isFetching, isError, refetch} = useQuery({
        queryKey: ['live', category],
        queryFn: async (): Promise<AircraftData> => {
            const res = await fetch(targetUrl, {
                method: 'GET',
                headers: keycloak.token ? {Authorization: `Bearer ${keycloak.token}`} : {}
            });
            if (!res.ok) {
                throw new Error(`Failed to fetch flight data: ${res.status} ${res.statusText}`);
            }
            void queryClient.invalidateQueries({queryKey: ['current']});
            const json = await res.json();
            return json as AircraftData;
        },
        refetchInterval: 15_000,
        retry: 1,
        refetchOnReconnect: true,
        refetchOnWindowFocus: true,
        refetchOnMount: true
    });

    return {
        data,
        isLoading,
        isFetching,
        isError,
        refetch
    };
}
