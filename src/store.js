// src/store.js
import { configureStore } from "@reduxjs/toolkit";
import missionsReducer from "./features/missionsSlice";

export const store = configureStore({
  reducer: {
    missions: missionsReducer,
  },
});
