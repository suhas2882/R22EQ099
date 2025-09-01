import { configureStore } from "@reduxjs/toolkit";
import logsReducer from "./slices/logsSlice";

const store = configureStore({
  reducer: {
    logs: logsReducer
  }
});

export default store;
