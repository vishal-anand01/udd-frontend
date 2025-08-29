import {
  Box,
  List,
  ListItemButton,
  ListItemIcon,
  ListItemText,
  Typography,
  Divider,
  Tooltip,
} from "@mui/material";
import { Link, useLocation } from "react-router-dom";

import DashboardIcon from "@mui/icons-material/Dashboard";
import PersonIcon from "@mui/icons-material/Person";
import SettingsIcon from "@mui/icons-material/Settings";
import SupportIcon from "@mui/icons-material/Support";
import GroupIcon from "@mui/icons-material/Group";
import BarChartIcon from "@mui/icons-material/BarChart";

import logo from "../assets/image/logo.jpg";
import { getRoleFromToken } from "../utils/auth";

const adminMenu = [
  { text: "Dashboard", icon: <DashboardIcon />, path: "/dashboard" },
  { text: "Profile", icon: <PersonIcon />, path: "/dashboard/profile" },
  { text: "Settings", icon: <SettingsIcon />, path: "/dashboard/settings" },
  { text: "Support", icon: <SupportIcon />, path: "/dashboard/support" },
  { text: "User Management", icon: <GroupIcon />, path: "/dashboard/user-management" },
  { text: "Reports", icon: <BarChartIcon />, path: "/dashboard/reports" },
];

const userMenu = [
  { text: "Dashboard", icon: <DashboardIcon />, path: "/dashboard" },
  { text: "Profile", icon: <PersonIcon />, path: "/dashboard/profile" },
  { text: "Settings", icon: <SettingsIcon />, path: "/dashboard/settings" },
  { text: "Support", icon: <SupportIcon />, path: "/dashboard/support" },
];

const Sidebar = () => {
  const location = useLocation();
  const role = getRoleFromToken();
  const menuItems = role === "admin" ? adminMenu : userMenu;

  return (
    <Box
      sx={{
        width: { xs: "100%", sm: 250 },
        height: "100vh",
        bgcolor: "#1e293b",
        color: "#fff",
        p: 2,
        position: "sticky",
        top: 0,
        overflowY: "auto",
        transition: "all 0.3s ease",
      }}
    >
      {/* Logo Section */}
      <Box textAlign="center" mb={2}>
        <img
          src={logo}
          alt="Logo"
          style={{
            width: "80px",
            height: "80px",
            borderRadius: "50%",
            objectFit: "cover",
            border: "2px solid #fff",
          }}
        />
        <Typography variant="h6" fontWeight="bold" mt={1}>
          {role === "admin" ? "Admin Panel" : "User Panel"}
        </Typography>
      </Box>

      <Divider sx={{ mb: 2, bgcolor: "#334155" }} />

      {/* Sidebar Menu */}
      <List>
        {menuItems.map((item) => (
          <Tooltip key={item.text} title={item.text} placement="right" arrow>
            <ListItemButton
              component={Link}
              to={item.path}
              selected={location.pathname === item.path}
              sx={{
                mb: 1,
                borderRadius: 2,
                bgcolor: location.pathname === item.path ? "#334155" : "transparent",
                transition: "0.3s",
                "&:hover": {
                  bgcolor: "#475569",
                  transform: "scale(1.03)",
                },
              }}
            >
              <ListItemIcon sx={{ color: "#fff", minWidth: "40px" }}>
                {item.icon}
              </ListItemIcon>
              <ListItemText primary={item.text} />
            </ListItemButton>
          </Tooltip>
        ))}
      </List>
    </Box>
  );
};

export default Sidebar;
