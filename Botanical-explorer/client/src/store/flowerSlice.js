import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import api from '../api/axios';

// Async thunks
export const searchFlowers = createAsyncThunk(
  'flower/search',
  async ({ query, limit, offset }, { rejectWithValue }) => {
    try {
      const response = await api.get('/flowers/search', {
        params: { q: query, limit, offset }
      });
      return response.data;
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || 'Search failed');
    }
  }
);

export const getFlowerDetail = createAsyncThunk(
  'flower/getDetail',
  async (id, { rejectWithValue }) => {
    try {
      const response = await api.get(`/flowers/${id}`);
      return response.data;
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || 'Failed to fetch flower details');
    }
  }
);

export const getPopularFlowers = createAsyncThunk(
  'flower/getPopular',
  async (_, { rejectWithValue }) => {
    try {
      const response = await api.get('/flowers/popular');
      return response.data;
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || 'Failed to fetch popular flowers');
    }
  }
);

const flowerSlice = createSlice({
  name: 'flower',
  initialState: {
    flowers: [],
    popularFlowers: [],
    currentFlower: null,
    searchQuery: '',
    count: 0,
    offset: 0,
    limit: 20,
    loading: false,
    error: null
  },
  reducers: {
    clearCurrentFlower: (state) => {
      state.currentFlower = null;
    },
    setSearchQuery: (state, action) => {
      state.searchQuery = action.payload;
    },
    clearError: (state) => {
      state.error = null;
    }
  },
  extraReducers: (builder) => {
    builder
      // Search Flowers
      .addCase(searchFlowers.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(searchFlowers.fulfilled, (state, action) => {
        state.loading = false;
        state.flowers = action.payload.results;
        state.count = action.payload.count;
        state.offset = action.payload.offset;
        state.limit = action.payload.limit;
      })
      .addCase(searchFlowers.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      // Get Flower Detail
      .addCase(getFlowerDetail.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(getFlowerDetail.fulfilled, (state, action) => {
        state.loading = false;
        state.currentFlower = action.payload;
      })
      .addCase(getFlowerDetail.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      // Get Popular Flowers
      .addCase(getPopularFlowers.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(getPopularFlowers.fulfilled, (state, action) => {
        state.loading = false;
        state.popularFlowers = action.payload.results;
      })
      .addCase(getPopularFlowers.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      });
  }
});

export const { clearCurrentFlower, setSearchQuery, clearError } = flowerSlice.actions;
export default flowerSlice.reducer;