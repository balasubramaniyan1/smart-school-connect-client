
import { useEffect, useState } from "react";
import DashboardLayout from "../components/DashboardLayout";
import api from "../services/api";
import { useNavigate } from "react-router-dom";

function SentMessages() {
    const [messages, setMessages] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    const navigate = useNavigate();

    // Fetch messages sent by the logged-in teacher.
    const fetchSentMessages = async () => {
        try {
            setLoading(true);
            setError("");

            const response = await api.get("/api/messages/teacher");

            setMessages(response.data.messages || []);
        } catch (err) {
            setError(
                err.response?.data?.message ||
                "Unable to load sent messages."
            );
        } finally {
            setLoading(false);
        }
    };

    // Load messages when the page opens.
    useEffect(() => {
        fetchSentMessages();
    }, []);

    // Format the message date and time.
    const formatDate = (date) => {
        if (!date) return "Date unavailable";

        return new Date(date).toLocaleString("en-IN", {
            day: "2-digit",
            month: "short",
            year: "numeric",
            hour: "2-digit",
            minute: "2-digit",
        });
    };

    return (
        <DashboardLayout title="Sent Messages">
            <div className="space-y-6">

                {/* Page heading */}
                <div className="flex flex-wrap items-center justify-between gap-4">
                    <div>
                        <h2 className="text-2xl font-bold text-slate-800">
                            Sent Messages
                        </h2>

                        <p className="mt-2 text-slate-500">
                            View messages sent to parents and check their read status.
                        </p>
                    </div>

                    <div className="flex flex-wrap gap-3">
                        <button
                            onClick={() => navigate("/teacher/send-message")}
                            className="rounded-lg bg-indigo-600 px-5 py-3 font-semibold text-white hover:bg-indigo-700"
                        >
                            + Send Message
                        </button>

                        <button
                            onClick={fetchSentMessages}
                            disabled={loading}
                            className="rounded-lg bg-slate-700 px-5 py-3 font-semibold text-white hover:bg-slate-800 disabled:opacity-50"
                        >
                            {loading ? "Refreshing..." : "Refresh"}
                        </button>
                    </div>
                </div>

                {/* Message count */}
                {!loading && !error && (
                    <div className="rounded-xl bg-white p-5 shadow-sm">
                        <p className="text-sm text-slate-500">
                            Total Messages Sent
                        </p>

                        <h3 className="mt-1 text-3xl font-bold text-indigo-600">
                            {messages.length}
                        </h3>
                    </div>
                )}

                {/* Loading state */}
                {loading && (
                    <div className="rounded-xl bg-white p-8 text-center shadow-sm">
                        <p className="font-medium text-indigo-600">
                            Loading sent messages...
                        </p>
                    </div>
                )}

                {/* Error state */}
                {!loading && error && (
                    <div className="rounded-lg bg-red-50 p-4 text-red-600">
                        {error}
                    </div>
                )}

                {/* Empty state */}
                {!loading && !error && messages.length === 0 && (
                    <div className="rounded-xl bg-white p-10 text-center shadow-sm">
                        <h3 className="text-lg font-bold text-slate-700">
                            No messages sent yet
                        </h3>

                        <p className="mt-2 text-slate-500">
                            Messages you send to parents will appear here.
                        </p>

                        <button
                            onClick={() => navigate("/teacher/send-message")}
                            className="mt-5 rounded-lg bg-indigo-600 px-5 py-3 font-semibold text-white hover:bg-indigo-700"
                        >
                            Send Your First Message
                        </button>
                    </div>
                )}

                {/* Sent message cards */}
                {!loading && !error && messages.length > 0 && (
                    <div className="grid grid-cols-1 gap-5 xl:grid-cols-2">
                        {messages.map((item) => (
                            <div
                                key={item._id}
                                className="rounded-xl bg-white p-6 shadow-sm"
                            >
                                {/* Parent and read status */}
                                <div className="flex flex-wrap items-start justify-between gap-3">
                                    <div>
                                        <h3 className="text-lg font-bold text-slate-800">
                                            {item.recipient?.name || "Unknown Parent"}
                                        </h3>

                                        <p className="mt-1 text-sm text-slate-500">
                                            {item.recipient?.email || "Email unavailable"}
                                        </p>
                                    </div>

                                    <span
                                        className={`rounded-full px-3 py-1 text-xs font-semibold ${item.isRead
                                                ? "bg-green-100 text-green-700"
                                                : "bg-orange-100 text-orange-700"
                                            }`}
                                    >
                                        {item.isRead ? "Read" : "Unread"}
                                    </span>
                                </div>

                                {/* Student details */}
                                <div className="mt-5 rounded-lg bg-slate-50 p-4">
                                    <p className="text-xs font-semibold uppercase tracking-wide text-slate-400">
                                        Student
                                    </p>

                                    <p className="mt-1 font-semibold text-slate-700">
                                        {item.student?.name || "Unknown Student"}
                                    </p>

                                    <p className="text-sm text-slate-500">
                                        {item.student?.email || ""}
                                    </p>
                                </div>

                                {/* Message subject */}
                                <div className="mt-5">
                                    <p className="text-xs font-semibold uppercase tracking-wide text-slate-400">
                                        Subject
                                    </p>

                                    <h4 className="mt-1 font-bold text-slate-800">
                                        {item.subject}
                                    </h4>
                                </div>

                                {/* Message content */}
                                <div className="mt-4">
                                    <p className="text-xs font-semibold uppercase tracking-wide text-slate-400">
                                        Message
                                    </p>

                                    <p className="mt-2 whitespace-pre-wrap wrap-break-word text-sm leading-6 text-slate-600">
                                        {item.message}
                                    </p>
                                </div>

                                {/* Sent date and time */}
                                <div className="mt-5 border-t border-slate-100 pt-4">
                                    <p className="text-xs text-slate-400">
                                        Sent on
                                    </p>

                                    <p className="mt-1 text-sm font-medium text-slate-600">
                                        {formatDate(item.createdAt)}
                                    </p>
                                </div>
                            </div>
                        ))}
                    </div>
                )}
            </div>
        </DashboardLayout>
    );
}

export default SentMessages;
