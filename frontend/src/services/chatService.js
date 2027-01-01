const API_BASE_URL = "http://localhost:8000";
const CHAT_ENDPOINT = `${API_BASE_URL}/api/chat`;
const RESET_ENDPOINT = `${API_BASE_URL}/api/chat/reset`;

/**
 * Generates a unique session ID for a conversation.
 */
export function createSessionId() {
  if (typeof crypto !== "undefined" && typeof crypto.randomUUID === "function") {
    return crypto.randomUUID();
  }
  return `session-${Date.now()}-${Math.random().toString(36).slice(2, 10)}`;
}

/**
 * Sends a user message and persistent session ID to the FastAPI RAG endpoint.
 * @param {string} message
 * @param {string} sessionId
 * @returns {Promise<string>} Albert's generated answer
 */
export async function sendMessageToAlbert(message, sessionId) {
  let response;

  try {
    response = await fetch(CHAT_ENDPOINT, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        message,
        session_id: sessionId,
      }),
    });
  } catch {
    throw new Error(
      "Unable to reach Albert right now. Please make sure the EduBridge backend server is running on http://localhost:8000."
    );
  }

  let data = null;
  try {
    data = await response.json();
  } catch {
    // Non-JSON response handled below
  }

  if (!response.ok) {
    const detail =
      data?.detail ||
      "Albert encountered an unexpected error while generating a response. Please try again.";
    throw new Error(detail);
  }

  if (!data || typeof data.answer !== "string") {
    throw new Error("Received an invalid response from the server.");
  }

  return data.answer;
}

/**
 * Best-effort notification to clear stored backend memory for a finished session.
 * @param {string} sessionId
 */
export async function resetAlbertSession(sessionId) {
  try {
    await fetch(RESET_ENDPOINT, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ session_id: sessionId }),
    });
  } catch {
    // Clearing locally with a new session ID still isolates the next conversation.
  }
}
