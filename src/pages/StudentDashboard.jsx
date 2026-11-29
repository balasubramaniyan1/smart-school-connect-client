
import { useEffect, useState } from "react";
import DashboardLayout from "../components/DashboardLayout";
import api from "../services/api";

function StudentDashboard() {
    const [homework, setHomework] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    // Fetch homework assigned to the logged-in student.
    const fetchHomework = async () => {
        try {
            setError("");

            const response = await api.get("/api/homework/student");

            setHomework(response.data.homework);
        } catch (err) {
            setError(
                err.response?.data?.message || "Unable to load homework."
            );
        } finally {
            setLoading(false);
        }
    };

    // Load homework when the dashboard first opens.
    useEffect(() => {
        fetchHomework();
    }, []);

    // Update the selected homework status.
    const handleStatusChange = async (homeworkId, status) => {
        try {
            await api.patch(
                `/api/homework/${homeworkId}/status`,
                { status }
            );

            // Refresh the list after a successful update.
            await fetchHomework();
        } catch (err) {
            setError(
                err.response?.data?.message ||
                "Unable to update homework status."
            );
        }
    };

    const pendingCount = homework.filter(
        (item) => item.status === "pending"
    ).length;

    const completedCount = homework.filter(
        (item) => item.status === "completed"
    ).length;

    return (
        <DashboardLayout title="Student Dashboard">
            <div>
                <h3 className="text-2xl font-bold text-slate-800">
                    Your Learning Overview
                </h3>

                <p className="mt-2 text-slate-500">
                    Keep track of your homework and upcoming tasks.
                </p>

                {/* Homework summary cards */}
                <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-3">
                    <div className="rounded-xl bg-white p-6 shadow-sm">
                        <p className="text-sm text-slate-500">Total Homework</p>
                        <h4 className="mt-3 text-3xl font-bold text-indigo-600">
                            {homework.length}
                        </h4>
                    </div>

                    <div className="rounded-xl bg-white p-6 shadow-sm">
                        <p className="text-sm text-slate-500">Pending Tasks</p>
                        <h4 className="mt-3 text-3xl font-bold text-orange-500">
                            {pendingCount}
                        </h4>
                    </div>

                    <div className="rounded-xl bg-white p-6 shadow-sm">
                        <p className="text-sm text-slate-500">Completed Tasks</p>
                        <h4 className="mt-3 text-3xl font-bold text-green-600">
                            {completedCount}
                        </h4>
                    </div>
                </div>

                {/* Homework list */}
                <div className="mt-8">
                    <h4 className="mb-5 text-xl font-bold text-slate-800">
                        My Homework
                    </h4>

                    {loading && (
                        <p className="text-slate-500">Loading homework...</p>
                    )}

                    {error && (
                        <p className="mb-4 rounded-lg bg-red-100 p-3 text-red-600">
                            {error}
                        </p>
                    )}

                    {!loading && homework.length === 0 && !error && (
                        <div className="rounded-xl bg-white p-8 text-center shadow-sm">
                            <p className="text-slate-500">
                                No homework assigned yet.
                            </p>
                        </div>
                    )}

                    <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
                        {homework.map((item) => (
                            <div
                                key={item._id}
                                className="rounded-xl bg-white p-6 shadow-sm"
                            >
                                <div className="flex flex-wrap items-start justify-between gap-3">
                                    <h5 className="text-lg font-bold text-slate-800">
                                        {item.title}
                                    </h5>

                                    <span
                                        className={`rounded-full px-3 py-1 text-xs font-semibold capitalize ${item.status === "completed"
                                                ? "bg-green-100 text-green-700"
                                                : "bg-orange-100 text-orange-700"
                                            }`}
                                    >
                                        {item.status}
                                    </span>
                                </div>

                                <p className="mt-3 text-sm text-slate-600">
                                    {item.description}
                                </p>

                                <p className="mt-3 text-sm text-slate-500">
                                    Subject: {item.subject}
                                </p>

                                <p className="mt-2 text-sm text-slate-500">
                                    Assigned by: {item.assignedBy?.name || "Teacher"}
                                </p>

                                <p className="mt-2 text-sm text-slate-500">
                                    Due date:{" "}
                                    {new Date(item.dueDate).toLocaleDateString()}
                                </p>

                                <button
                                    onClick={() =>
                                        handleStatusChange(
                                            item._id,
                                            item.status === "completed"
                                                ? "pending"
                                                : "completed"
                                        )
                                    }
                                    className={`mt-5 w-full rounded-lg px-4 py-3 font-semibold text-white ${item.status === "completed"
                                            ? "bg-orange-500 hover:bg-orange-600"
                                            : "bg-indigo-600 hover:bg-indigo-700"
                                        }`}
                                >
                                    {item.status === "completed"
                                        ? "Mark as Pending"
                                        : "Mark as Completed"}
                                </button>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </DashboardLayout>
    );
}

export default StudentDashboard;
