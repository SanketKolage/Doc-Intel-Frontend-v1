import axiosClient from "./axiosClient";

const documentApi = {
  upload: async (formData, onUploadProgress) => {
    const response = await axiosClient.post(
      "/documents/upload",
      formData,
      {
        headers: {
          "Content-Type": "multipart/form-data",
        },
        onUploadProgress,
      }
    );

    return response.data;
  },

  getAll: async () => {
    const response = await axiosClient.get(
      "/documents"
    );

    return response.data;
  },

  getById: async (id) => {
    const response = await axiosClient.get(
      `/documents/${id}`
    );

    return response.data;
  },

  delete: async (id) => {
    const response = await axiosClient.delete(
      `/documents/${id}`
    );

    return response.data;
  },

  deleteAll: async () => {
    const response = await axiosClient.delete(
      "/documents"
    );

    return response.data;
  },
};

export default documentApi;