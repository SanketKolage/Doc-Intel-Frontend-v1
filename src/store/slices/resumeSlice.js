import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  atsScore: null,
  rewrittenResume: "",
  coverLetter: "",
  loading: false,
};

const resumeSlice = createSlice({
  name: "resume",

  initialState,

  reducers: {
    setATSScore(state, action) {
      state.atsScore =
        action.payload;
    },

    setRewrittenResume(
      state,
      action
    ) {
      state.rewrittenResume =
        action.payload;
    },

    setCoverLetter(
      state,
      action
    ) {
      state.coverLetter =
        action.payload;
    },

    setLoading(state, action) {
      state.loading =
        action.payload;
    },

    clearResume(state) {
      state.atsScore = null;
      state.rewrittenResume = "";
      state.coverLetter = "";
    },
  },
});

export const {
  setATSScore,
  setRewrittenResume,
  setCoverLetter,
  setLoading,
  clearResume,
} = resumeSlice.actions;

export default resumeSlice.reducer;