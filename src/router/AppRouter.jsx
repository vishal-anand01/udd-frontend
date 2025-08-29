import { Routes, Route, Navigate, useLocation } from "react-router-dom";
import { jwtDecode } from "jwt-decode";

import Login from "../pages/Login";
import Home from "../pages/Home";
import Services from "../pages/Services";
import Projects from "../pages/Projects";
import Contact from "../pages/Contact";
import PublicLayout from "../layouts/PublicLayout";
import About from "../pages/About";
import Schemes from "../pages/Schemes";
import Events from "../pages/Events";
import Gallery from "../pages/Gallery";
import NagarSeva from "../pages/NagarSeva";
import Amrut from "../pages/AMRUT";
import Pmay from "../pages/PMAY";
import Sbm from "../pages/SBM";
import DashboardRouter from "../router/DashboardRoutes";

const AppRouter = () => {
  const location = useLocation();
  const token = localStorage.getItem("token");

  let decodedToken = null;
  let role = null;

  const isTokenValid = () => {
    if (!token) return false;
    try {
      decodedToken = jwtDecode(token);
      role = decodedToken.role;
      return decodedToken.exp * 1000 > Date.now();
    } catch {
      return false;
    }
  };

  const valid = isTokenValid();

  if (token && !valid) {
    localStorage.removeItem("token");
    window.location.href = "/login";
    return null;
  }

  const publicRoutes = [
    "/", "/about", "/services", "/projects", "/contact",
    "/schemes", "/events", "/gallery", "/nagar-seva",
    "/amrut", "/pmay", "/sbm"
  ];

  if (token && publicRoutes.includes(location.pathname)) {
    localStorage.removeItem("token");
    window.location.href = "/login";
    return null;
  }

  return (
    <Routes>
      {/* Public Pages */}
      <Route element={<PublicLayout />}>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/services" element={<Services />} />
        <Route path="/projects" element={<Projects />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/schemes" element={<Schemes />} />
        <Route path="/events" element={<Events />} />
        <Route path="/gallery" element={<Gallery />} />
        <Route path="/nagar-seva" element={<NagarSeva />} />
        <Route path="/amrut" element={<Amrut />} />
        <Route path="/pmay" element={<Pmay />} />
        <Route path="/sbm" element={<Sbm />} />
        <Route path="/login" element={token && valid ? <Navigate to="/dashboard" /> : <Login />} />
      </Route>

      {/* 🔒 Protected Dashboard with nested routing */}
      <Route
        path="/dashboard/*"
        element={token && valid ? <DashboardRouter role={role} /> : <Navigate to="/login" />}
      />

      {/* 🔄 Catch-all */}
      <Route path="*" element={<Navigate to="/" />} />
    </Routes>
  );
};

export default AppRouter;
