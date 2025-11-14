import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import api from '../api/axios';

// Async thunks
export const getFavorites = createAsyncThunk(
  'favorite/getAll',
  async (_, { rejectWithValue }) => {
    try {
      const response = await api.get('/favorites');
      return response.data.favorites;
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || 'Failed to fetch favorites');
    }
  }
);

export const addFavorite = createAsyncThunk(
  'favorite/add',
  async (flowerData, { rejectWithValue }) => {
    try {
      const response = await api.post('/favorites', flowerData);
      return response.data.favorite;
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || 'Failed to add favorite');
    }
  }
);

export const removeFavorite = createAsyncThunk(
  'favorite/remove',
  async ({ flowerId, userId }, { rejectWithValue }) => {
    try {
      await api.delete(`/favorites/${flowerId}`);
      return flowerId;
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || 'Failed to remove favorite');
    }
  }
);

export const checkFavorite = createAsyncThunk(
  'favorite/check',
  async (flowerId, { rejectWithValue }) => {
    try {
      const response = await api.get(`/favorites/check/${flowerId}`);
      return response.data;
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || 'Failed to check favorite');
    }
  }
);

const favoriteSlice = createSlice({
  name: 'favorite',
  initialState: {
    favorites: [],
    isFavorited: false,
    currentFavorite: null,
    loading: false,
    error: null
  },
  reducers: {
    clearError: (state) => {
      state.error = null;
    }
  },
  extraReducers: (builder) => {
    builder
      // Get Favorites
      .addCase(getFavorites.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(getFavorites.fulfilled, (state, action) => {
        state.loading = false;
        state.favorites = action.payload;
      })
      .addCase(getFavorites.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      // Add Favorite
      .addCase(addFavorite.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(addFavorite.fulfilled, (state, action) => {
        state.loading = false;
        state.favorites.push(action.payload);
        state.isFavorited = true;
        state.currentFavorite = action.payload;
      })
      .addCase(addFavorite.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      // Remove Favorite
      .addCase(removeFavorite.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(removeFavorite.fulfilled, (state, action) => {
        state.loading = false;
        state.favorites = state.favorites.filter(fav => fav.id !== action.payload);
        state.isFavorited = false;
        state.currentFavorite = null;
      })
      .addCase(removeFavorite.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      // Check Favorite
      .addCase(checkFavorite.fulfilled, (state, action) => {
        state.isFavorited = action.payload.isFavorited;
        state.currentFavorite = action.payload.favorite;
      });
  }
});

export const { clearError } = favoriteSlice.actions;
export default favoriteSlice.reducer;