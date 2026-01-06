import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  applications: [],
  isLoading: false,
  error: null,
};

const applicationSlice = createSlice({
  name: 'applications',
  initialState,
  reducers: {
    fetchApplicationsStart: (state) => {
      state.isLoading = true;
      state.error = null;
    },
    fetchApplicationsSuccess: (state, action) => {
      state.isLoading = false;
      state.applications = action.payload;
    },
    fetchApplicationsFailure: (state, action) => {
      state.isLoading = false;
      state.error = action.payload;
    },
  },
});

export const { fetchApplicationsStart, fetchApplicationsSuccess, fetchApplicationsFailure } =
  applicationSlice.actions;

export default applicationSlice.reducer;
