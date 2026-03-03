import { configureStore } from "@reduxjs/toolkit";
import authReducer from "./authSlice";
import employReducer from "./emplosySlice";

export const store = configureStore({
  reducer: {
    auth: authReducer,
    employ: employReducer
  },
  devTools: true, 
});