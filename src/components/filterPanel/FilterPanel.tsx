import styles from './FilterPanel.module.css';
import {useAppDispatch, useAppSelector} from '../../hooks/hooks.ts';
import {type Category, setCategory} from '../../app/filter-slice.ts';
import {FormControl, FormControlLabel, Radio, RadioGroup} from '@mui/material';
import {useQueryClient} from '@tanstack/react-query';

export function FilterPanel() {
    const dispatch = useAppDispatch();
    const category: Category = useAppSelector((state) => state.filter.category);
    const queryClient = useQueryClient();

    const onChange = (category: Category) => {
        dispatch(setCategory(category));
        void queryClient.invalidateQueries({queryKey: ['live', category]});
    };

    return (
        <div className={styles.root}>
            <h2>Category</h2>
            <FormControl component={'fieldset'}>
                <RadioGroup defaultValue={category}>
                    <FormControlLabel value="ALL" control={<Radio />} label="All" onChange={() => onChange('ALL')} />
                    <FormControlLabel
                        value="MILITARY"
                        control={<Radio />}
                        label="Military"
                        onChange={() => onChange('MILITARY')}
                    />
                    <FormControlLabel
                        value="INTERESTING"
                        control={<Radio />}
                        label="Interesting"
                        onChange={() => onChange('INTERESTING')}
                    />
                </RadioGroup>
            </FormControl>
        </div>
    );
}
