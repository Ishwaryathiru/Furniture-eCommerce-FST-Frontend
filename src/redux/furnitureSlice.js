import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import axios from 'axios';

const API_URL = 'http://localhost:5000/api/furniture';

// Async thunks for API calls

// Fetch all furniture
export const fetchFurniture = createAsyncThunk(
  'furniture/fetchFurniture',
  async () => {
    const response = await axios.get(API_URL);
    return response.data;
  }
);

// Fetch single furniture by ID
export const fetchFurnitureById = createAsyncThunk(
  'furniture/fetchFurnitureById',
  async (id) => {
    const response = await axios.get(`${API_URL}/${id}`);
    return response.data;
  }
);

// Add new furniture
export const addFurniture = createAsyncThunk(
  'furniture/addFurniture',
  async (furnitureData) => {
    const response = await axios.post(API_URL, furnitureData);
    return response.data;
  }
);

// Update furniture
export const updateFurniture = createAsyncThunk(
  'furniture/updateFurniture',
  async ({ id, data }) => {
    const response = await axios.put(`${API_URL}/${id}`, data);
    return response.data;
  }
);

// Delete furniture
export const deleteFurniture = createAsyncThunk(
  'furniture/deleteFurniture',
  async (id) => {
    await axios.delete(`${API_URL}/${id}`);
    return id;
  }
);

// Slice
const furnitureSlice = createSlice({
  name: 'furniture',
  initialState: {
    items: [],
    selectedItem: null,
    loading: false,
    error: null,
  },
  reducers: {
    clearSelectedItem: (state) => {
      state.selectedItem = null;
    },
  },
  extraReducers: (builder) => {
    builder
      // Fetch all furniture
      .addCase(fetchFurniture.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchFurniture.fulfilled, (state, action) => {
        state.loading = false;
        state.items = action.payload;
      })
      .addCase(fetchFurniture.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message;
      })
      // Fetch single furniture
      .addCase(fetchFurnitureById.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchFurnitureById.fulfilled, (state, action) => {
        state.loading = false;
        state.selectedItem = action.payload;
      })
      .addCase(fetchFurnitureById.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message;
      })
      // Add furniture
      .addCase(addFurniture.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(addFurniture.fulfilled, (state, action) => {
        state.loading = false;
        state.items.push(action.payload);
      })
      .addCase(addFurniture.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message;
      })
      // Update furniture
      .addCase(updateFurniture.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(updateFurniture.fulfilled, (state, action) => {
        state.loading = false;
        const index = state.items.findIndex(item => item._id === action.payload._id);
        if (index !== -1) {
          state.items[index] = action.payload;
        }
        state.selectedItem = action.payload;
      })
      .addCase(updateFurniture.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message;
      })
      // Delete furniture
      .addCase(deleteFurniture.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(deleteFurniture.fulfilled, (state, action) => {
        state.loading = false;
        state.items = state.items.filter(item => item._id !== action.payload);
      })
      .addCase(deleteFurniture.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message;
      });
  },
});

export const { clearSelectedItem } = furnitureSlice.actions;
export default furnitureSlice.reducer;