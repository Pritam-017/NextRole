import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  jobs: [],
  job: null,
  isLoading: false,
  error: null,
};

const jobSlice = createSlice({
  name: 'jobs',
  initialState,
  reducers: {
    fetchJobsStart: (state) => {
      state.isLoading = true;
      state.error = null;
    },
    fetchJobsSuccess: (state, action) => {
      state.isLoading = false;
      state.jobs = action.payload;
    },
    fetchJobsFailure: (state, action) => {
      state.isLoading = false;
      state.error = action.payload;
    },
    fetchJobStart: (state) => {
      state.isLoading = true;
      state.error = null;
    },
    fetchJobSuccess: (state, action) => {
      state.isLoading = false;
      state.job = action.payload;
    },
    fetchJobFailure: (state, action) => {
      state.isLoading = false;
      state.error = action.payload;
    },
  },
});

export const {
  fetchJobsStart,
  fetchJobsSuccess,
  fetchJobsFailure,
  fetchJobStart,
  fetchJobSuccess,
  fetchJobFailure,
} = jobSlice.actions;

export default jobSlice.reducer;
