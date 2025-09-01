import React from "react";
import ReactDOM from "react-dom/client";
import { Provider } from "react-redux";
import store from "./store";
import URLShortener from "./components/URLShortener";
import LogsViewer from "./components/LogsViewer";

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <Provider store={store}>
      <URLShortener />
      <LogsViewer />
    </Provider>
  </React.StrictMode>
);
