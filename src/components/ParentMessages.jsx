
import { useEffect, useState } from "react";
import api from "../services/api";

const ParentMessages = ({ selectedChild = "all" }) => {
    const [messages, setMessages] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    // Store the ID of the message currently being opened.
    const [openingId, setOpeningId] = useState(null);

    // Store IDs of messages currently expanded.
    const [expandedMessages, setExpandedMessages] = useState([]);

    // Fetch messages addressed to the logged-in parent.
    const fetchMessages = async () => {
        try {
            setLoading(true);
            setError("");

            const response = await api.get("/api/messages/parent");

            setMessages(response.data.messages || []);
        } catch (err) {
            setError(
                err.response?.data?.message ||
                "Unable to load messages."
            );
        } finally {
            setLoading(false);
        }
    };

    // Load messages when the component first opens.
    useEffect(() => {
        fetchMessages();
    }, []);

    // Filter messages based on the selected child.
    const filteredMessages =
        selectedChild === "all"
            ? messages
            : messages.filter(
                (item) => item.student?._id === selectedChild
            );

    // Open a message and mark it as read if necessary.
    const handleOpenMessage = async (messageId, isRead) => {
        // Prevent duplicate requests.
        if (openingId) return;

        setOpeningId(messageId);
        setError("");

        try {
            if (!isRead) {
                const response = await api.patch(
                    `/api/messages/${messageId}/read`
                );

                // Update the message using the backend response.
                setMessages((previousMessages) =>
                    previousMessages.map((item) =>
                        item._id === messageId
                            ? {
                                ...item,
                                ...response.data.data,
                                isRead: true,
                            }
                            : item
                    )
                );
            }

            // Expand the message after opening it.
            setExpandedMessages((previous) =>
                previous.includes(messageId)
                    ? previous
                    : [...previous, messageId]
            );

        } catch (err) {
            setError(
                err.response?.data?.message ||
                "Unable to open message. Please try again."
            );
        } finally {
            setOpeningId(null);
        }
    };

    // Close or expand an already opened message.
    const toggleMessage = (messageId) => {
        setExpandedMessages((previous) =>
            previous.includes(messageId)
                ? previous.filter((id) => id !== messageId)
                : [...previous, messageId]
        );
    };

    // Format the message creation date.
    const formatDate = (date) => {
        if (!date) return "";

        return new Date(date).toLocaleString("en-IN", {
            day: "numeric",
            month: "short",
            year: "numeric",
            hour: "2-digit",
            minute: "2-digit",
        });
    };

    // Count unread messages for the selected child.
    const unreadCount = filteredMessages.filter(
        (item) => !item.isRead
    ).length;

    return (
        <section className="rounded-2xl bg-white p-4 shadow-sm sm:p-6">

            {/* Section heading */}
            <div className="mb-5 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                <div>
                    <h2 className="text-lg font-bold text-slate-800">
                        Teacher Messages
                    </h2>

                    <p className="mt-1 text-sm text-slate-500">
                        {unreadCount} unread message(s)
                    </p>
                </div>

                <button
                    onClick={fetchMessages}
                    disabled={loading}
                    className="rounded-lg border border-slate-300 px-4 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-50 disabled:opacity-50"
                >
                    {loading ? "Loading..." : "Refresh Inbox"}
                </button>
            </div>

            {/* Error message */}
            {error && (
                <div className="mb-4 rounded-lg bg-red-50 p-3 text-sm text-red-600">
                    {error}
                </div>
            )}

            {/* Loading state */}
            {loading ? (
                <p className="py-8 text-center text-slate-500">
                    Loading messages...
                </p>

            ) : filteredMessages.length === 0 ? (

                /* Empty state */
                <div className="rounded-lg bg-slate-50 p-8 text-center">
                    <p className="font-medium text-slate-700">
                        No messages available.
                    </p>

                    <p className="mt-1 text-sm text-slate-500">
                        Messages from your child's teachers will appear here.
                    </p>
                </div>

            ) : (

                /* Message list */
                <div className="space-y-4">
                    {filteredMessages.map((item) => {
                        const isExpanded = expandedMessages.includes(item._id);

                        return (
                            <article
                                key={item._id}
                                className={`rounded-xl border p-4 transition ${item.isRead
                                        ? "border-slate-200 bg-white"
                                        : "border-indigo-200 bg-indigo-50/50"
                                    }`}
                            >
                                {/* Message header */}
                                <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                                    <div>
                                        <div className="flex flex-wrap items-center gap-2">
                                            <h3 className="font-semibold text-slate-800">
                                                {item.subject}
                                            </h3>

                                            <span
                                                className={`rounded-full px-2 py-1 text-xs font-semibold ${item.isRead
                                                        ? "bg-green-100 text-green-700"
                                                        : "bg-indigo-100 text-indigo-700"
                                                    }`}
                                            >
                                                {item.isRead ? "Read" : "Unread"}
                                            </span>
                                        </div>

                                        <p className="mt-2 text-sm text-slate-600">
                                            From: {item.sender?.name || "Teacher"}
                                        </p>

                                        <p className="mt-1 text-sm text-slate-600">
                                            Student: {item.student?.name || "Student"}
                                        </p>
                                    </div>

                                    <span className="text-xs text-slate-500">
                                        {formatDate(item.createdAt)}
                                    </span>
                                </div>

                                {/* Open / Close message button */}
                                <button
                                    type="button"
                                    disabled={openingId === item._id}
                                    onClick={() =>
                                        isExpanded
                                            ? toggleMessage(item._id)
                                            : handleOpenMessage(item._id, item.isRead)
                                    }
                                    className="mt-4 rounded-lg bg-indigo-600 px-4 py-2 text-sm font-semibold text-white hover:bg-indigo-700 disabled:opacity-50"
                                >
                                    {openingId === item._id
                                        ? "Opening..."
                                        : isExpanded
                                            ? "Close Message"
                                            : "Open Message"}
                                </button>

                                {/* Expanded message content */}
                                {isExpanded && (
                                    <div className="mt-4 rounded-lg border border-slate-200 bg-white p-4">
                                        <p className="mb-2 text-xs font-semibold uppercase tracking-wide text-slate-400">
                                            Message Content
                                        </p>

                                        <div className="whitespace-pre-wrap wrap-break-word text-sm leading-6 text-slate-700">
                                            {item.message}
                                        </div>

                                        <p className="mt-4 text-xs font-semibold text-green-600">
                                            {item.isRead
                                                ? "You have read this message."
                                                : "Message not yet marked as read."}
                                        </p>
                                    </div>
                                )}
                            </article>
                        );
                    })}
                </div>
            )}
        </section>
    );
};

export default ParentMessages;
