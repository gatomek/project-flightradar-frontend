import Box from '@mui/material/Box';
import {FlightMap} from '../../components/map/FlightMap.tsx';
import {DetailsView} from '../../components/details/DetailsView/DetailsView.tsx';
import styles from './RadarView.module.css';
import {FlightTable} from '../../components/table/FlightTable.tsx';
import RouteSharpIcon from '@mui/icons-material/RouteSharp';
import TableRowsSharpIcon from '@mui/icons-material/TableRowsSharp';
import FilterAltSharpIcon from '@mui/icons-material/FilterAltSharp';
import SettingsSharpIcon from '@mui/icons-material/SettingsSharp';
import PersonSharpIcon from '@mui/icons-material/PersonSharp';
import InfoSharpIcon from '@mui/icons-material/InfoSharp';
import AdminPanelSettingsSharpIcon from '@mui/icons-material/AdminPanelSettingsSharp';
import MapSharpIcon from '@mui/icons-material/MapSharp';
import Stack from '@mui/material/Stack';
import Tooltip from '@mui/material/Tooltip';

export function RadarView() {
    return (
        <Box className={styles.main}>
            <Stack
                direction={'column'}
                spacing={1}
                className={styles.leftToolStrip}
                useFlexGap={true}
                alignItems={'center'}
            >
                <Tooltip title={'Filtracja'}>
                    <FilterAltSharpIcon color={'disabled'} />
                </Tooltip>
                <Tooltip title={'Konfiguracja toru lotu'}>
                    <RouteSharpIcon color={'disabled'} />
                </Tooltip>
                <Tooltip title={'Tabela lotów'}>
                    <TableRowsSharpIcon color={'disabled'} />
                </Tooltip>
                <Tooltip title={'Ustawienia użytkownika'}>
                    <SettingsSharpIcon color={'disabled'} />
                </Tooltip>
                <Tooltip title={'Panel administratorski'}>
                    <AdminPanelSettingsSharpIcon color={'disabled'} />
                </Tooltip>
                <Tooltip title={'Podkład mapowy'}>
                    <MapSharpIcon color={'disabled'} />
                </Tooltip>
                <Tooltip title={'Login'}>
                    <PersonSharpIcon color={'disabled'} />
                </Tooltip>
            </Stack>
            <Box className={styles.left}>
                <FlightTable />
            </Box>
            <Box className={styles.middle}>
                <FlightMap />
            </Box>
            <Box className={styles.right}>
                <Box className={styles.flightTable}></Box>
                <Box className={styles.detailsView}>
                    <DetailsView />
                </Box>
            </Box>
            <Stack direction={'column'} spacing={1} className={styles.rightToolStrip} alignItems={'center'}>
                <Tooltip title={'Szczegóły'}>
                    <InfoSharpIcon color={'disabled'} />
                </Tooltip>
            </Stack>
        </Box>
    );
}
