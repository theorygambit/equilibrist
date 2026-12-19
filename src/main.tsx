import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./styles/app.css";
import "./styles/site.css";
import "./styles/home.css";
import "./styles/ui.css";
import "./styles/equilibrist.css";
import "./styles/page.css";
import "./styles/reader/index.css";
import App from "./App";
import { installGestureGuard } from "./core/GestureGuard";
import { installViewportSync } from "./core/Viewport";
import { settings } from "./services/SettingsStore";

installViewportSync();
installGestureGuard();
settings.start();

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
