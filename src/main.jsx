import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App";
import "./index.css";
import { MailProvider } from "./context/MailContext";

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <MailProvider>
      <App />
    </MailProvider>
  </React.StrictMode>
);