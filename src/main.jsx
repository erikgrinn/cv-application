import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./styles/index.css";
import HeaderContact from "./components/HeaderContact";
import Education from "./components/Education";
import Experience from "./components/Experience";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <HeaderContact />
    <hr />
    <Education />
    <hr />
    <Experience />
  </StrictMode>,
);
