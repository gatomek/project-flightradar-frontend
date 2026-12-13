import type {MRT_ColumnDef} from 'material-react-table';
import type {Airplane} from './model/Airplane.ts';

export const flightTableColumns: MRT_ColumnDef<Airplane>[] = [
    {
        accessorFn: (row) => row.hex,
        header: 'ICAO',
        size: 50
    },
    {
        accessorKey: 'flight',
        header: 'Flight',
        size: 50
    },
    {
        accessorKey: 'type',
        header: 'Type',
        size: 50
    }
];
