// src/middleware/loggerUIMiddleware.js

function loggerUIMiddleware(store) {
  return function (next) {
    return function (action) {
      store.dispatch({
        type: "logs/addLog",
        payload: {
          message: `Action: ${action.type} @ ${new Date().toLocaleTimeString()}`,
        },
      });
      return next(action);
    };
  };
}

// ✅ Export as default (important!)
export default loggerUIMiddleware;
