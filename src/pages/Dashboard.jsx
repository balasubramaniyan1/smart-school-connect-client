
import { Navigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

import StudentDashboard from "./StudentDashboard";
import TeacherDashboard from "./TeacherDashboard";
import ParentDashboard from "./ParentDashboard";
import AdminDashboard from "./AdminDashboard";

function Dashboard() {
    const { user } = useAuth();

    // Display the dashboard according to the logged-in user's role.
    switch (user?.role) {
        case "student":
            return <StudentDashboard />;

        case "teacher":
            return <TeacherDashboard />;

        case "parent":
            return <ParentDashboard />;
        case "admin":
            return <AdminDashboard />;

        default:
            return <Navigate to="/" replace />;
    }
}

export default Dashboard;
