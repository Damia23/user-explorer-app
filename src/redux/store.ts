import AsyncStorage from '@react-native-async-storage/async-storage';
import { combineReducers, configureStore } from '@reduxjs/toolkit';
import { setupListeners } from '@reduxjs/toolkit/query';
import { persistReducer, persistStore } from 'redux-persist';
import { usersApi } from '../api/userApi';
import userReducer from './userSlice';

// Persist config for userSlice
const userPersistConfig = {
  key: 'userState',
  storage: AsyncStorage,
  whitelist: ['favourites', 'sortOrder'], //only these keys will be persisted
};

const rootReducer = combineReducers({
  [usersApi.reducerPath]: usersApi.reducer,
  userState: persistReducer(userPersistConfig, userReducer),
});

export const store = configureStore({
  reducer: rootReducer,
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({ serializableCheck: false }).concat(usersApi.middleware),
});

export const persistor = persistStore(store);

setupListeners(store.dispatch);

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
