import { configureStore } from "@reduxjs/toolkit";

import authReducer from "./slices/authSlice";
import chatReducer from "./slices/chatSlice";
import documentReducer from "./slices/documentSlice";
import resumeReducer from "./slices/resumeSlice";
import dashboardReducer from "./slices/dashboardSlice";

export const store = configureStore({
  reducer: {
    auth: authReducer,
    chat: chatReducer,
    documents: documentReducer,
    resume: resumeReducer,
    dashboard: dashboardReducer,
  },
});