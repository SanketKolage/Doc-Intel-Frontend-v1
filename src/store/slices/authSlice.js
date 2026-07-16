import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  user: null,
  accessToken: null,
  isAuthenticated: false,
  loading: false,
};

const authSlice = createSlice({
  name: "auth",

  initialState,

  reducers: {
    loginStart(state) {
      state.loading = true;
    },

    loginSuccess(state, action) {
      state.loading = false;
      state.user = action.payload.user;
      state.accessToken =
        action.payload.accessToken;
      state.isAuthenticated = true;
    },

    logout(state) {
      state.user = null;
      state.accessToken = null;
      state.isAuthenticated = false;
      state.loading = false;
    },

    setUser(state, action) {
      state.user = action.payload;
    },

    stopLoading(state) {
      state.loading = false;
    },
  },
});

export const {
  loginStart,
  loginSuccess,
  logout,
  setUser,
  stopLoading,
} = authSlice.actions;

export default authSlice.reducer;