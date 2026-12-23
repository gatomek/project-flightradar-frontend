import styles from './RouteConfigPanel.module.css';
import {FormControl, FormControlLabel, FormLabel, Radio, RadioGroup} from '@mui/material';
import {type RoutePathMode, setRoutePathMode} from '../../app/route-path-mode-slice.ts';
import {useAppDispatch, useAppSelector} from '../../hooks/hooks.ts';

export function RoutePathConfigPanel() {
    const dispatch = useAppDispatch();
    const routePathMode: RoutePathMode = useAppSelector((state) => state.routePathMode.mode);
    return (
        <div className={styles.root}>
            <h2>Route Config</h2>

            <FormControl component={'fieldset'}>
                <FormLabel component={'legend'}>Style</FormLabel>
                <RadioGroup defaultValue={routePathMode}>
                    <FormControlLabel
                        value="line"
                        control={<Radio />}
                        label="Line"
                        onChange={() => dispatch(setRoutePathMode('line'))}
                    />
                    <FormControlLabel
                        value="pointLine"
                        control={<Radio />}
                        label="Point Line"
                        onChange={() => dispatch(setRoutePathMode('pointLine'))}
                    />
                </RadioGroup>
            </FormControl>
        </div>
    );
}
