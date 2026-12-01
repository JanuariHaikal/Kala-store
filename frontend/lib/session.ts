// frontend/lib/session.ts
export function getSessionId(): string {
  if (typeof window === "undefined") return "";
  
  let sessionId = localStorage.getItem("kala_session_id");
  if (!sessionId) {
    sessionId = "sess_" + Math.random().toString(36).substring(2, 9);
    localStorage.setItem("kala_session_id", sessionId);
  }
  return sessionId;
}