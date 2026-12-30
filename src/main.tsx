import { createRoot } from "react-dom/client";
import App from "./App.tsx";
import "./index.css";
import { startTracking } from "./lib/tracking.ts";

startTracking();

createRoot(document.getElementById("root")!).render(<App />);
