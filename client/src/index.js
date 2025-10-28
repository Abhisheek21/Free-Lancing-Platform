import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App";
import { UserProvider } from "./context/UserContext"; // ✅ Correct Import

const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(
  <UserProvider> {/* ✅ Wrap App inside UserProvider */}
    <App />
  </UserProvider>
);
