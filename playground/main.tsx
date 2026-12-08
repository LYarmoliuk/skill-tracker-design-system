
import React from "react";
import ReactDOM from "react-dom/client";
import StorybookPlayground from "./StorybookPlayground";
import "../dist/tokens.css";

ReactDOM.createRoot(document.getElementById("root")!).render(
  <React.StrictMode>
    <StorybookPlayground />
  </React.StrictMode>
);
