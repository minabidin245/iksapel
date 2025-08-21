import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import HomePage from "./pages/HomePage";
import RegisterPage from "./pages/RegisterPage";
import ProfilePage from "./pages/ProfilePage";
import SantriPage from "./pages/SantriPage";
import AlumniPage from "./pages/AlumniPage";
import RombonganPage from "./pages/RombonganPage";
import BottomNav from "./components/BottomNav";

function App() {
  return (
    <Router>
      <div className="pb-16"> {/* padding bawah agar tidak ketutup BottomNav */}
        <Routes>
          {/* Halaman utama */}
          <Route path="/" element={<HomePage />} />

          {/* Menu BottomNav */}
          <Route path="/register" element={<RegisterPage />} />
          <Route path="/profile" element={<ProfilePage />} />

          {/* Menu dari Home */}
          <Route path="/santri" element={<SantriPage />} />
          <Route path="/alumni" element={<AlumniPage />} />
          <Route path="/rombongan" element={<RombonganPage />} />
        </Routes>
      </div>
      <BottomNav />
    </Router>
  );
}

export default App;
