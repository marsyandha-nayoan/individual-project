import { configureStore } from '@reduxjs/toolkit';
import authReducer from './authSlice';
import flowerReducer from './flowerSlice';
import favoriteReducer from './favoriteSlice';
import aiReducer from './aiSlice';

export const store = configureStore({
  reducer: {
    auth: authReducer,
    flower: flowerReducer,
    favorite: favoriteReducer,
    ai: aiReducer
  }
});