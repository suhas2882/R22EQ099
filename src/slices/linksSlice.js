import { createSlice, nanoid } from "@reduxjs/toolkit";

const linksSlice = createSlice({
  name: "links",
  initialState: [],
  reducers: {
    addLink: {
      reducer: (state, action) => {
        state.push(action.payload);
      },
      prepare: ({ longUrl, alias }) => {
        return {
          payload: {
            id: alias || nanoid(6),
            longUrl,
            clicks: 0,
          },
        };
      },
    },
    deleteLink: (state, action) => {
      return state.filter((link) => link.id !== action.payload);
    },
    incrementClick: (state, action) => {
      const link = state.find((l) => l.id === action.payload);
      if (link) link.clicks++;
    },
  },
});

export const { addLink, deleteLink, incrementClick } = linksSlice.actions;
export default linksSlice.reducer;
