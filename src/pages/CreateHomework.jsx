
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import DashboardLayout from "../components/DashboardLayout";
import api from "../services/api";

function CreateHomework() {
    const navigate = useNavigate();

    // Store the available students.
    const [students, setStudents] = useState([]);

    // Store the homework form values.
    const [formData, setFormData] = useState({
        title: "",
        subject: "",
        description: "",
        dueDate: "",
    });

    // Store selected student IDs.
    const [studentIds, setStudentIds] = useState([]);

    // Manage loading, submission, and feedback.
    const [loadingStudents, setLoadingStudents] = useState(true);
    const [submitting, setSubmitting] = useState(false);
    const [error, setError] = useState("");
    const [success, setSuccess] = useState("");

    // Fetch all students when the page loads.
    useEffect(() => {
        const fetchStudents = async () => {
            try {
                const response = await api.get("/api/users/students");
                setStudents(response.data.students);
            } catch (err) {
                setError(
                    err.response?.data?.message || "Unable to load students."
                );
            } finally {
                setLoadingStudents(false);
            }
        };

        fetchStudents();
    }, []);

    // Update form fields when the teacher types.
    const handleChange = (event) => {
        const { name, value } = event.target;

        setFormData((previous) => ({
            ...previous,
            [name]: value,
        }));
    };

    // Add or remove a student from the assignment list.
    const handleStudentSelection = (studentId) => {
        setStudentIds((previous) =>
            previous.includes(studentId)
                ? previous.filter((id) => id !== studentId)
                : [...previous, studentId]
        );
    };

    // Submit homework to the backend.
    const handleSubmit = async (event) => {
        event.preventDefault();

        setError("");
        setSuccess("");

        if (studentIds.length === 0) {
            setError("Please select at least one student.");
            return;
        }

        if (new Date(formData.dueDate) <= new Date()) {
            setError("Please select a future due date and time.");
            return;
        }

        try {
            setSubmitting(true);
            const response = await api.post("/api/homework", {...formData, studentIds,});

            if (response.data.success) {
                alert("Homework created successfully!");
                navigate("/dashboard");
            }

            setSuccess("Homework assigned successfully!");

            setFormData({
                title: "",
                subject: "",
                description: "",
                dueDate: "",
            });

            setStudentIds([]);
        } catch (err) {
            setError(
                err.response?.data?.message ||
                "Unable to create homework."
            );
        } finally {
            setSubmitting(false);
        }
    };

    return (
        <DashboardLayout title="Create Homework">
            <div className="mx-auto max-w-4xl">
                <div className="mb-6">
                    <h2 className="text-2xl font-bold text-slate-800">
                        Create New Homework
                    </h2>

                    <p className="mt-2 text-slate-500">
                        Add homework details and assign it to your students.
                    </p>
                </div>

                <form
                    onSubmit={handleSubmit}
                    className="space-y-6 rounded-xl bg-white p-6 shadow-sm sm:p-8"
                >
                    {error && (
                        <div className="rounded-lg bg-red-50 p-3 text-sm text-red-600">
                            {error}
                        </div>
                    )}

                    {success && (
                        <div className="rounded-lg bg-green-50 p-3 text-sm text-green-700">
                            {success}
                        </div>
                    )}

                    {/* Homework title */}
                    <div>
                        <label className="mb-2 block font-semibold text-slate-700">
                            Homework Title
                        </label>

                        <input
                            type="text"
                            name="title"
                            value={formData.title}
                            onChange={handleChange}
                            placeholder="Enter homework title"
                            required
                            className="w-full rounded-lg border border-slate-200 px-4 py-3 outline-hidden focus:border-indigo-500"
                        />
                    </div>

                    {/* Subject */}
                    <div>
                        <label className="mb-2 block font-semibold text-slate-700">
                            Subject
                        </label>

                        <input
                            type="text"
                            name="subject"
                            value={formData.subject}
                            onChange={handleChange}
                            placeholder="Enter subject"
                            required
                            className="w-full rounded-lg border border-slate-200 px-4 py-3 outline-hidden focus:border-indigo-500"
                        />
                    </div>

                    {/* Description */}
                    <div>
                        <label className="mb-2 block font-semibold text-slate-700">
                            Description
                        </label>

                        <textarea
                            name="description"
                            value={formData.description}
                            onChange={handleChange}
                            placeholder="Write homework instructions..."
                            rows="5"
                            required
                            className="w-full resize-y rounded-lg border border-slate-200 px-4 py-3 outline-hidden focus:border-indigo-500"
                        />
                    </div>

                    {/* Due date and time */}
                    <div>
                        <label className="mb-2 block font-semibold text-slate-700">
                            Due Date and Time
                        </label>

                        <input
                            type="datetime-local"
                            name="dueDate"
                            value={formData.dueDate}
                            onChange={handleChange}
                            min={new Date(Date.now() - new Date().getTimezoneOffset() * 60000)
                                .toISOString()
                                .slice(0, 16)}
                            required
                            className="w-full rounded-lg border border-slate-200 px-4 py-3 outline-hidden focus:border-indigo-500"
                        />
                    </div>

                    {/* Student selection */}
                    <div>
                        <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
                            <label className="font-semibold text-slate-700">
                                Assign to Students
                            </label>

                            <span className="text-sm text-indigo-600">
                                {studentIds.length} selected
                            </span>
                        </div>

                        <div className="max-h-64 space-y-2 overflow-y-auto rounded-lg border border-slate-200 p-4">
                            {loadingStudents && (
                                <p className="text-sm text-slate-500">
                                    Loading students...
                                </p>
                            )}

                            {!loadingStudents && students.length === 0 && (
                                <p className="text-sm text-slate-500">
                                    No student accounts found.
                                </p>
                            )}

                            {students.map((student) => (
                                <label
                                    key={student._id}
                                    className="flex cursor-pointer items-center gap-3 rounded-lg p-3 hover:bg-slate-50"
                                >
                                    <input
                                        type="checkbox"
                                        checked={studentIds.includes(student._id)}
                                        onChange={() =>
                                            handleStudentSelection(student._id)
                                        }
                                        className="h-4 w-4 accent-indigo-600"
                                    />

                                    <div>
                                        <p className="font-medium text-slate-700">
                                            {student.name}
                                        </p>

                                        <p className="text-xs text-slate-400">
                                            {student.email}
                                        </p>
                                    </div>
                                </label>
                            ))}
                        </div>
                    </div>

                    {/* Form buttons */}
                    <div className="flex flex-wrap gap-3">
                        <button
                            type="submit"
                            disabled={
                                submitting ||
                                loadingStudents ||
                                students.length === 0
                            }
                            className="flex-1 rounded-lg bg-indigo-600 px-5 py-3 font-semibold text-white transition hover:bg-indigo-700 disabled:cursor-not-allowed disabled:opacity-50"
                        >
                            {submitting ? "Assigning..." : "Create Homework"}
                        </button>

                        <button
                            type="button"
                            onClick={() => navigate("/dashboard")}
                            className="rounded-lg border border-slate-200 px-5 py-3 font-semibold text-slate-600 hover:bg-slate-50"
                        >
                            Cancel
                        </button>
                    </div>
                </form>
            </div>
        </DashboardLayout>
    );
}

export default CreateHomework;
