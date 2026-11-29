
import { useEffect, useState } from "react";
import api from "../services/api";

function ParentStudentLinking() {
    const [parents, setParents] = useState([]);
    const [students, setStudents] = useState([]);

    const [parentId, setParentId] = useState("");
    const [studentId, setStudentId] = useState("");

    const [loading, setLoading] = useState(true);
    const [linking, setLinking] = useState(false);

    const [error, setError] = useState("");
    const [success, setSuccess] = useState("");

    const [linkedParents, setLinkedParents] = useState([]);

    // Fetch registered parent and student accounts
    const fetchOptions = async () => {
        try {
            setLoading(true);
            setError("");

            const response = await api.get(
                "/api/admin/parent-student-options"
            );

            setParents(response.data.parents || []);
            setStudents(response.data.students || []);
        } catch (err) {
            setError(
                err.response?.data?.message ||
                "Unable to load parents and students."
            );
        } finally {
            setLoading(false);
        }
    };

    // Load accounts when the component opens
    useEffect(() => {
        fetchOptions();
        fetchLinkedParents();
    }, []);

    // Link the selected student to the selected parent
    const handleLinkStudent = async (e) => {
        e.preventDefault();

        setError("");
        setSuccess("");

        if (!parentId || !studentId) {
            setError("Please select both a parent and a student.");
            return;
        }

        try {
            setLinking(true);

            const response = await api.post(
                "/api/admin/link-student",
                {
                    parentId,
                    studentId,
                }
            );

            setSuccess(response.data.message);

            // Clear the selections after successful linking
            setParentId("");
            setStudentId("");

            // Refresh the account lists
            await fetchOptions();
            await fetchLinkedParents();
        } catch (err) {
            setError(
                err.response?.data?.message ||
                "Unable to link student to parent."
            );
        } finally {
            setLinking(false);
        }
    };

    // Fetch parents with their linked students
    const fetchLinkedParents = async () => {
        try {
            const response = await api.get(
                "/api/admin/parent-student-links"
            );

            setLinkedParents(response.data.parents || []);
        } catch (err) {
            setError(
                err.response?.data?.message ||
                "Unable to load linked students."
            );
        }
    };

    // Remove a student from a parent's linked children
    const handleUnlinkStudent = async (parentId, studentId) => {
        const confirmed = window.confirm(
            "Are you sure you want to unlink this student from the parent?"
        );

        if (!confirmed) return;

        setError("");
        setSuccess("");

        try {
            const response = await api.delete(
                "/api/admin/unlink-student",
                {
                    data: {
                        parentId,
                        studentId,
                    },
                }
            );

            setSuccess(response.data.message);

            // Refresh the displayed relationships
            await fetchLinkedParents();

            // Refresh the parent/student dropdown data
            await fetchOptions();
        } catch (err) {
            setError(
                err.response?.data?.message ||
                "Unable to unlink student."
            );
        }
    };

    return (
        <div className="mt-8 rounded-2xl bg-white p-6 shadow-sm">
            <div className="mb-6">
                <h2 className="text-xl font-bold text-slate-800">
                    Parent-Student Linking
                </h2>

                <p className="mt-1 text-sm text-slate-500">
                    Connect parent accounts with their children's student accounts.
                </p>
            </div>

            {error && (
                <div className="mb-4 rounded-lg bg-red-100 p-3 text-sm text-red-700">
                    {error}
                </div>
            )}

            {success && (
                <div className="mb-4 rounded-lg bg-green-100 p-3 text-sm text-green-700">
                    {success}
                </div>
            )}

            {loading ? (
                <p className="py-6 text-center text-slate-500">
                    Loading parent and student accounts...
                </p>
            ) : (
                <form onSubmit={handleLinkStudent}>
                    <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
                        {/* Parent selection */}
                        <div>
                            <label className="mb-2 block text-sm font-semibold text-slate-700">
                                Select Parent
                            </label>

                            <select
                                value={parentId}
                                onChange={(e) => setParentId(e.target.value)}
                                className="w-full rounded-lg border border-slate-300 px-4 py-3 outline-hidden focus:border-blue-500"
                            >
                                <option value="">Choose a parent</option>

                                {parents.map((parent) => (
                                    <option key={parent._id} value={parent._id}>
                                        {parent.name} ({parent.email})
                                    </option>
                                ))}
                            </select>

                            {parents.length === 0 && (
                                <p className="mt-2 text-xs text-amber-600">
                                    No parent accounts are registered.
                                </p>
                            )}
                        </div>

                        {/* Student selection */}
                        <div>
                            <label className="mb-2 block text-sm font-semibold text-slate-700">
                                Select Student
                            </label>

                            <select
                                value={studentId}
                                onChange={(e) => setStudentId(e.target.value)}
                                className="w-full rounded-lg border border-slate-300 px-4 py-3 outline-hidden focus:border-blue-500"
                            >
                                <option value="">Choose a student</option>

                                {students.map((student) => (
                                    <option key={student._id} value={student._id}>
                                        {student.name} ({student.email})
                                    </option>
                                ))}
                            </select>

                            {students.length === 0 && (
                                <p className="mt-2 text-xs text-amber-600">
                                    No student accounts are registered.
                                </p>
                            )}
                        </div>
                    </div>

                    <button
                        type="submit"
                        disabled={
                            linking ||
                            !parentId ||
                            !studentId ||
                            parents.length === 0 ||
                            students.length === 0
                        }
                        className="mt-6 rounded-lg bg-blue-600 px-6 py-3 font-semibold text-white transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-50"
                    >
                        {linking ? "Linking..." : "Link Student"}
                    </button>
                </form>
            )}

            {/* Display existing parent-student relationships */}
            <div className="mt-10 border-t border-slate-200 pt-6">
                <h3 className="mb-4 text-lg font-bold text-slate-800">
                    Linked Parents and Students
                </h3>

                {linkedParents.length === 0 ? (
                    <p className="text-sm text-slate-500">
                        No parent-student relationships found.
                    </p>
                ) : (
                    <div className="space-y-4">
                        {linkedParents.map((parent) => (
                            <div
                                key={parent._id}
                                className="rounded-xl border border-slate-200 p-4"
                            >
                                <h4 className="font-semibold text-slate-800">
                                    {parent.name}
                                </h4>

                                <p className="text-sm text-slate-500">
                                    {parent.email}
                                </p>

                                <div className="mt-3">
                                    <p className="mb-2 text-sm font-semibold text-slate-700">
                                        Linked Children:
                                    </p>

                                    {parent.children.length === 0 ? (
                                        <p className="text-sm text-amber-600">
                                            No students linked yet.
                                        </p>
                                    ) : (
                                        <div className="flex flex-wrap gap-2">
                                            {parent.children.map((student) => (
                                                <div
                                                    key={student._id}
                                                    className="flex items-center gap-2 rounded-lg bg-blue-50 px-3 py-2"
                                                >
                                                    <div>
                                                        <p className="text-sm font-semibold text-blue-800">
                                                            {student.name}
                                                        </p>

                                                        <p className="text-xs text-blue-600">
                                                            {student.email}
                                                        </p>
                                                    </div>

                                                    <button
                                                        type="button"
                                                        onClick={() =>
                                                            handleUnlinkStudent(parent._id, student._id)
                                                        }
                                                        className="ml-2 rounded-md bg-red-100 px-2 py-1 text-xs font-semibold text-red-700 hover:bg-red-200"
                                                    >
                                                        Unlink
                                                    </button>
                                                </div>
                                            ))}
                                        </div>
                                    )}
                                </div>
                            </div>
                        ))}
                    </div>
                )}
            </div>
        </div>
    );
}

export default ParentStudentLinking;
