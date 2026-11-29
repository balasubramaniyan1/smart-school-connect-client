
import { useEffect, useState } from "react";
import DashboardLayout from "../components/DashboardLayout";
import ParentStudentLinking from "../components/ParentStudentLinking";
import api from "../services/api";

const AdminDashboard = () => {
    const [teachers, setTeachers] = useState([]);

    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");

    const [loading, setLoading] = useState(true);
    const [creating, setCreating] = useState(false);
    const [updatingTeacher, setUpdatingTeacher] = useState("");

    const [error, setError] = useState("");
    const [success, setSuccess] = useState("");

    // Fetch all teacher accounts from the backend.
    const fetchTeachers = async () => {
        try {
            setLoading(true);
            setError("");

            const response = await api.get("/api/admin/teachers");

            setTeachers(response.data.teachers || []);
        } catch (err) {
            setError(
                err.response?.data?.message || "Unable to load teachers."
            );
        } finally {
            setLoading(false);
        }
    };

    // Load teachers when the admin dashboard opens.
    useEffect(() => {
        fetchTeachers();
    }, []);

    // Create a new teacher account.
    const handleCreateTeacher = async (event) => {
        event.preventDefault();

        setError("");
        setSuccess("");

        if (!name.trim() || !email.trim() || !password) {
            setError("Please fill in all fields.");
            return;
        }

        if (password.length < 8) {
            setError("Password must contain at least 8 characters.");
            return;
        }

        try {
            setCreating(true);

            const response = await api.post("/api/admin/teachers", {
                name: name.trim(),
                email: email.trim().toLowerCase(),
                password,
            });

            setSuccess(response.data.message);

            // Clear the form after successful account creation.
            setName("");
            setEmail("");
            setPassword("");

            // Refresh teacher list.
            await fetchTeachers();
        } catch (err) {
            setError(
                err.response?.data?.message ||
                "Unable to create teacher account."
            );
        } finally {
            setCreating(false);
        }
    };

    // Activate or deactivate a teacher account.
    const handleTeacherStatus = async (teacherId, currentStatus) => {
        try {
            setError("");
            setSuccess("");
            setUpdatingTeacher(teacherId);

            const response = await api.patch(
                `/api/admin/teachers/${teacherId}/status`,
                {
                    isActive: !currentStatus,
                }
            );

            setSuccess(response.data.message);

            // Refresh teacher list after status update.
            await fetchTeachers();
        } catch (err) {
            setError(
                err.response?.data?.message ||
                "Unable to update teacher status."
            );
        } finally {
            setUpdatingTeacher("");
        }
    };

    // Format teacher registration date.
    const formatDate = (date) => {
        if (!date) return "Not available";

        return new Date(date).toLocaleDateString("en-IN", {
            day: "numeric",
            month: "short",
            year: "numeric",
        });
    };

    return (
        <DashboardLayout>
            <div className="space-y-8">

                {/* Dashboard heading */}
                <div>
                    <h1 className="text-2xl font-bold text-slate-800">
                        Admin Dashboard
                    </h1>

                    <p className="mt-2 text-sm text-slate-500">
                        Manage teacher accounts in Smart School Connect.
                    </p>
                </div>

                {/* Teacher statistics */}
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">

                    <div className="rounded-2xl bg-white p-6 shadow-sm">
                        <p className="text-sm font-medium text-slate-500">
                            Total Teachers
                        </p>

                        <h2 className="mt-3 text-3xl font-bold text-indigo-600">
                            {loading ? "..." : teachers.length}
                        </h2>

                        <p className="mt-2 text-xs text-slate-400">
                            Registered teacher accounts
                        </p>
                    </div>

                    <div className="rounded-2xl bg-white p-6 shadow-sm">
                        <p className="text-sm font-medium text-slate-500">
                            Active Teachers
                        </p>

                        <h2 className="mt-3 text-3xl font-bold text-emerald-600">
                            {loading
                                ? "..."
                                : teachers.filter(
                                    (teacher) => teacher.isActive !== false
                                ).length}
                        </h2>

                        <p className="mt-2 text-xs text-slate-400">
                            Currently active teacher accounts
                        </p>
                    </div>
                </div>

                {/* Success and error messages */}
                {error && (
                    <div className="rounded-lg bg-red-50 p-3 text-sm text-red-600">
                        {error}
                    </div>
                )}

                {success && (
                    <div className="rounded-lg bg-emerald-50 p-3 text-sm text-emerald-700">
                        {success}
                    </div>
                )}

                {/* Create teacher form */}
                <section className="rounded-2xl bg-white p-5 shadow-sm sm:p-7">

                    <div className="mb-6">
                        <h2 className="text-lg font-bold text-slate-800">
                            Create Teacher Account
                        </h2>

                        <p className="mt-1 text-sm text-slate-500">
                            Enter the teacher's details to create a new account.
                        </p>
                    </div>

                    <form onSubmit={handleCreateTeacher} className="space-y-5">

                        <div>
                            <label className="mb-2 block text-sm font-semibold text-slate-700">
                                Teacher Name
                            </label>

                            <input
                                type="text"
                                value={name}
                                onChange={(event) => setName(event.target.value)}
                                placeholder="Enter teacher name"
                                required
                                className="w-full rounded-lg border border-slate-300 px-4 py-3 outline-hidden focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100"
                            />
                        </div>

                        <div>
                            <label className="mb-2 block text-sm font-semibold text-slate-700">
                                Email Address
                            </label>

                            <input
                                type="email"
                                value={email}
                                onChange={(event) => setEmail(event.target.value)}
                                placeholder="teacher@example.com"
                                required
                                className="w-full rounded-lg border border-slate-300 px-4 py-3 outline-hidden focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100"
                            />
                        </div>

                        <div>
                            <label className="mb-2 block text-sm font-semibold text-slate-700">
                                Temporary Password
                            </label>

                            <input
                                type="password"
                                value={password}
                                onChange={(event) => setPassword(event.target.value)}
                                placeholder="Minimum 8 characters"
                                minLength={8}
                                required
                                className="w-full rounded-lg border border-slate-300 px-4 py-3 outline-hidden focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100"
                            />

                            <p className="mt-2 text-xs text-slate-400">
                                Share the temporary password securely with the teacher.
                            </p>
                        </div>

                        <button
                            type="submit"
                            disabled={creating}
                            className="w-full rounded-lg bg-indigo-600 px-6 py-3 font-semibold text-white transition hover:bg-indigo-700 disabled:cursor-not-allowed disabled:opacity-50 sm:w-auto"
                        >
                            {creating ? "Creating Account..." : "+ Create Teacher"}
                        </button>

                    </form>
                </section>

                {/* Parent and student linking */}
                <ParentStudentLinking />

                {/* Registered teachers */}
                <section className="rounded-2xl bg-white p-5 shadow-sm sm:p-7">

                    <div className="mb-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">

                        <div>
                            <h2 className="text-lg font-bold text-slate-800">
                                Registered Teachers
                            </h2>

                            <p className="mt-1 text-sm text-slate-500">
                                View and manage all teacher accounts.
                            </p>
                        </div>

                        <button
                            type="button"
                            onClick={fetchTeachers}
                            disabled={loading}
                            className="rounded-lg border border-slate-300 px-4 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-50 disabled:opacity-50"
                        >
                            {loading ? "Loading..." : "Refresh"}
                        </button>
                    </div>

                    {loading ? (
                        <p className="py-8 text-center text-slate-500">
                            Loading teachers...
                        </p>
                    ) : error && teachers.length === 0 ? (
                        <p className="py-8 text-center text-red-500">
                            {error}
                        </p>
                    ) : teachers.length === 0 ? (
                        <p className="rounded-lg bg-slate-50 p-8 text-center text-slate-500">
                            No teachers registered yet.
                        </p>
                    ) : (
                        <div className="overflow-x-auto">

                            <table
                                className="w-full text-left"
                                style={{ minWidth: "850px" }}
                            >
                                <thead>
                                    <tr className="border-b border-slate-200 text-sm text-slate-500">
                                        <th className="px-4 py-3 font-semibold">Teacher</th>
                                        <th className="px-4 py-3 font-semibold">Email</th>
                                        <th className="px-4 py-3 font-semibold">Role</th>
                                        <th className="px-4 py-3 font-semibold">Joined</th>
                                        <th className="px-4 py-3 font-semibold">Status</th>
                                        <th className="px-4 py-3 font-semibold">Action</th>
                                    </tr>
                                </thead>

                                <tbody>
                                    {teachers.map((teacher) => (
                                        <tr
                                            key={teacher._id}
                                            className="border-b border-slate-100 last:border-0 hover:bg-slate-50"
                                        >
                                            <td className="px-4 py-4 font-medium text-slate-800">
                                                {teacher.name}
                                            </td>

                                            <td className="px-4 py-4 text-sm text-slate-600">
                                                {teacher.email}
                                            </td>

                                            <td className="px-4 py-4">
                                                <span className="rounded-full bg-indigo-50 px-3 py-1 text-xs font-semibold text-indigo-700">
                                                    Teacher
                                                </span>
                                            </td>

                                            <td className="px-4 py-4 text-sm text-slate-500">
                                                {formatDate(teacher.createdAt)}
                                            </td>

                                            {/* Teacher account status */}
                                            <td className="px-4 py-4">
                                                <span
                                                    className={`rounded-full px-3 py-1 text-xs font-semibold ${teacher.isActive === false
                                                            ? "bg-red-100 text-red-700"
                                                            : "bg-emerald-100 text-emerald-700"
                                                        }`}
                                                >
                                                    {teacher.isActive === false
                                                        ? "Inactive"
                                                        : "Active"}
                                                </span>
                                            </td>

                                            {/* Activate or deactivate button */}
                                            <td className="px-4 py-4">
                                                <button
                                                    type="button"
                                                    disabled={updatingTeacher === teacher._id}
                                                    onClick={() =>
                                                        handleTeacherStatus(
                                                            teacher._id,
                                                            teacher.isActive !== false
                                                        )
                                                    }
                                                    className={`rounded-lg px-3 py-2 text-xs font-semibold text-white disabled:cursor-not-allowed disabled:opacity-50 ${teacher.isActive === false
                                                            ? "bg-emerald-600 hover:bg-emerald-700"
                                                            : "bg-red-600 hover:bg-red-700"
                                                        }`}
                                                >
                                                    {updatingTeacher === teacher._id
                                                        ? "Updating..."
                                                        : teacher.isActive === false
                                                            ? "Activate"
                                                            : "Deactivate"}
                                                </button>
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>

                        </div>
                    )}
                </section>

            </div>
        </DashboardLayout>
    );
};

export default AdminDashboard;
