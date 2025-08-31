import { configureStore, combineReducers } from "@reduxjs/toolkit";
import { persistStore, persistReducer } from "redux-persist";
import storage from "redux-persist/lib/storage"; // uses localStorage
import profileReducer from "../store/slice/user.slice";

// Combine reducers
const rootReducer = combineReducers({
  profile: profileReducer,
});

// Persist config
const persistConfig = {
  key: "root",
  storage,
  version: 1,
  whitelist: ["profile"], // only persist profile slice
};

// Persist reducer
const persistedReducer = persistReducer(persistConfig, rootReducer);

// Store
export const store = configureStore({
  reducer: persistedReducer,
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      serializableCheck: false, // required for redux-persist
    }),
});

export const persistor = persistStore(store);

// Types
export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
