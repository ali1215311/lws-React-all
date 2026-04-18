import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter as Router } from "react-router";
import App from "./App.jsx";
import "./index.css";
import AuthProvider from "./Provider/AuthProvider.jsx";
import RoleProvider from "./Provider/RoleProvider.jsx";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <RoleProvider>
      <AuthProvider>
        <Router>
          <App />
        </Router>
      </AuthProvider>
    </RoleProvider>
  </StrictMode>,
);
