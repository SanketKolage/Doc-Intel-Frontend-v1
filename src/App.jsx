import { Routes, Route, Navigate } from "react-router-dom";

import AuthLayout from "./layouts/AuthLayout";
import DashboardLayout from "./layouts/DashboardLayout";

import Login from "./pages/auth/Login";
import Register from "./pages/auth/Register";

import Dashboard from "./pages/dashboard/Dashboard";
import Chat from "./pages/chat/Chat";
import Documents from "./pages/document/Documents";
import Resume from "./pages/resume/Resume";
import Quiz from "./pages/study/Quiz";
import Flashcards from "./pages/study/Flashcards";
import Interview from "./pages/study/Interview";

import Profile from "./pages/dashboard/Profile";
import Settings from "./pages/dashboard/Settings";

import ProtectedRoute from "./routes/ProtectedRoute";

function App() {
  return (
    <Routes>
      <Route element={<AuthLayout />}>
        <Route
          path="/login"
          element={<Login />}
        />

        <Route
          path="/register"
          element={<Register />}
        />
      </Route>

      <Route
        element={
          <ProtectedRoute>
            <DashboardLayout />
          </ProtectedRoute>
        }
      >
        <Route
          path="/dashboard"
          element={<Dashboard />}
        />

        <Route
          path="/chat"
          element={<Chat />}
        />

        <Route
          path="/documents"
          element={<Documents />}
        />

        <Route
          path="/resume"
          element={<Resume />}
        />

        <Route
          path="/quiz"
          element={<Quiz />}
        />

        <Route
          path="/flashcards"
          element={<Flashcards />}
        />

        <Route
          path="/interview"
          element={<Interview />}
        />

        <Route
          path="/profile"
          element={<Profile />}
        />

        <Route
          path="/settings"
          element={<Settings />}
        />
      </Route>

      <Route
        path="/"
        element={
          <Navigate to="/dashboard" />
        }
      />

      <Route
        path="*"
        element={
          <Navigate to="/dashboard" />
        }
      />
    </Routes>
  );
}

export default App;