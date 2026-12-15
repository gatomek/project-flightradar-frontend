import Box from '@mui/material/Box';
import {FlightMap} from '../../components/map/FlightMap.tsx';
import {DetailsView} from '../../components/details/DetailsView/DetailsView.tsx';
import styles from './RadarView.module.css';
import {FlightTable} from '../../components/table/FlightTable.tsx';

export function RadarView() {
    return (
        <Box className={styles.main}>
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
        </Box>
    );
}
