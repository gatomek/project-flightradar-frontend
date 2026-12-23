import {createSlice} from '@reduxjs/toolkit';

export type Category = 'all' | 'military';

interface FilterState {
    category: Category;
}

const initialState: FilterState = {
    category: 'all'
};

const filterSlice = createSlice({
    name: 'filter',
    initialState,
    reducers: {
        setCategory(state, action) {
            state.category = action.payload;
        }
    }
});

export const {setCategory} = filterSlice.actions;
export default filterSlice.reducer;
