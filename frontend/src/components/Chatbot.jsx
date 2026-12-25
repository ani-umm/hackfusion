import { useState, useRef, useEffect } from "react";
import API from "../api/axios";

export default function Chatbot() {

  const [messages, setMessages] = useState([
    {
      role: "bot",
      text: "Hello! 👋 Welcome to the Grievance AI Assistant. Describe your problem, and I'll help you register your grievance.",
    },
  ]);

  const [input, setInput] = useState("");

  const [loading, setLoading] = useState(false);

  const [draft, setDraft] = useState(null);

  const [draftId, setDraftId] = useState(null);

  const [threadId, setThreadId] = useState(
    () => crypto.randomUUID()
  );

  const [confirmed, setConfirmed] = useState(false);

  const bottomRef = useRef(null);

  // Scroll automatically when new messages arrive.

  useEffect(() => {
    bottomRef.current?.scrollIntoView({
      behavior: "smooth",
    });
  }, [messages, loading]);

  // Add message to chat.

  const addMessage = (role, text) => {

    setMessages((prev) => [
      ...prev,
      {
        role,
        text,
      },
    ]);

  };

  // Get JWT token.

  const getToken = () => {

    return (
      localStorage.getItem("token") ||
      localStorage.getItem("authToken")
    );

  };

  // Authentication headers.

  const getHeaders = () => {

    const token = getToken();

    return token ? { Authorization: `Bearer ${token}` } : {};

  };

  // ==================================
  // SEND MESSAGE TO LANGGRAPH
  // ==================================

  const sendMessage = async () => {

    if (!input.trim() || loading || draftId || confirmed) {
      return;
    }

    const userMessage = input.trim();

    addMessage("user", userMessage);

    setInput("");

    setLoading(true);

    try {

      const { data } = await API.post(
        "/grievances/analyze",

        {
          message: userMessage,

          threadId,
        },

        {
          headers: getHeaders(),
        }
      );

      // Save AI-generated draft.

      setDraft(data.draft || null);

      // Check whether all details are available.

      if (data.completed && data.draftId) {

        setDraftId(data.draftId);

        addMessage(
          "bot",
          data.reply ||
          "Your grievance draft is ready!"
        );

        addMessage(
          "bot",
          "Please review your grievance details below. If everything is correct, click Confirm & Submit."
        );

      } else {

        // More information required.

        addMessage(
          "bot",
          data.reply ||
          "Please provide some additional information."
        );

      }

    } catch (error) {

      console.error(error);

      addMessage(
        "bot",
        error.response?.data?.message ||
        "Something went wrong. Please try again."
      );

    } finally {

      setLoading(false);

    }

  };

  // ==================================
  // CONFIRM GRIEVANCE
  // ==================================

  const confirmGrievance = async () => {

    if (!draftId || loading) return;

    setLoading(true);

    try {

      const { data } = await API.post(
        `/grievances/${draftId}/confirm`,

        {},

        {
          headers: getHeaders(),
        }
      );

      setConfirmed(true);

      addMessage(
        "bot",

        `🎉 Congratulations! Your grievance has been registered successfully.

Reference Number: ${data.referenceNumber}

Status: ${data.status}

Please save your reference number to track your grievance.

Thank you for using our Grievance AI Assistant!`
      );

    } catch (error) {

      addMessage(
        "bot",
        error.response?.data?.message ||
        "Unable to submit your grievance."
      );

    } finally {

      setLoading(false);

    }

  };

  // ==================================
  // NEW CONVERSATION
  // ==================================

  const newConversation = () => {

    setMessages([
      {
        role: "bot",
        text: "Hello! 👋 Welcome to the Grievance AI Assistant. Describe your problem, and I'll help you register your grievance.",
      },
    ]);

    setInput("");

    setDraft(null);

    setDraftId(null);

    setConfirmed(false);

    // Every conversation gets a new thread ID.

    setThreadId(crypto.randomUUID());

  };

  // ==================================
  // UI
  // ==================================

  return (

    <div className="min-h-screen bg-slate-100 flex justify-center items-center p-4">

      <div className="w-full max-w-5xl h-[90vh] bg-white rounded-2xl shadow-xl flex flex-col overflow-hidden">

        {/* HEADER */}

        <div className="bg-slate-950 text-white px-6 py-5 flex justify-between items-center">

          <div className="flex items-center gap-4">



            <div>

              <h1 className="text-lg font-bold">

                Grievance AI Assistant

              </h1>



            </div>
          </div>

          <button
            onClick={newConversation}
            disabled={loading}
            className="border border-slate-600 px-4 py-2 rounded-lg text-sm hover:bg-slate-800 transition disabled:opacity-50"
          >

            + New Chat

          </button>

        </div>

        {/* CHAT AREA */}

        <div className="flex-1 overflow-y-auto p-6 space-y-6 bg-white">

          {/* Messages */}

          {messages.map((message, index) => (

            <div
              key={index}
              className={`flex gap-3 ${message.role === "user"
                ? "justify-end"
                : "justify-start"
                }`}
            >

              {/* Bot Avatar */}

              {message.role === "bot" && (

                <div className="w-9 h-9 shrink-0 rounded-full bg-blue-100 flex items-center justify-center">

                  

                </div>

              )}

              {/* Message */}

              <div
                className={`max-w-[80%] px-5 py-3 rounded-2xl text-sm leading-relaxed whitespace-pre-wrap break-words ${message.role === "user"
                  ? "bg-blue-600 text-white rounded-br-none"
                  : "bg-slate-100 text-slate-800 rounded-bl-none"
                  }`}
              >

                {message.text}

              </div>

              {/* User Avatar */}

              {message.role === "user" && (

                <div className="w-9 h-9 shrink-0 rounded-full bg-green-100 flex items-center justify-center">

                  👤

                </div>

              )}

            </div>

          ))}

          {/* Loading */}

          {loading && (

            <div className="flex items-center gap-3">

              <div className="w-9 h-9 rounded-full bg-blue-100 flex items-center justify-center">
              </div>

              <div className="bg-slate-100 px-5 py-3 rounded-xl text-sm text-slate-500">

                <span className="animate-pulse">

                  AI is thinking...

                </span>

              </div>

            </div>

          )}

          <div ref={bottomRef} />

        </div>

        {/* GRIEVANCE PREVIEW */}

        {draft && draftId && !confirmed && (

          <div className="mx-5 mb-4 p-5 rounded-xl border border-blue-200 bg-blue-50">

            <div className="flex items-center justify-between mb-4">

              <h2 className="font-bold text-blue-950">

                📋 Grievance Preview

              </h2>

              <span className="text-xs bg-blue-200 text-blue-900 px-3 py-1 rounded-full">

                Draft

              </span>

            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">

              <div>

                <p className="text-slate-500 font-medium">

                  Category

                </p>

                <p className="font-semibold text-slate-800">

                  {draft.category}

                </p>

              </div>

              <div>

                <p className="text-slate-500 font-medium">

                  Language

                </p>

                <p className="font-semibold text-slate-800">

                  {draft.language}

                </p>

              </div>

              <div>

                <p className="text-slate-500 font-medium">

                  Location

                </p>

                <p className="font-semibold text-slate-800">

                  {draft.location || "Not provided"}

                </p>

              </div>

              <div>

                <p className="text-slate-500 font-medium">

                  AI Confidence

                </p>

                <p className="font-semibold text-slate-800">

                  {typeof draft.confidence === "number"
                    ? `${(draft.confidence * 100).toFixed(0)}%`
                    : "N/A"}

                </p>

              </div>

            </div>

            <div className="mt-4">

              <p className="text-slate-500 font-medium text-sm">

                Description

              </p>

              <p className="text-slate-800 text-sm mt-1">

                {draft.description}

              </p>

            </div>

            <button
              onClick={confirmGrievance}
              disabled={loading}
              className="w-full mt-5 bg-green-600 hover:bg-green-700 text-white py-3 rounded-xl font-semibold transition disabled:opacity-50"
            >

              {loading
                ? "Submitting..."
                : "✓ Confirm & Submit Grievance"}

            </button>

          </div>

        )}

        {/* SUCCESS */}

        {confirmed && (

          <div className="mx-5 mb-4 p-4 rounded-xl bg-green-50 border border-green-200 text-green-800 text-center">

            ✓ Grievance successfully submitted!

          </div>

        )}

        {/* INPUT */}

        <div className="border-t border-slate-200 p-5">

          <div className="flex gap-3">

            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter") {
                  sendMessage();
                }
              }}
              disabled={loading || !!draftId || confirmed}
              placeholder={
                confirmed
                  ? "Grievance submitted successfully"
                  : draftId
                    ? "Review your grievance above"
                    : "Type your complaint or additional details..."
              }
              className="flex-1 border border-slate-300 rounded-xl px-5 py-3 outline-none focus:ring-2 focus:ring-blue-500 disabled:bg-slate-100"
            />

            <button
              onClick={sendMessage}
              disabled={
                !input.trim() ||
                loading ||
                !!draftId ||
                confirmed
              }
              className="bg-blue-600 hover:bg-blue-700 text-white px-7 rounded-xl font-semibold transition disabled:opacity-50"
            >

              Send ➤

            </button>

          </div>


        </div>

      </div>

    </div>

  );

}