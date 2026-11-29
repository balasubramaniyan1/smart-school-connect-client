
import { useEffect, useState } from "react";
import DashboardLayout from "../components/DashboardLayout";
import ParentMessages from "../components/ParentMessages";
import api from "../services/api";

const ParentDashboard = () => {
    const [homework, setHomework] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
    const [children, setChildren] = useState([]);
    const [selectedChild, setSelectedChild] = useState("all");

    // Fetch homework belonging to the parent's linked children.
    const fetchParentHomework = async () => {
        try {
            setLoading(true);
            setError("");

            const response = await api.get("/api/homework/parent");

            setHomework(response.data.homework || []);
        } catch (err) {
            console.error("Parent homework error:", err);

            setError(
                err.response?.data?.message ||
                "Unable to load homework. Please try again."
            );
        } finally {
            setLoading(false);
        }
    };

    // Load parent homework when the dashboard first opens.
    useEffect(() => {
        fetchParentHomework();
        fetchLinkedChildren();
    }, []);

    // Count assignments across all linked children.
    // Prepare homework assignments for all linked children
    const allAssignments = homework.flatMap((item) =>
        item.assignments.map((assignment) => ({
            ...assignment,
            homeworkTitle: item.title,
            subject: item.subject,
            dueDate: item.dueDate,
            teacher: item.assignedBy?.name || "Teacher",
        }))
    );

    // Filter homework based on the selected child
    const filteredAssignments =
        selectedChild === "all"
            ? allAssignments
            : allAssignments.filter(
                (assignment) =>
                    assignment.student?._id === selectedChild
            );

    const totalHomework = filteredAssignments.length;

    const completedHomework = filteredAssignments.filter(
        (assignment) => assignment.status === "completed"
    ).length;

    const pendingHomework = filteredAssignments.filter(
        (assignment) => assignment.status === "pending"
    ).length;

    // Format homework due dates for display.
    const formatDate = (date) => {
        if (!date) return "No due date";

        return new Date(date).toLocaleDateString("en-IN", {
            day: "numeric",
            month: "short",
            year: "numeric",
        });
    };

    // Calculate homework progress for an individual child
    const getChildProgress = (childId) => {
        const childAssignments = allAssignments.filter(
            (assignment) =>
                assignment.student?._id === childId
        );

        const total = childAssignments.length;

        const completed = childAssignments.filter(
            (assignment) => assignment.status === "completed"
        ).length;

        const pending = childAssignments.filter(
            (assignment) => assignment.status === "pending"
        ).length;

        const percentage =
            total === 0 ? 0 : Math.round((completed / total) * 100);

        return {
            total,
            completed,
            pending,
            percentage,
        };
    };

    // Fetch only the children linked to the logged-in parent
    const fetchLinkedChildren = async () => {
        try {
            const response = await api.get("/api/users/parent/children");

            setChildren(response.data.children || []);
        } catch (err) {
            console.error("Linked children error:", err);

            setError(
                err.response?.data?.message ||
                "Unable to load linked children."
            );
        }
    };

    return (
        <DashboardLayout>
            <div className="space-y-6">
                {/* Dashboard heading */}
                <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                    <div>
                        <h1 className="text-2xl font-bold text-slate-800">
                            Parent Dashboard
                        </h1>

                        <p className="mt-1 text-sm text-slate-500">
                            Track your child's homework and progress.
                        </p>
                    </div>

                    <button
                        onClick={() => {
                            fetchParentHomework();
                            fetchLinkedChildren();
                        }}
                        disabled={loading}
                        className="rounded-lg bg-indigo-600 px-5 py-3 font-semibold text-white transition hover:bg-indigo-700 disabled:opacity-50"
                    >
                        {loading ? "Loading..." : "Refresh"}
                    </button>
                </div>

                {/* Child profile summary */}
                <section>
                    <div className="mb-4">
                        <h2 className="text-lg font-bold text-slate-800">
                            My Children
                        </h2>

                        <p className="mt-1 text-sm text-slate-500">
                            View your children's homework progress.
                        </p>
                    </div>

                    {children.length === 0 ? (
                        <div className="rounded-xl bg-white p-6 text-center shadow-sm">
                            <p className="text-sm text-slate-500">
                                No children linked to your account yet.
                            </p>
                        </div>
                    ) : (
                        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">
                            {children.map((child) => {
                                const progress = getChildProgress(child._id);

                                const isSelected = selectedChild === child._id;

                                return (
                                    <button
                                        key={child._id}
                                        type="button"
                                        onClick={() => setSelectedChild(child._id)}
                                        className={`rounded-2xl border bg-white p-5 text-left shadow-sm transition hover:shadow-md ${isSelected
                                                ? "border-indigo-500 ring-2 ring-indigo-100"
                                                : "border-slate-200"
                                            }`}
                                    >
                                        <div className="flex items-center gap-3">
                                            <div className="flex h-12 w-12 items-center justify-center rounded-full bg-indigo-100 text-lg font-bold text-indigo-700">
                                                {child.name?.charAt(0).toUpperCase()}
                                            </div>

                                            <div className="min-w-0">
                                                <h3 className="font-bold text-slate-800">
                                                    {child.name}
                                                </h3>

                                                <p className="truncate text-sm text-slate-500">
                                                    {child.email}
                                                </p>
                                            </div>
                                        </div>

                                        <div className="mt-5 grid grid-cols-3 gap-2 text-center">
                                            <div className="rounded-lg bg-indigo-50 p-2">
                                                <p className="text-xl font-bold text-indigo-700">
                                                    {progress.total}
                                                </p>
                                                <p className="text-xs text-slate-500">
                                                    Total
                                                </p>
                                            </div>

                                            <div className="rounded-lg bg-emerald-50 p-2">
                                                <p className="text-xl font-bold text-emerald-700">
                                                    {progress.completed}
                                                </p>
                                                <p className="text-xs text-slate-500">
                                                    Completed
                                                </p>
                                            </div>

                                            <div className="rounded-lg bg-amber-50 p-2">
                                                <p className="text-xl font-bold text-amber-700">
                                                    {progress.pending}
                                                </p>
                                                <p className="text-xs text-slate-500">
                                                    Pending
                                                </p>
                                            </div>
                                        </div>

                                        <div className="mt-4">
                                            <div className="mb-2 flex justify-between text-sm">
                                                <span className="font-medium text-slate-600">
                                                    Completion
                                                </span>

                                                <span className="font-bold text-indigo-700">
                                                    {progress.percentage}%
                                                </span>
                                            </div>

                                            <div className="h-2 overflow-hidden rounded-full bg-slate-100">
                                                <div
                                                    className="h-full rounded-full bg-indigo-600 transition-all"
                                                    style={{
                                                        width: `${progress.percentage}%`,
                                                    }}
                                                />
                                            </div>
                                        </div>

                                        <p className="mt-4 text-xs font-semibold text-indigo-600">
                                            {isSelected
                                                ? "Currently selected"
                                                : "Click to view homework"}
                                        </p>
                                    </button>
                                );
                            })}
                        </div>
                    )}
                </section>

                {/* Select a child */}
                <section className="rounded-2xl bg-white p-5 shadow-sm">
                    <label
                        htmlFor="selectedChild"
                        className="mb-2 block text-sm font-semibold text-slate-700"
                    >
                        View Homework For
                    </label>

                    <select
                        id="selectedChild"
                        value={selectedChild}
                        onChange={(e) => setSelectedChild(e.target.value)}
                        className="w-full rounded-lg border border-slate-300 px-4 py-3 outline-hidden focus:border-indigo-500 sm:max-w-md"
                    >
                        <option value="all">All Children</option>

                        {children.map((child) => (
                            <option key={child._id} value={child._id}>
                                {child.name} ({child.email})
                            </option>
                        ))}
                    </select>

                    {children.length === 0 && (
                        <p className="mt-2 text-sm text-amber-600">
                            No children are linked to your account yet. Please contact the school administrator.
                        </p>
                    )}
                </section>

                {/* Homework statistics */}
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
                    <StatCard
                        title="Total Assignments"
                        value={totalHomework}
                        color="bg-indigo-50 text-indigo-700"
                    />

                    <StatCard
                        title="Pending"
                        value={pendingHomework}
                        color="bg-amber-50 text-amber-700"
                    />

                    <StatCard
                        title="Completed"
                        value={completedHomework}
                        color="bg-emerald-50 text-emerald-700"
                    />
                </div>

                {/* Homework list */}
                <section className="rounded-2xl bg-white p-4 shadow-sm sm:p-6">
                    <h2 className="mb-5 text-lg font-bold text-slate-800">
                        Your Children's Homework
                    </h2>

                    {loading ? (
                        <p className="py-8 text-center text-slate-500">
                            Loading homework...
                        </p>
                    ) : error ? (
                        <div className="rounded-lg bg-red-50 p-4 text-red-600">
                            {error}
                        </div>
                    ) : filteredAssignments.length === 0 ? (
                        <div className="rounded-lg bg-slate-50 p-8 text-center">
                            <p className="font-medium text-slate-700">
                                No homework available.
                            </p>

                            <p className="mt-2 text-sm text-slate-500">
                                Homework assigned to your linked children will appear here.
                            </p>
                        </div>
                    ) : (
                        <div className="space-y-4">
                            {filteredAssignments.map((assignment, index) => (
                                <div
                                    key={`${assignment.homeworkTitle}-${assignment.student?._id}-${index}`}
                                    className="rounded-xl border border-slate-200 p-4 transition hover:shadow-sm"
                                >
                                    <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                                        <div>
                                            <h3 className="font-semibold text-slate-800">
                                                {assignment.homeworkTitle}
                                            </h3>

                                            <p className="mt-1 text-sm text-indigo-600">
                                                {assignment.subject}
                                            </p>
                                        </div>

                                        <span
                                            className={`w-fit rounded-full px-3 py-1 text-xs font-semibold ${assignment.status === "completed"
                                                ? "bg-emerald-100 text-emerald-700"
                                                : "bg-amber-100 text-amber-700"
                                                }`}
                                        >
                                            {assignment.status === "completed"
                                                ? "Completed"
                                                : "Pending"}
                                        </span>
                                    </div>

                                    <p className="mt-3 text-sm text-slate-600">
                                        <span className="font-medium">Student:</span>{" "}
                                        {assignment.student?.name || "Linked student"}
                                    </p>

                                    <p className="mt-1 text-sm text-slate-600">
                                        <span className="font-medium">Teacher:</span>{" "}
                                        {assignment.teacher}
                                    </p>

                                    <p className="mt-1 text-sm text-slate-600">
                                        <span className="font-medium">Due date:</span>{" "}
                                        {formatDate(assignment.dueDate)}
                                    </p>
                                </div>
                            ))}
                        </div>
                    )}
                </section>
                <ParentMessages selectedChild={selectedChild} />
            </div>
        </DashboardLayout>
    );
};

// Reusable card for dashboard statistics.
const StatCard = ({ title, value, color }) => {
    return (
        <div className="rounded-2xl bg-white p-5 shadow-sm">
            <p className="text-sm font-medium text-slate-500">{title}</p>

            <div className="mt-3 flex items-center justify-between">
                <h2 className="text-3xl font-bold text-slate-800">{value}</h2>

                <span className={`rounded-lg px-3 py-2 text-sm font-semibold ${color}`}>
                    {title}
                </span>
            </div>
        </div>
    );
};

export default ParentDashboard;
