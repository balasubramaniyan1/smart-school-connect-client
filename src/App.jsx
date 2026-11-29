
import { Navigate, Route, Routes } from "react-router-dom";

import Home from "./pages/Home";
import Login from "./pages/Login";
import Signup from "./pages/Signup";
import Dashboard from "./pages/Dashboard";
import CreateHomework from "./pages/CreateHomework";
import SendMessage from "./pages/SendMessage";
import SentMessages from "./pages/SentMessages";

import ProtectedRoute from "./components/ProtectedRoute";
import { useAuth } from "./context/AuthContext";

function App() {
  const { isAuthenticated, loading } = useAuth();

  // Wait until the saved session check is complete.
  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-slate-50">
        <p className="font-semibold text-indigo-600">
          Loading Smart School Connect...
        </p>
      </div>
    );
  }

  return (
    <Routes>

      {/* Public Home Page */}
      <Route path="/" element={<Home />} />

      {/* Login Page */}
      <Route
        path="/login"
        element={
          isAuthenticated
            ? <Navigate to="/dashboard" replace />
            : <Login />
        }
      />

      {/* Signup Page */}
      <Route
        path="/signup"
        element={
          isAuthenticated
            ? <Navigate to="/dashboard" replace />
            : <Signup />
        }
      />

      {/* Protected Dashboard */}
      <Route
        path="/dashboard"
        element={
          <ProtectedRoute>
            <Dashboard />
          </ProtectedRoute>
        }
      />

      {/* Teacher Create Homework */}
      <Route
        path="/teacher/create-homework"
        element={
          <ProtectedRoute allowedRoles={["teacher"]}>
            <CreateHomework />
          </ProtectedRoute>
        }
      />

      {/* Teacher Send Message */}
      <Route
        path="/teacher/send-message"
        element={
          <ProtectedRoute allowedRoles={["teacher"]}>
            <SendMessage />
          </ProtectedRoute>
        }
      />

      {/* Teacher Sent Messages */}
      <Route
        path="/teacher/sent-messages"
        element={
          <ProtectedRoute allowedRoles={["teacher"]}>
            <SentMessages />
          </ProtectedRoute>
        }
      />

      {/* Unknown Routes */}
      <Route path="*" element={<Navigate to="/" replace />} />

    </Routes>
  );
}

export default App;
