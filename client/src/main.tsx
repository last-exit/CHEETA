import { createRoot, hydrateRoot } from "react-dom/client";
import App from "./App";
import { hasPrivateViewingAccess } from "./lib/privateViewing";
import "./index.css";
import "./mobile.css";
import "./house.css";

// A page rendered ahead of time arrives with its markup in place: for a
// visitor let into the private viewing the app takes it over where it stands.
// Anyone else, and every other address, is drawn from nothing (the gate).
const root = document.getElementById("root")!;
if (root.firstElementChild && hasPrivateViewingAccess()) hydrateRoot(root, <App />);
else createRoot(root).render(<App />);
