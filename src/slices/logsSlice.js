import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  logs: JSON.parse(localStorage.getItem("shortenerHistory")) || []
};

const logsSlice = createSlice({
  name: "logs",
  initialState,
  reducers: {
    addLog: (state, action) => {
      state.logs.push(action.payload);
      localStorage.setItem("shortenerHistory", JSON.stringify(state.logs));
    },
    clearLogs: (state) => {
      state.logs = [];
      localStorage.removeItem("shortenerHistory");
    },
    loadLogsFromStorage: (state) => {
      state.logs = JSON.parse(localStorage.getItem("shortenerHistory")) || [];
    }
  }
});

export const { addLog, clearLogs, loadLogsFromStorage } = logsSlice.actions;
export default logsSlice.reducer;
