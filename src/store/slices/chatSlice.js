import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  loading: false,
  history: [],
  messages: [],
};

const slice = createSlice({
  name: "chat",

  initialState,

  reducers: {
    setLoading(state, action) {
      state.loading = action.payload;
    },

    setHistory(state, action) {
      state.history = action.payload;
    },

    setMessages(state, action) {
      state.messages = action.payload;
    },

    addMessage(state, action) {
      state.messages.push(
        action.payload
      );
    },

    clearMessages(state) {
      state.messages = [];
    },
  },
});

export const {
  setLoading,
  setHistory,
  setMessages,
  addMessage,
  clearMessages,
} = slice.actions;

export default slice.reducer;