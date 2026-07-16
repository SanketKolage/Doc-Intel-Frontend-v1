import axiosClient from "./axiosClient";

export const login = (data) =>
  axiosClient.post("/auth/login", data);

export const register = (data) =>
  axiosClient.post("/auth/register", data);

export const logout = () =>
  axiosClient.post("/auth/logout");

export const getProfile = () =>
  axiosClient.get("/auth/profile");

export const updateProfile = (data) =>
  axiosClient.put("/auth/profile", data);