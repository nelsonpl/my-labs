import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import PreviewScene from "./App";
import "./index.css";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <BrowserRouter>
      <Routes>
        <Route path="/preview/:campaignId" element={<PreviewScene />} />
        <Route path="*" element={<Navigate to="/preview/demo" replace />} />
      </Routes>
    </BrowserRouter>
  </StrictMode>
);
