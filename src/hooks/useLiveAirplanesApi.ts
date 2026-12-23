import {useQuery} from '@tanstack/react-query';
import type {AircraftData} from '../components/query/model/AircraftData';
import {errata} from '../data/errata.ts';
import type {Aircraft} from '../components/query/model/Aircraft';
import {useKeycloak} from '@react-keycloak/web';
import {useAppSelector} from './hooks';
import type {Category} from '../app/filter-slice';

const normalizeAndApplyErrata = (data: AircraftData): AircraftData => {
    const corrected = data.ac.map((ac) => {
        const hex: string = ac.hex.toUpperCase();
        const correction: Partial<Aircraft> = errata[hex];
        return correction ? {...ac, hex, ...correction} : {...ac, hex};
    });

    return {total: data.total, ac: corrected};
};

const BASE_URL = 'https://113-30-190-16.cloud-xip.com:12000/logs';

function buildLiveUrl(category: Category): string {
    const url = new URL(BASE_URL);
    if (category !== 'all') {
        url.searchParams.set('category', category);
    }
    return url.toString();
}

export function useLiveAirplanesApi() {
    const {keycloak} = useKeycloak();
    const category: Category = useAppSelector((state) => state.filter.category);
    const targetUrl = buildLiveUrl(category);

    const {data, isLoading, isFetching, isError, refetch} = useQuery({
        queryKey: ['live', category],
        queryFn: async (): Promise<AircraftData> => {
            const res = await fetch(targetUrl, {
                method: 'GET',
                headers: keycloak.token
                    ? {Authorization: `Bearer ${keycloak.token}`}
                    : {}
            });
            if (!res.ok) {
                throw new Error(`Failed to fetch flight data: ${res.status} ${res.statusText}`);
            }
            const json = await res.json();
            return json as AircraftData;
        },
        refetchInterval: 15_000,
        retry: 1,
        refetchOnReconnect: true,
        refetchOnWindowFocus: true,
        refetchOnMount: true,
        select: (data: AircraftData): AircraftData => normalizeAndApplyErrata(data)
    });

    return {
        data,
        isLoading,
        isFetching,
        isError,
        refetch
    };
}
