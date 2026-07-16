import axiosClient from "./axiosClient";

export const getDashboardStats =
  () =>
    axiosClient.get(
      "/dashboard"
    );

export const getRecentDocuments =
  () =>
    axiosClient.get(
      "/dashboard/documents"
    );

export const getRecentChats =
  () =>
    axiosClient.get(
      "/dashboard/chats"
    );