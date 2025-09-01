import React from "react";
import { useSelector, useDispatch } from "react-redux";
import { clearLogs } from "../slices/logsSlice";

export default function LogsViewer() {
  const logs = useSelector(state => Array.isArray(state.logs.logs) ? state.logs.logs : []);
  const dispatch = useDispatch();

  return (
    <div>
      <h3>📜 Logs</h3>
      <button onClick={() => dispatch(clearLogs())}>Clear Logs</button>
      {logs.length === 0 ? (
        <p>No logs yet.</p>
      ) : (
        logs.map((log, index) => (
          <div key={index}>
            <a href={log.longUrl} target="_blank">{log.longUrl}</a> → <a href={log.shortUrl} target="_blank">{log.shortUrl}</a>
          </div>
        ))
      )}
    </div>
  );
}
