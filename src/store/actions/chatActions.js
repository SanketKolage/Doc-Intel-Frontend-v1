import chatApi from "../../api/chatApi";

import {
  setLoading,
  addMessage,
  setHistory,
} from "../slices/chatSlice";

export const askQuestion =
  (payload) => async (dispatch) => {
    dispatch(setLoading(true));

    try {
      dispatch(
        addMessage({
          role: "user",
          content: payload.question,
        })
      );

      const res =
        await chatApi.ask(payload);

      dispatch(
        addMessage({
          role: "assistant",
          content: res.answer,
          chunks: res.chunks || [],
          latency: res.latency,
          tokens: res.tokensUsed,
        })
      );
    } finally {
      dispatch(setLoading(false));
    }
  };

export const loadHistory =
  () => async (dispatch) => {
    const res =
      await chatApi.history();

    dispatch(
      setHistory(res.history)
    );
  };