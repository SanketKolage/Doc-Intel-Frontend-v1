import axiosClient from "./axiosClient";

export const analyzeResume = (
  data
) =>
  axiosClient.post(
    "/resume/analyze",
    data
  );

export const rewriteResume = (
  data
) =>
  axiosClient.post(
    "/resume/rewrite",
    data
  );

export const matchResume = (
  data
) =>
  axiosClient.post(
    "/resume/match",
    data
  );

export const generateCoverLetter =
  (data) =>
    axiosClient.post(
      "/resume/cover-letter",
      data
    );

export const extractSkills = (
  data
) =>
  axiosClient.post(
    "/resume/extract-skills",
    data
  );