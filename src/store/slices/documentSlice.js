import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  documents: [],
  selectedDocument: null,

  loading: false,

  uploading: false,

  uploadProgress: 0,
};

const slice = createSlice({
  name: "documents",

  initialState,

  reducers: {
    setLoading(state, action) {
      state.loading = action.payload;
    },

    setUploading(state, action) {
      state.uploading = action.payload;
    },

    setUploadProgress(
      state,
      action
    ) {
      state.uploadProgress =
        action.payload;
    },

    setDocuments(state, action) {
      state.documents =
        action.payload;
    },

    addDocument(state, action) {
      state.documents.unshift(
        action.payload
      );
    },

    removeDocument(
      state,
      action
    ) {
      state.documents =
        state.documents.filter(
          (doc) =>
            doc._id !==
            action.payload
        );
    },

    setSelectedDocument(
      state,
      action
    ) {
      state.selectedDocument =
        action.payload;
    },
  },
});

export const {
  setLoading,
  setUploading,
  setUploadProgress,
  setDocuments,
  addDocument,
  removeDocument,
  setSelectedDocument,
} = slice.actions;

export default slice.reducer;