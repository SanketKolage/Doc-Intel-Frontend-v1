import axiosClient from "./axiosClient";

const chatApi = {
  ask: async (payload) => {
    const { data } =
      await axiosClient.post(
        "/query",
        payload
      );

    return data;
  },

  history: async () => {
    const { data } =
      await axiosClient.get(
        "/query/history"
      );

    return data;
  },

  historyById: async (id) => {
    const { data } =
      await axiosClient.get(
        `/query/history/${id}`
      );

    return data;
  },

  clearHistory: async () => {
    const { data } =
      await axiosClient.delete(
        "/query/history"
      );

    return data;
  },

  deleteHistory: async (id) => {
    const { data } =
      await axiosClient.delete(
        `/query/history/${id}`
      );

    return data;
  },
};

export default chatApi;