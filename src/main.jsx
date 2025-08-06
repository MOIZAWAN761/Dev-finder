import { StrictMode, useState } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter, Routes, Route } from "react-router-dom";
import './index.css'
import App from './App.jsx'
import Home from './pages/home.jsx';
import { DetailPage } from './pages/detail.jsx';
import { Errorpage } from './pages/errorpage.jsx';

createRoot(document.getElementById("root")).render(
  <BrowserRouter>
    <StrictMode>
      
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/users/:id" element={<DetailPage />} />
        <Route path="*" element={<Errorpage />} />
      </Routes>
    </StrictMode>
  </BrowserRouter>
);
