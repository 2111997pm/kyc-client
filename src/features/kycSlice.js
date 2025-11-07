import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import API from '../api/axios';

export const submitKYCForm = createAsyncThunk('kyc/submit', async (formData, { rejectWithValue }) => {
  try {
    const { data } = await API.post('/kyc/submit', formData);
    return data;
  } catch (err) {
    return rejectWithValue(err.response.data);
  }
});

export const fetchAllUsers = createAsyncThunk('kyc/fetchAll', async () => {
  const { data } = await API.get('/kyc/all');
  return data;
});

const kycSlice = createSlice({
  name: 'kyc',
  initialState: { kycData: [], loading: false },
  extraReducers: (builder) => {
    builder
      .addCase(fetchAllUsers.fulfilled, (state, action) => {
        state.kycData = action.payload;
      })
      .addCase(submitKYCForm.fulfilled, (state, action) => {
        state.kycData.push(action.payload);
      });
  },
});

export default kycSlice.reducer;
