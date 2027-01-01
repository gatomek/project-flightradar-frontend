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
import {useState} from 'react';
import {RoutePathConfigPanel} from '../../components/routeConfigPanel/RoutePathConfigPanel.tsx';
import IconButton from '@mui/material/IconButton';
import {FilterPanel} from '../../components/filterPanel/FilterPanel.tsx';
import ErrorBoundary from '../../components/AppErrorBoundary/ErrorBoundary.tsx';

type View = 'flight-table' | 'route-config' | 'filters';

export function RadarView() {
    const [view, setView] = useState<View>('flight-table');

    return (
        <ErrorBoundary>
            <Box className={styles.main}>
                <Stack
                    direction={'column'}
                    spacing={1}
                    className={styles.leftToolStrip}
                    useFlexGap={true}
                    alignItems={'center'}
                >
                    <Tooltip title={'Filtracja'} placement={'right'}>
                        <IconButton>
                            <FilterAltSharpIcon
                                onClick={() => setView('filters')}
                                color={view === 'filters' ? 'primary' : 'secondary'}
                            />
                        </IconButton>
                    </Tooltip>
                    <Tooltip title={'Konfiguracja toru lotu'} placement={'right'}>
                        <IconButton>
                            <RouteSharpIcon
                                onClick={() => setView('route-config')}
                                color={view === 'route-config' ? 'primary' : 'secondary'}
                            />
                        </IconButton>
                    </Tooltip>
                    <Tooltip title={'Tabela lotów'} placement={'right'}>
                        <IconButton>
                            <TableRowsSharpIcon
                                onClick={() => setView('flight-table')}
                                color={view === 'flight-table' ? 'primary' : 'secondary'}
                            />
                        </IconButton>
                    </Tooltip>
                    <Tooltip title={'Ustawienia użytkownika'} placement={'right'}>
                        <IconButton>
                            <SettingsSharpIcon color={'disabled'} />
                        </IconButton>
                    </Tooltip>
                    <Tooltip title={'Panel administratorski'} placement={'right'}>
                        <IconButton>
                            <AdminPanelSettingsSharpIcon color={'disabled'} />
                        </IconButton>
                    </Tooltip>
                    <Tooltip title={'Podkład mapowy'} placement={'right'}>
                        <IconButton>
                            <MapSharpIcon color={'disabled'} />
                        </IconButton>
                    </Tooltip>
                    <Tooltip title={'Login'} placement={'right'}>
                        <IconButton>
                            <PersonSharpIcon color={'disabled'} />
                        </IconButton>
                    </Tooltip>
                </Stack>
                <Box className={styles.left}>
                    {
                        {
                            'flight-table': (
                                <ErrorBoundary key={'FlightTable'}>
                                    <FlightTable />
                                </ErrorBoundary>
                            ),
                            'route-config': (
                                <ErrorBoundary key={'RoutePathConfigPanel'}>
                                    <RoutePathConfigPanel />
                                </ErrorBoundary>
                            ),
                            filters: (
                                <ErrorBoundary key={'FilterPanel'}>
                                    <FilterPanel />
                                </ErrorBoundary>
                            )
                        }[view]
                    }
                </Box>
                <Box className={styles.middle}>
                    <ErrorBoundary>
                        <FlightMap />
                    </ErrorBoundary>
                </Box>
                <Box className={styles.right}>
                    <Box className={styles.detailsView}>
                        <ErrorBoundary>
                            <DetailsView />
                        </ErrorBoundary>
                    </Box>
                </Box>
                <Stack direction={'column'} spacing={1} className={styles.rightToolStrip} alignItems={'center'}>
                    <Tooltip title={'Szczegóły'} placement={'right'}>
                        <IconButton>
                            <InfoSharpIcon color={'disabled'} />
                        </IconButton>
                    </Tooltip>
                </Stack>
            </Box>
        </ErrorBoundary>
    );
}
