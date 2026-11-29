
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import DashboardLayout from "../components/DashboardLayout";
import AIAssistant from "../components/AIAssistant";
import api from "../services/api";

const SendMessage = () => {
    const navigate = useNavigate();

    const [students, setStudents] = useState([]);
    const [parents, setParents] = useState([]);

    const [studentId, setStudentId] = useState("");
    const [parentId, setParentId] = useState("");
    const [subject, setSubject] = useState("");
    const [message, setMessage] = useState("");

    const [loadingStudents, setLoadingStudents] = useState(true);
    const [loadingParents, setLoadingParents] = useState(false);
    const [sending, setSending] = useState(false);

    const [error, setError] = useState("");
    const [success, setSuccess] = useState("");

    // Load all students when the teacher opens this page.
    useEffect(() => {
        const fetchStudents = async () => {
            try {
                const response = await api.get("/api/users/students");
                setStudents(response.data.students || []);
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

    // Load parents linked to the selected student.
    const handleStudentChange = async (selectedStudentId) => {
        setStudentId(selectedStudentId);
        setParentId("");
        setParents([]);
        setError("");
        setSuccess("");

        if (!selectedStudentId) return;

        try {
            setLoadingParents(true);

            const response = await api.get(
                `/api/users/parents?studentId=${selectedStudentId}`
            );

            setParents(response.data.parents || []);
        } catch (err) {
            setError(
                err.response?.data?.message ||
                "Unable to load linked parents."
            );
        } finally {
            setLoadingParents(false);
        }
    };

    // Send the message to the selected linked parent.
    const handleSubmit = async (event) => {
        event.preventDefault();

        setError("");
        setSuccess("");

        if (!studentId || !parentId || !subject.trim() || !message.trim()) {
            setError("Please complete all fields.");
            return;
        }

        try {
            setSending(true);

            const response = await api.post("/api/messages", {
                studentId,
                parentId,
                subject: subject.trim(),
                message: message.trim(),
            });

            if (response.data.success) {
                alert("Message sent successfully!");
                navigate("/dashboard");
                return;
            }

            setSuccess("Message sent successfully!");
            setSubject("");
            setMessage("");
        } catch (err) {
            setError(
                err.response?.data?.message || "Unable to send message."
            );
        } finally {
            setSending(false);
        }
    };

    return (
        <DashboardLayout>
            <div className="mx-auto w-full max-w-4xl space-y-6">

                <div>
                    <h1 className="text-2xl font-bold text-slate-800">
                        Send Parent Message
                    </h1>

                    <p className="mt-2 text-sm text-slate-500">
                        Send a student update to their linked parent.
                    </p>
                </div>

                {/* AI Assistant connected to the message field */}
                <AIAssistant
                    currentMessage={message}
                    onUseResult={(generatedText) => {
                        setMessage(generatedText);
                        setError("");
                        setSuccess("");
                    }}
                />

                <form
                    onSubmit={handleSubmit}
                    className="space-y-5 rounded-2xl bg-white p-5 shadow-sm sm:p-8"
                >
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

                    {/* Student selection */}
                    <div>
                        <label className="mb-2 block text-sm font-semibold text-slate-700">
                            Select Student
                        </label>

                        <select
                            value={studentId}
                            onChange={(event) =>
                                handleStudentChange(event.target.value)
                            }
                            disabled={loadingStudents}
                            className="w-full rounded-lg border border-slate-300 px-4 py-3 outline-hidden focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100"
                        >
                            <option value="">
                                {loadingStudents
                                    ? "Loading students..."
                                    : "Choose a student"}
                            </option>

                            {students.map((student) => (
                                <option key={student._id} value={student._id}>
                                    {student.name} ({student.email})
                                </option>
                            ))}
                        </select>
                    </div>

                    {/* Linked parent selection */}
                    <div>
                        <label className="mb-2 block text-sm font-semibold text-slate-700">
                            Select Parent
                        </label>

                        <select
                            value={parentId}
                            onChange={(event) => setParentId(event.target.value)}
                            disabled={!studentId || loadingParents}
                            className="w-full rounded-lg border border-slate-300 px-4 py-3 outline-hidden focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100 disabled:bg-slate-100"
                        >
                            <option value="">
                                {!studentId
                                    ? "Select a student first"
                                    : loadingParents
                                        ? "Loading linked parents..."
                                        : parents.length === 0
                                            ? "No linked parents found"
                                            : "Choose a parent"}
                            </option>

                            {parents.map((parent) => (
                                <option key={parent._id} value={parent._id}>
                                    {parent.name} ({parent.email})
                                </option>
                            ))}
                        </select>
                    </div>

                    {/* Message subject */}
                    <div>
                        <label className="mb-2 block text-sm font-semibold text-slate-700">
                            Subject
                        </label>

                        <input
                            type="text"
                            value={subject}
                            onChange={(event) => setSubject(event.target.value)}
                            placeholder="Example: Homework Update"
                            maxLength={150}
                            className="w-full rounded-lg border border-slate-300 px-4 py-3 outline-hidden focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100"
                        />
                    </div>

                    {/* Message body */}
                    <div>
                        <label className="mb-2 block text-sm font-semibold text-slate-700">
                            Message
                        </label>

                        <textarea
                            value={message}
                            onChange={(event) => setMessage(event.target.value)}
                            placeholder="Write your message to the parent..."
                            rows={6}
                            maxLength={5000}
                            className="w-full resize-y rounded-lg border border-slate-300 px-4 py-3 outline-hidden focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100"
                        />

                        <p className="mt-1 text-right text-xs text-slate-400">
                            {message.length}/5000 characters
                        </p>
                    </div>

                    {/* Form actions */}
                    <div className="flex flex-col gap-3 sm:flex-row">
                        <button
                            type="submit"
                            disabled={sending || parents.length === 0}
                            className="rounded-lg bg-indigo-600 px-6 py-3 font-semibold text-white transition hover:bg-indigo-700 disabled:cursor-not-allowed disabled:opacity-50"
                        >
                            {sending ? "Sending..." : "Send Message"}
                        </button>

                        <button
                            type="button"
                            onClick={() => navigate("/dashboard")}
                            className="rounded-lg border border-slate-300 px-6 py-3 font-semibold text-slate-700 hover:bg-slate-50"
                        >
                            Back to Dashboard
                        </button>
                    </div>
                </form>
            </div>
        </DashboardLayout>
    );
};

export default SendMessage;
