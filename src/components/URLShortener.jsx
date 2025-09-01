import React, { useState, useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { addLog, clearLogs, loadLogsFromStorage } from "../slices/logsSlice";

export default function URLShortener() {
  const dispatch = useDispatch();
  const logs = useSelector(state =>
    Array.isArray(state.logs.logs) ? state.logs.logs : []
  );

  const [url, setUrl] = useState("");
  const [shortUrl, setShortUrl] = useState("");

  // Load logs from localStorage on mount
  useEffect(() => {
    dispatch(loadLogsFromStorage());
  }, [dispatch]);

  const handleShorten = () => {
    if (!url) return;
    // Example short URL generation
    const short = "https://sho.rt/" + Math.random().toString(36).substring(2, 7);
    setShortUrl(short);

    const log = { longUrl: url, shortUrl: short };
    dispatch(addLog(log));

    // Persist logs
    localStorage.setItem("shortenerHistory", JSON.stringify([log, ...logs]));
    setUrl("");
  };

  const handleCopy = () => {
    if (!shortUrl) return;
    navigator.clipboard.writeText(shortUrl);
    alert("Copied to clipboard!");
  };

  const handleClearLogs = () => {
    dispatch(clearLogs());
    localStorage.removeItem("shortenerHistory");
  };

  return (
    <div className="max-w-xl mx-auto mt-10 p-6 bg-white rounded-xl shadow-lg space-y-6">
      <h1 className="text-2xl font-bold text-center">🚀 Advanced URL Shortener</h1>

      <div className="flex space-x-2">
        <input
          type="text"
          placeholder="Enter your URL..."
          value={url}
          onChange={e => setUrl(e.target.value)}
          className="flex-1 px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400"
        />
        <button
          onClick={handleShorten}
          className="px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition"
        >
          Shorten
        </button>
      </div>

      {shortUrl && (
        <div className="flex items-center justify-between p-4 bg-gray-100 rounded-lg">
          <span className="text-blue-700 font-semibold">{shortUrl}</span>
          <button
            onClick={handleCopy}
            className="px-3 py-1 bg-green-500 text-white rounded-lg hover:bg-green-600 transition"
          >
            Copy
          </button>
        </div>
      )}

      <div>
        <div className="flex justify-between items-center mb-2">
          <h2 className="text-xl font-semibold">📜 Logs</h2>
          <button
            onClick={handleClearLogs}
            className="px-3 py-1 bg-red-500 text-white rounded-lg hover:bg-red-600 transition"
          >
            Clear Logs
          </button>
        </div>

        {logs.length === 0 ? (
          <p className="text-gray-500">No logs yet.</p>
        ) : (
          <div className="space-y-2 max-h-64 overflow-y-auto">
            {logs.map((log, index) => (
              <div
                key={index}
                className="p-3 bg-gray-50 rounded-lg flex justify-between items-center hover:bg-gray-100 transition"
              >
                <div>
                  <a
                    href={log.longUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="text-blue-600 hover:underline"
                  >
                    {log.longUrl}
                  </a>{" "}
                  →{" "}
                  <a
                    href={log.shortUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="text-green-600 hover:underline"
                  >
                    {log.shortUrl}
                  </a>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
