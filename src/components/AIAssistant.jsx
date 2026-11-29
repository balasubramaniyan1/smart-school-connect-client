
import { useEffect, useState } from "react";
import api from "../services/api";

function AIAssistant({ onUseResult, currentMessage }) {
    // Store the selected AI action.
    const [mode, setMode] = useState("draft");

    // Store the selected AI provider.
    const [provider, setProvider] = useState("nvidia");

    // Store the selected writing tone.
    const [tone, setTone] = useState("professional");

    // Store the user's input.
    const [topic, setTopic] = useState("");
    const [message, setMessage] = useState("");
    const [conversation, setConversation] = useState("");

    // Store the generated AI response.
    const [result, setResult] = useState("");

    // Store loading and error information.
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");
    const [success, setSuccess] = useState("");

    // Automatically update the AI message when the parent message changes.
    useEffect(() => {
        if (currentMessage !== undefined) {
            setMessage(currentMessage);
        }
    }, [currentMessage]);

    // Change the selected AI action.
    const handleModeChange = (selectedMode) => {
        setMode(selectedMode);
        setResult("");
        setError("");
        setSuccess("");

        // Load the current message when Improve Message is selected.
        if (selectedMode === "improve") {
            setMessage(currentMessage || "");
        }
    };

    // Send the selected task to the backend AI API.
    const handleGenerate = async (e) => {
        e.preventDefault();

        setError("");
        setSuccess("");
        setResult("");

        let endpoint = "";
        let requestData = {};

        if (mode === "draft") {
            if (!topic.trim()) {
                setError("Please enter a topic for your message.");
                return;
            }

            endpoint = "/api/ai/draft";

            requestData = {
                topic: topic.trim(),
                recipient: "parents",
                tone,
                provider,
            };
        }

        if (mode === "improve") {
            if (!message.trim()) {
                setError("Please enter a message to improve.");
                return;
            }

            endpoint = "/api/ai/improve";

            requestData = {
                message: message.trim(),
                tone,
                provider,
            };
        }

        if (mode === "summarize") {
            if (!conversation.trim()) {
                setError("Please enter a conversation to summarize.");
                return;
            }

            endpoint = "/api/ai/summarize";

            requestData = {
                conversation: conversation.trim(),
                provider,
            };
        }

        try {
            setLoading(true);

            const response = await api.post(endpoint, requestData);

            setResult(response.data.result || "");
            setSuccess("AI response generated successfully.");
        } catch (err) {
            console.error("AI assistant error:", err);

            setError(
                err.response?.data?.message ||
                "Unable to generate an AI response. Please try again."
            );
        } finally {
            setLoading(false);
        }
    };

    // Copy the generated response to the clipboard.
    const handleCopy = async () => {
        try {
            await navigator.clipboard.writeText(result);
            setSuccess("AI response copied successfully.");
            setError("");
        } catch (err) {
            console.error("Copy error:", err);
            setError("Unable to copy the response.");
        }
    };

    // Send the generated response to the parent component.
    const handleUseResult = () => {
        if (onUseResult && result.trim()) {
            onUseResult(result);
            setMessage(result);
            setSuccess("AI response added to your message editor.");
            setError("");
        }
    };

    return (
        <div className="w-full rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">

            {/* AI assistant heading */}
            <div className="mb-6">
                <div className="flex items-center gap-3">
                    <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-violet-100 text-2xl">
                        ✨
                    </div>

                    <div>
                        <h2 className="text-xl font-bold text-slate-800">
                            AI Writing Assistant
                        </h2>

                        <p className="text-sm text-slate-500">
                            Create clear and professional school communications.
                        </p>
                    </div>
                </div>
            </div>

            {/* Select AI action */}
            <div className="mb-5">
                <label className="mb-2 block text-sm font-semibold text-slate-700">
                    Choose AI Action
                </label>

                <div className="grid grid-cols-1 gap-2 sm:grid-cols-3">
                    <button
                        type="button"
                        onClick={() => handleModeChange("draft")}
                        className={`rounded-lg border px-3 py-3 text-sm font-medium transition ${mode === "draft"
                                ? "border-violet-600 bg-violet-50 text-violet-700"
                                : "border-slate-200 text-slate-600 hover:bg-slate-50"
                            }`}
                    >
                        ✍️ Draft Message
                    </button>

                    <button
                        type="button"
                        onClick={() => handleModeChange("improve")}
                        className={`rounded-lg border px-3 py-3 text-sm font-medium transition ${mode === "improve"
                                ? "border-violet-600 bg-violet-50 text-violet-700"
                                : "border-slate-200 text-slate-600 hover:bg-slate-50"
                            }`}
                    >
                        📝 Improve Message
                    </button>

                    <button
                        type="button"
                        onClick={() => handleModeChange("summarize")}
                        className={`rounded-lg border px-3 py-3 text-sm font-medium transition ${mode === "summarize"
                                ? "border-violet-600 bg-violet-50 text-violet-700"
                                : "border-slate-200 text-slate-600 hover:bg-slate-50"
                            }`}
                    >
                        📋 Summarize
                    </button>
                </div>
            </div>

            {/* Select AI provider */}
            <div className="mb-5">
                <label
                    htmlFor="ai-provider"
                    className="mb-2 block text-sm font-semibold text-slate-700"
                >
                    AI Provider
                </label>

                <select
                    id="ai-provider"
                    value={provider}
                    onChange={(e) => setProvider(e.target.value)}
                    className="w-full rounded-lg border border-slate-300 px-4 py-3 outline-hidden focus:border-violet-500 focus:ring-2 focus:ring-violet-100"
                >
                    <option value="gemini">Google Gemini</option>
                    <option value="nvidia">NVIDIA Nemotron</option>
                </select>
            </div>

            {/* Draft and improve tone selection */}
            {mode !== "summarize" && (
                <div className="mb-5">
                    <label
                        htmlFor="ai-tone"
                        className="mb-2 block text-sm font-semibold text-slate-700"
                    >
                        Message Tone
                    </label>

                    <select
                        id="ai-tone"
                        value={tone}
                        onChange={(e) => setTone(e.target.value)}
                        className="w-full rounded-lg border border-slate-300 px-4 py-3 outline-hidden focus:border-violet-500 focus:ring-2 focus:ring-violet-100"
                    >
                        <option value="professional">Professional</option>
                        <option value="friendly">Friendly</option>
                        <option value="formal">Formal</option>
                    </select>
                </div>
            )}

            {/* Input based on selected action */}
            <form onSubmit={handleGenerate}>
                {mode === "draft" && (
                    <div className="mb-5">
                        <label
                            htmlFor="ai-topic"
                            className="mb-2 block text-sm font-semibold text-slate-700"
                        >
                            What message do you want to create?
                        </label>

                        <textarea
                            id="ai-topic"
                            rows="4"
                            value={topic}
                            onChange={(e) => setTopic(e.target.value)}
                            maxLength={2000}
                            placeholder="Example: Inform parents about the upcoming school science exhibition."
                            className="w-full resize-y rounded-lg border border-slate-300 px-4 py-3 outline-hidden focus:border-violet-500 focus:ring-2 focus:ring-violet-100"
                        />
                    </div>
                )}

                {mode === "improve" && (
                    <div className="mb-5">
                        <label
                            htmlFor="ai-message"
                            className="mb-2 block text-sm font-semibold text-slate-700"
                        >
                            Enter your existing message
                        </label>

                        <textarea
                            id="ai-message"
                            rows="5"
                            value={message}
                            onChange={(e) => setMessage(e.target.value)}
                            maxLength={5000}
                            placeholder="Your existing message will appear here..."
                            className="w-full resize-y rounded-lg border border-slate-300 px-4 py-3 outline-hidden focus:border-violet-500 focus:ring-2 focus:ring-violet-100"
                        />
                    </div>
                )}

                {mode === "summarize" && (
                    <div className="mb-5">
                        <label
                            htmlFor="ai-conversation"
                            className="mb-2 block text-sm font-semibold text-slate-700"
                        >
                            Enter conversation
                        </label>

                        <textarea
                            id="ai-conversation"
                            rows="6"
                            value={conversation}
                            onChange={(e) => setConversation(e.target.value)}
                            maxLength={12000}
                            placeholder="Paste the conversation you want to summarize..."
                            className="w-full resize-y rounded-lg border border-slate-300 px-4 py-3 outline-hidden focus:border-violet-500 focus:ring-2 focus:ring-violet-100"
                        />
                    </div>
                )}

                <button
                    type="submit"
                    disabled={loading}
                    className="w-full rounded-lg bg-violet-600 px-5 py-3 font-semibold text-white transition hover:bg-violet-700 disabled:cursor-not-allowed disabled:opacity-60"
                >
                    {loading ? "Generating..." : "✨ Generate with AI"}
                </button>
            </form>

            {/* Error message */}
            {error && (
                <div className="mt-4 rounded-lg bg-red-50 p-3 text-sm text-red-700">
                    {error}
                </div>
            )}

            {/* Success message */}
            {success && (
                <div className="mt-4 rounded-lg bg-green-50 p-3 text-sm text-green-700">
                    {success}
                </div>
            )}

            {/* Generated result */}
            {result && (
                <div className="mt-6 rounded-xl border border-violet-200 bg-violet-50 p-4">
                    <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
                        <h3 className="font-bold text-slate-800">
                            AI Generated Result
                        </h3>

                        <span className="rounded-full bg-violet-100 px-3 py-1 text-xs font-semibold capitalize text-violet-700">
                            {provider}
                        </span>
                    </div>

                    <div className="whitespace-pre-wrap wrap-break-word rounded-lg bg-white p-4 text-sm leading-7 text-slate-700">
                        {result}
                    </div>

                    <div className="mt-4 flex flex-col gap-2 sm:flex-row">
                        <button
                            type="button"
                            onClick={handleCopy}
                            className="flex-1 rounded-lg border border-violet-300 bg-white px-4 py-2.5 text-sm font-semibold text-violet-700 hover:bg-violet-100"
                        >
                            Copy Result
                        </button>

                        {onUseResult && (
                            <button
                                type="button"
                                onClick={handleUseResult}
                                className="flex-1 rounded-lg bg-violet-600 px-4 py-2.5 text-sm font-semibold text-white hover:bg-violet-700"
                            >
                                Use in Message
                            </button>
                        )}
                    </div>

                    <p className="mt-3 text-xs text-slate-500">
                        Please review and verify the generated content before using or sending it.
                    </p>
                </div>
            )}
        </div>
    );
}

export default AIAssistant;
