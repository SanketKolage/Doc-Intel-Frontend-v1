import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  stats: null,
  recentDocuments: [],
  recentChats: [],
  loading: false,
};

const dashboardSlice = createSlice({
  name: "dashboard",

  initialState,

  reducers: {
    setStats(state, action) {
      state.stats = action.payload;
    },

    setRecentDocuments(
      state,
      action
    ) {
      state.recentDocuments =
        action.payload;
    },

    setRecentChats(
      state,
      action
    ) {
      state.recentChats =
        action.payload;
    },

    setLoading(state, action) {
      state.loading =
        action.payload;
    },
  },
});

export const {
  setStats,
  setRecentDocuments,
  setRecentChats,
  setLoading,
} = dashboardSlice.actions;

export default dashboardSlice.reducer;