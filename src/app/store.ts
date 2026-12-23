import {configureStore} from '@reduxjs/toolkit';

import aircraftReducer from './aircraft-slice';
import radarReducer from './radar-slice';
import routePathModeReducer from './route-path-mode-slice';

export const store = configureStore({
    reducer: {
        aircraft: aircraftReducer,
        radar: radarReducer,
        routePathMode: routePathModeReducer
    }
});

export type AppDispatch = typeof store.dispatch;
export type RootState = ReturnType<typeof store.getState>;
