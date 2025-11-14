import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import api from '../api/axios';

// Async thunks
export const checkTodayRequest = createAsyncThunk(
  'ai/checkToday',
  async (_, { rejectWithValue }) => {
    try {
      const response = await api.get('/ai/check');
      return response.data;
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || 'Failed to check today request');
    }
  }
);

export const getFlowerRecommendation = createAsyncThunk(
  'ai/getRecommendation',
  async (mood, { rejectWithValue }) => {
    try {
      const response = await api.post('/ai/recommend', { mood });
      return response.data;
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || 'Failed to get recommendation');
    }
  }
);

export const getRequestHistory = createAsyncThunk(
  'ai/getHistory',
  async (_, { rejectWithValue }) => {
    try {
      const response = await api.get('/ai/history');
      return response.data.history;
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || 'Failed to fetch history');
    }
  }
);

const aiSlice = createSlice({
  name: 'ai',
  initialState: {
    canRequest: true,
    lastRequest: null,
    currentRecommendation: null,
    history: [],
    loading: false,
    error: null
  },
  reducers: {
    clearError: (state) => {
      state.error = null;
    },
    clearRecommendation: (state) => {
      state.currentRecommendation = null;
    }
  },
  extraReducers: (builder) => {
    builder
      // Check Today Request
      .addCase(checkTodayRequest.fulfilled, (state, action) => {
        state.canRequest = action.payload.canRequest;
        state.lastRequest = action.payload.lastRequest;
      })
      // Get Recommendation
      .addCase(getFlowerRecommendation.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(getFlowerRecommendation.fulfilled, (state, action) => {
        state.loading = false;
        state.currentRecommendation = action.payload.data;
        state.canRequest = false;
        // Update localStorage
        const today = new Date().toISOString().split('T')[0];
        localStorage.setItem('lastAIRequestDate', today);
      })
      .addCase(getFlowerRecommendation.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      // Get History
      .addCase(getRequestHistory.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(getRequestHistory.fulfilled, (state, action) => {
        state.loading = false;
        state.history = action.payload;
      })
      .addCase(getRequestHistory.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      });
  }
});

export const { clearError, clearRecommendation } = aiSlice.actions;
export default aiSlice.reducer;