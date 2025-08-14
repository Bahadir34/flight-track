import { createSlice } from "@reduxjs/toolkit";
import { getFlights } from "../actions";

const initialState = {
  isLoading: true,
  error: null,
  flights: [],
};

const flightSlice = createSlice({
  name: "flights",
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder.addCase(getFlights.pending, (state, action) => {
      state.isLoading = true;
    });

    builder.addCase(getFlights.rejected, (state, action) => {
      state.isLoading = false;
      state.error = action.payload;
      state.flights = [];
    });

    builder.addCase(getFlights.fulfilled, (state, action) => {
      state.isLoading = false;
      state.error = null;
      state.flights = action.payload;
    });
  },
});

export default flightSlice.reducer;
