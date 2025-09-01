// src/middleware/loggerUIMiddleware.js
// Middleware that records a lightweight log entry into the logs slice.
// It MUST ignore actions whose type starts with "logs/" to avoid recursion.

function loggerUIMiddleware(store) {
  return (next) => (action) => {
    // ignore logs actions (prevent recursion)
    if (typeof action.type === "string" && action.type.startsWith("logs/")) {
      return next(action);
    }

    // build a small log entry (avoid including full state)
    const entry = {
      id: `${Date.now().toString(36)}-${Math.random().toString(36).slice(2,6)}`,
      timestamp: new Date().toISOString(),
      action: action.type,
      payload: action.payload === undefined ? null : action.payload,
    };

    // dispatch the addLog action (this will NOT trigger recursion because of the guard above)
    store.dispatch({ type: "logs/addLog", payload: entry });

    return next(action);
  };
}

export default loggerUIMiddleware;
