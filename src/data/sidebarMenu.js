// src/data/sidebarMenu.js
export const getSidebarMenu = (role) => {
    const common = [
        { name: "Overview", path: "overview" }
    ];

    const admin = [
        ...common,
        { name: "Manage Users", path: "users" },
        { name: "Reports", path: "reports" }
    ];

    const user = [
        ...common,
        { name: "My Profile", path: "profile" },
        { name: "My Applications", path: "applications" }
    ];

    const superadmin = [
        ...admin,
        { name: "System Settings", path: "settings" }
    ];

    if (role === "admin") return admin;
    if (role === "user") return user;
    if (role === "superadmin") return superadmin;
    return [];
};
