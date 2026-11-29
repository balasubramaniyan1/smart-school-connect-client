
import { useEffect, useState } from "react";
import DashboardLayout from "../components/DashboardLayout";
import api from "../services/api";
import { useNavigate } from "react-router-dom";

function TeacherDashboard() {
    // Store homework records received from the backend.
    const [homework, setHomework] = useState([]);
    const navigate = useNavigate();

    // Track loading and error states.
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    // Store the ID of the homework currently being edited.
    const [editingId, setEditingId] = useState(null);

    // Store the values entered in the edit form.
    const [editForm, setEditForm] = useState({
        title: "",
        description: "",
        subject: "",
        dueDate: "",
    });

    // Track edit form submission.
    const [saving, setSaving] = useState(false);

    // Fetch homework created by the logged-in teacher.
    const fetchTeacherHomework = async () => {
        try {
            setLoading(true);
            setError("");

            const response = await api.get("/api/homework/teacher");

            setHomework(response.data.homework);
        } catch (err) {
            setError(
                err.response?.data?.message ||
                "Unable to load homework."
            );
        } finally {
            setLoading(false);
        }
    };

    // Fetch homework when the dashboard first loads.
    useEffect(() => {
        fetchTeacherHomework();
    }, []);

    // Open the edit form and fill it with existing homework details.
    const handleEdit = (item) => {
        setEditingId(item._id);

        setEditForm({
            title: item.title,
            description: item.description,
            subject: item.subject,
            dueDate: new Date(item.dueDate)
                .toISOString()
                .slice(0, 16),
        });
    };

    // Update the edit form whenever a field changes.
    const handleEditChange = (e) => {
        const { name, value } = e.target;

        setEditForm((previous) => ({
            ...previous,
            [name]: value,
        }));
    };

    // Send updated homework details to the backend.
    const handleUpdate = async (e) => {
        e.preventDefault();

        try {
            setSaving(true);

            const response = await api.patch(
                `/api/homework/${editingId}`,
                editForm
            );

            alert(
                response.data.message ||
                "Homework updated successfully."
            );

            setEditingId(null);

            await fetchTeacherHomework();
        } catch (err) {
            alert(
                err.response?.data?.message ||
                "Unable to update homework."
            );
        } finally {
            setSaving(false);
        }
    };

    // Delete homework after asking the teacher for confirmation.
    const handleDelete = async (homeworkId) => {
        const confirmed = window.confirm(
            "Are you sure you want to delete this homework? This action cannot be undone."
        );

        if (!confirmed) return;

        try {
            const response = await api.delete(
                `/api/homework/${homeworkId}`
            );

            alert(
                response.data.message ||
                "Homework deleted successfully."
            );

            setHomework((previous) =>
                previous.filter((item) => item._id !== homeworkId)
            );
        } catch (err) {
            alert(
                err.response?.data?.message ||
                "Unable to delete homework."
            );
        }
    };

    // Calculate overall dashboard statistics.
    const totalHomework = homework.length;

    const totalStudents = homework.reduce(
        (total, item) => total + item.totalStudents,
        0
    );

    const completedTasks = homework.reduce(
        (total, item) => total + item.completedCount,
        0
    );

    const pendingTasks = homework.reduce(
        (total, item) => total + item.pendingCount,
        0
    );

    const statistics = [
        {
            title: "Total Homework",
            value: totalHomework,
            color: "text-indigo-600",
            background: "bg-indigo-50",
        },
        {
            title: "Assigned Students",
            value: totalStudents,
            color: "text-blue-600",
            background: "bg-blue-50",
        },
        {
            title: "Completed Tasks",
            value: completedTasks,
            color: "text-green-600",
            background: "bg-green-50",
        },
        {
            title: "Pending Tasks",
            value: pendingTasks,
            color: "text-orange-600",
            background: "bg-orange-50",
        },
    ];

    return (
        <DashboardLayout title="Teacher Dashboard">
            <div className="space-y-8">

                {/* Dashboard heading */}
                <div className="flex flex-wrap items-center justify-between gap-4">
                    <div>
                        <h2 className="text-2xl font-bold text-slate-800">
                            Welcome, Teacher!
                        </h2>

                        <p className="mt-2 text-slate-500">
                            Track your homework assignments and student progress.
                        </p>
                    </div>

                    {/* Dashboard action buttons */}
                    <div className="flex flex-wrap gap-3">
                        <button
                            onClick={() => navigate("/teacher/create-homework")}
                            className="rounded-lg bg-indigo-600 px-5 py-3 font-semibold text-white hover:bg-indigo-700"
                        >
                            + Create Homework
                        </button>

                        <button
                            onClick={() => navigate("/teacher/send-message")}
                            className="rounded-lg bg-indigo-600 px-5 py-3 font-semibold text-white hover:bg-indigo-700"
                        >
                            Send Parent Message
                        </button>

                        {/* Navigate to teacher sent messages page */}
                        <button
                            onClick={() => navigate("/teacher/sent-messages")}
                            className="rounded-lg bg-green-600 px-5 py-3 font-semibold text-white hover:bg-green-700"
                        >
                            Sent Messages
                        </button>

                        <button
                            onClick={fetchTeacherHomework}
                            disabled={loading}
                            className="rounded-lg bg-indigo-600 px-5 py-3 font-semibold text-white transition hover:bg-indigo-700 disabled:opacity-50"
                        >
                            {loading ? "Refreshing..." : "Refresh"}
                        </button>
                    </div>
                </div>

                {/* Statistics cards */}
                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-4">
                    {statistics.map((item) => (
                        <div
                            key={item.title}
                            className="rounded-xl bg-white p-6 shadow-sm"
                        >
                            <div
                                className={`flex h-12 w-12 items-center justify-center rounded-lg ${item.background}`}
                            >
                                <span className={`text-2xl font-bold ${item.color}`}>
                                    {item.value}
                                </span>
                            </div>

                            <p className="mt-4 text-sm text-slate-500">
                                {item.title}
                            </p>

                            <h3 className="mt-1 text-2xl font-bold text-slate-800">
                                {item.value}
                            </h3>
                        </div>
                    ))}
                </div>

                {/* Homework section */}
                <section>
                    <h3 className="mb-5 text-xl font-bold text-slate-800">
                        My Homework Assignments
                    </h3>

                    {loading && (
                        <p className="rounded-xl bg-white p-6 text-slate-500">
                            Loading homework...
                        </p>
                    )}

                    {error && (
                        <div className="rounded-lg bg-red-50 p-4 text-red-600">
                            {error}
                        </div>
                    )}

                    {!loading && !error && homework.length === 0 && (
                        <div className="rounded-xl bg-white p-10 text-center shadow-sm">
                            <h4 className="text-lg font-semibold text-slate-700">
                                No homework created yet
                            </h4>

                            <p className="mt-2 text-slate-500">
                                Your homework assignments will appear here.
                            </p>
                        </div>
                    )}

                    <div className="grid grid-cols-1 gap-6 xl:grid-cols-2">
                        {!loading &&
                            homework.map((item) => {
                                const percentage =
                                    item.totalStudents > 0
                                        ? Math.round(
                                            (item.completedCount / item.totalStudents) * 100
                                        )
                                        : 0;

                                return (
                                    <div
                                        key={item._id}
                                        className="rounded-xl bg-white p-6 shadow-sm"
                                    >
                                        {/* Homework information */}
                                        <div className="flex flex-wrap items-start justify-between gap-3">
                                            <div>
                                                <h4 className="text-lg font-bold text-slate-800">
                                                    {item.title}
                                                </h4>

                                                <p className="mt-1 text-sm text-indigo-600">
                                                    {item.subject}
                                                </p>
                                            </div>

                                            <span className="rounded-full bg-indigo-50 px-3 py-1 text-xs font-semibold text-indigo-600">
                                                {item.totalStudents} Students
                                            </span>
                                        </div>

                                        <p className="mt-4 text-sm text-slate-600">
                                            {item.description}
                                        </p>

                                        <p className="mt-3 text-sm text-slate-500">
                                            Due date:{" "}
                                            {new Date(item.dueDate).toLocaleDateString()}
                                        </p>

                                        {/* Edit and Delete buttons */}
                                        <div className="mt-5 flex gap-3">
                                            <button
                                                onClick={() => handleEdit(item)}
                                                className="rounded-lg bg-blue-50 px-4 py-2 text-sm font-semibold text-blue-700 hover:bg-blue-100"
                                            >
                                                Edit
                                            </button>

                                            <button
                                                onClick={() => handleDelete(item._id)}
                                                className="rounded-lg bg-red-50 px-4 py-2 text-sm font-semibold text-red-700 hover:bg-red-100"
                                            >
                                                Delete
                                            </button>
                                        </div>

                                        {/* Edit homework form */}
                                        {editingId === item._id && (
                                            <form
                                                onSubmit={handleUpdate}
                                                className="mt-5 space-y-4 rounded-lg border border-indigo-100 bg-indigo-50 p-5"
                                            >
                                                <h5 className="font-bold text-slate-800">
                                                    Edit Homework
                                                </h5>

                                                <div>
                                                    <label className="mb-1 block text-sm font-medium text-slate-700">
                                                        Title
                                                    </label>

                                                    <input
                                                        type="text"
                                                        name="title"
                                                        value={editForm.title}
                                                        onChange={handleEditChange}
                                                        required
                                                        className="w-full rounded-lg border border-slate-300 bg-white p-3 outline-hidden focus:border-indigo-500"
                                                    />
                                                </div>

                                                <div>
                                                    <label className="mb-1 block text-sm font-medium text-slate-700">
                                                        Subject
                                                    </label>

                                                    <input
                                                        type="text"
                                                        name="subject"
                                                        value={editForm.subject}
                                                        onChange={handleEditChange}
                                                        required
                                                        className="w-full rounded-lg border border-slate-300 bg-white p-3 outline-hidden focus:border-indigo-500"
                                                    />
                                                </div>

                                                <div>
                                                    <label className="mb-1 block text-sm font-medium text-slate-700">
                                                        Description
                                                    </label>

                                                    <textarea
                                                        name="description"
                                                        value={editForm.description}
                                                        onChange={handleEditChange}
                                                        required
                                                        rows="3"
                                                        className="w-full rounded-lg border border-slate-300 bg-white p-3 outline-hidden focus:border-indigo-500"
                                                    />
                                                </div>

                                                <div>
                                                    <label className="mb-1 block text-sm font-medium text-slate-700">
                                                        Due Date and Time
                                                    </label>

                                                    <input
                                                        type="datetime-local"
                                                        name="dueDate"
                                                        value={editForm.dueDate}
                                                        onChange={handleEditChange}
                                                        required
                                                        className="w-full rounded-lg border border-slate-300 bg-white p-3 outline-hidden focus:border-indigo-500"
                                                    />
                                                </div>

                                                <div className="flex flex-wrap gap-3">
                                                    <button
                                                        type="submit"
                                                        disabled={saving}
                                                        className="rounded-lg bg-indigo-600 px-5 py-2 font-semibold text-white hover:bg-indigo-700 disabled:opacity-50"
                                                    >
                                                        {saving ? "Saving..." : "Save Changes"}
                                                    </button>

                                                    <button
                                                        type="button"
                                                        onClick={() => setEditingId(null)}
                                                        disabled={saving}
                                                        className="rounded-lg bg-slate-200 px-5 py-2 font-semibold text-slate-700 hover:bg-slate-300"
                                                    >
                                                        Cancel
                                                    </button>
                                                </div>
                                            </form>
                                        )}

                                        {/* Progress information */}
                                        <div className="mt-6">
                                            <div className="mb-2 flex justify-between text-sm">
                                                <span className="font-semibold text-slate-700">
                                                    Completion Progress
                                                </span>

                                                <span className="font-bold text-indigo-600">
                                                    {percentage}%
                                                </span>
                                            </div>

                                            <div className="h-2.5 overflow-hidden rounded-full bg-slate-100">
                                                <div
                                                    className="h-full rounded-full bg-green-500 transition-all"
                                                    style={{ width: `${percentage}%` }}
                                                />
                                            </div>

                                            <div className="mt-3 flex justify-between text-sm">
                                                <span className="text-green-600">
                                                    Completed: {item.completedCount}
                                                </span>

                                                <span className="text-orange-600">
                                                    Pending: {item.pendingCount}
                                                </span>
                                            </div>
                                        </div>

                                        {/* Student-wise status */}
                                        <div className="mt-6 border-t border-slate-100 pt-5">
                                            <h5 className="mb-4 font-semibold text-slate-700">
                                                Student Progress
                                            </h5>

                                            {item.assignments.map((assignment, index) => (
                                                <div
                                                    key={`${item._id}-${assignment.student?._id || index}`}
                                                    className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 py-3 last:border-0"
                                                >
                                                    <div>
                                                        <p className="font-medium text-slate-700">
                                                            {assignment.student?.name || "Unknown Student"}
                                                        </p>

                                                        <p className="text-xs text-slate-400">
                                                            {assignment.student?.email || ""}
                                                        </p>
                                                    </div>

                                                    <span
                                                        className={`rounded-full px-3 py-1 text-xs font-semibold capitalize ${assignment.status === "completed"
                                                                ? "bg-green-100 text-green-700"
                                                                : "bg-orange-100 text-orange-700"
                                                            }`}
                                                    >
                                                        {assignment.status}
                                                    </span>
                                                </div>
                                            ))}

                                            {item.assignments.length === 0 && (
                                                <p className="text-sm text-slate-500">
                                                    No students assigned.
                                                </p>
                                            )}
                                        </div>
                                    </div>
                                );
                            })}
                    </div>
                </section>
            </div>
        </DashboardLayout>
    );
}

export default TeacherDashboard;
