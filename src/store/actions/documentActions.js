import toast from "react-hot-toast";

import documentApi from "../../api/documentApi";

import {
  setDocuments,
  setLoading,
  setUploading,
  setUploadProgress,
  addDocument,
  removeDocument,
} from "../slices/documentSlice";

export const fetchDocuments =
  () => async (dispatch) => {
    try {
      dispatch(setLoading(true));

      const res =
        await documentApi.getAll();

      dispatch(
        setDocuments(res.documents || [])
      );
    } catch (err) {
      toast.error(
        err.response?.data?.message ||
          "Failed to load documents"
      );
    } finally {
      dispatch(setLoading(false));
    }
  };

export const uploadDocument =
  (file) => async (dispatch) => {
    try {
      dispatch(setUploading(true));

      const formData = new FormData();

      formData.append("file", file);

      const res =
        await documentApi.upload(
          formData,
          (progressEvent) => {
            const progress = Math.round(
              (progressEvent.loaded * 100) /
                progressEvent.total
            );

            dispatch(
              setUploadProgress(progress)
            );
          }
        );

      dispatch(addDocument(res.document));

      toast.success(
        "Document uploaded successfully"
      );
    } catch (err) {
      toast.error(
        err.response?.data?.message ||
          "Upload failed"
      );
    } finally {
      dispatch(setUploading(false));

      dispatch(setUploadProgress(0));
    }
  };

export const deleteDocument =
  (id) => async (dispatch) => {
    try {
      await documentApi.delete(id);

      dispatch(removeDocument(id));

      toast.success(
        "Document deleted"
      );
    } catch (err) {
      toast.error(
        err.response?.data?.message ||
          "Delete failed"
      );
    }
  };