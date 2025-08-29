import {
  AppBar,
  Toolbar,
  Typography,
  IconButton,
  Box,
  Menu,
  MenuItem,
  Tooltip,
  Avatar,
  InputBase,
  Badge,
} from "@mui/material";

import {
  Search as SearchIcon,
  Notifications as NotificationsIcon,
  Settings as SettingsIcon,
  Logout as LogoutIcon,
  LightMode,
  DarkMode,
} from "@mui/icons-material";

import MenuIcon from "@mui/icons-material/Menu";
import { useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";

// 🧠 Use dynamic role decoding (if token is encrypted)
import { jwtDecode } from "jwt-decode"; 

const Header = ({ drawerWidth }) => {
  const navigate = useNavigate();
  const [anchorEl, setAnchorEl] = useState(null);
  const [role, setRole] = useState("User");
 

  useEffect(() => {
    try {
      const token = localStorage.getItem("token");
      if (token) {
        const decoded = jwtDecode(token);
        if (decoded?.role) setRole(decoded.role);
      }
    } catch (error) {
      console.warn("Failed to decode token:", error);
    }
  }, []);

  const handleMenu = (e) => setAnchorEl(e.currentTarget);
  const handleClose = () => setAnchorEl(null);

  const handleLogout = () => {
    localStorage.clear();
    navigate("/login");
  };

  return (
    <AppBar
      position="fixed"
      sx={{
        width: { sm: `calc(100% - ${drawerWidth}px)` },
        ml: { sm: `${drawerWidth}px` },
        background: "linear-gradient(to right, #0f172a, #1e3a8a)",
        boxShadow: 3,
        zIndex: (theme) => theme.zIndex.drawer + 1,
      }}
    >
      <Toolbar sx={{ justifyContent: "space-between", px: 2 }}>
        {/* Left: Title */}
        <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
          <MenuIcon sx={{ display: { sm: "none" }, color: "#fff" }} />
          <Typography
            variant="h6"
            noWrap
            sx={{
              fontWeight: 600,
              color: "#fff",
              letterSpacing: 1,
              textTransform: "capitalize",
            }}
          >
            {role} Dashboard
          </Typography>
        </Box>

        {/* Middle: Search Box */}
        <Box
          sx={{
            display: { xs: "none", sm: "flex" },
            alignItems: "center",
            background: "rgba(255, 255, 255, 0.1)",
            borderRadius: 2,
            px: 2,
            py: 0.5,
            width: "300px",
            color: "#fff",
          }}
        >
          <SearchIcon sx={{ mr: 1 }} />
          <InputBase placeholder="Search…" sx={{ color: "#fff", width: "100%" }} />
        </Box>

        {/* Right: Icons */}
        <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
          {/* Theme Toggle (Placeholder) */}
          <Tooltip title="Toggle Theme">
            <IconButton sx={{ color: "#fff" }}>
              <LightMode />
            </IconButton>
          </Tooltip>

          {/* Notifications */}
          <Tooltip title="Notifications">
            <IconButton sx={{ color: "#fff" }}>
              <Badge badgeContent={3} color="error">
                <NotificationsIcon />
              </Badge>
            </IconButton>
          </Tooltip>

          {/* Settings Shortcut */}
          <Tooltip title="Settings">
            <IconButton sx={{ color: "#fff" }} onClick={() => navigate("/dashboard/settings")}>
              <SettingsIcon />
            </IconButton>
          </Tooltip>

          {/* Avatar/Profile Dropdown */}
          <Tooltip title="Account">
            <IconButton onClick={handleMenu} sx={{ p: 0 }}>
              <Avatar
                sx={{
                  bgcolor: "#fff",
                  color: "#0f172a",
                  fontWeight: "bold",
                }}
              >
                {role?.charAt(0)?.toUpperCase()}
              </Avatar>
            </IconButton>
          </Tooltip>

          <Menu
            anchorEl={anchorEl}
            open={Boolean(anchorEl)}
            onClose={handleClose}
            onClick={handleClose}
            transformOrigin={{ horizontal: "right", vertical: "top" }}
            anchorOrigin={{ horizontal: "right", vertical: "bottom" }}
          >
            <MenuItem onClick={() => navigate("/dashboard/profile")}>My Profile</MenuItem>
            <MenuItem onClick={handleLogout}>
              <LogoutIcon fontSize="small" sx={{ mr: 1 }} />
              Logout
            </MenuItem>
          </Menu>
        </Box>
      </Toolbar>
    </AppBar>
  );
};

export default Header;
