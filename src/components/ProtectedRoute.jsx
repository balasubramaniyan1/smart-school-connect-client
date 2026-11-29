
import { Navigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

function ProtectedRoute({ children, allowedRoles }) {
    const { isAuthenticated, loading, user } = useAuth();

    // Wait until the saved login session has been checked.
    if (loading) {
        return (
            <div className="flex min-h-screen items-center justify-center">
                <p className="font-semibold text-indigo-600">
                    Checking authentication...
                </p>
            </div>
        );
    }

    // Redirect users who are not logged in.
    if (!isAuthenticated) {
        return <Navigate to="/login" replace />;
    }

    // Check whether the user's role is allowed on this page.
    if (allowedRoles && !allowedRoles.includes(user?.role)) {
        return <Navigate to="/dashboard" replace />;
    }

    return children;
}

export default ProtectedRoute;
