import {createSlice} from '@reduxjs/toolkit';

export type RoutePathMode = 'line' | 'pointLine';

interface RoutePathModeState {
    mode: RoutePathMode;
}

const initialState: RoutePathModeState = {
    mode: 'pointLine'
};

const routePathModeSlice = createSlice({
    name: 'route-path-mode',
    initialState,
    reducers: {
        setRoutePathMode(state, action) {
            state.mode = action.payload;
        }
    }
});

export const {setRoutePathMode} = routePathModeSlice.actions;
export default routePathModeSlice.reducer;
