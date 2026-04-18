import { createSlice } from "@reduxjs/toolkit";

const initialState = [
  {
    id: 1,
    countValue: 0,
  },
  {
    id: 2,
    countValue: 0,
  },
];

const countersSlice = createSlice({
  name: "counters",
  initialState,
  reducers: {
    increment: (state, action) => {
      const counterIndex = state.findIndex(
        (counter) => counter.id === action.payload,
      );
      state[counterIndex].countValue++;
    },
    decrement: (state, action) => {
      const counterIndex = state.findIndex(
        (counter) => counter.id === action.payload,
      );
      state[counterIndex].countValue--;
    },
  },
});

export default countersSlice.reducer;
export const { increment, decrement } = countersSlice.actions;
