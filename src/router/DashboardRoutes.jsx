// src/router/DashboardRoutes.jsx
import { Routes, Route, Navigate } from "react-router-dom";
import { jwtDecode } from "jwt-decode";

import DashboardLayout from "../layouts/DashboardLayout";
import Dashboard from "../Dashboard/Dashboard";
import Profile from "../Dashboard/pages/UserProfile";
import Settings from "../Dashboard/pages/Settings";
import Reports from "../Dashboard/pages/Reports";
import Support from "../Dashboard/pages/Support";
import UserManagement from "../Dashboard/pages/UserManagement";

const DashboardRoutes = () => {
    const token = localStorage.getItem("token");

    let valid = false;
    try {
        const decoded = jwtDecode(token);
        valid = decoded.exp * 1000 > Date.now(); // token not expired
    } catch (err) {
        valid = false;
    }

    if (!valid) {
        localStorage.removeItem("token");
        return <Navigate to="/login" />;
    }

    return (
        <DashboardLayout>
            <Routes>
                <Route index element={<Dashboard />} /> {/* ✅ default page */}
                <Route path="/profile" element={<Profile />} />
                <Route path="/settings" element={<Settings />} />
                <Route path="/reports" element={<Reports />} />
                <Route path="/support" element={<Support />} />
                <Route path="/user-management" element={<UserManagement />} />

                {/* fallback */}
                <Route path="*" element={<Navigate to="/dashboard" />} />
            </Routes>
        </DashboardLayout>
    );
};

export default DashboardRoutes;
