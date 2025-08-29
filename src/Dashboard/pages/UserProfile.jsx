import { useEffect, useState } from "react";
import {
  Avatar,
  Card,
  CardContent,
  Divider,
  Button,
  Chip,
  Typography
} from "@mui/material";
import { jwtDecode } from "jwt-decode";

const UserProfile = () => {
  const [user, setUser] = useState({ username: "", role: "" });

  useEffect(() => {
    const token = localStorage.getItem("token");
    if (token) {
      const { username, role } = jwtDecode(token);
      setUser({ username, role });
    }
  }, []);

  const isAdmin = user.role === "admin";

  return (
    <div className="container-fluid py-3 px-4">
      <div className="row mb-3">
        <div className="col-12">
          <h2 className="fw-bold mb-1">
            {isAdmin ? "👑 Admin Profile" : "👤 User Profile"}
          </h2>
          <p className="text-muted">
            View and manage your profile details and account settings.
          </p>
        </div>
      </div>

      <div className="row">
        <div className="col-12">
          <Card elevation={3} className="w-100 p-3">
            <CardContent>
              {/* 🧑 Avatar & Basic Info */}
              <div className="row align-items-center mb-4">
                <div className="col-auto">
                  <Avatar
                    sx={{
                      width: 80,
                      height: 80,
                      fontSize: 32,
                      bgcolor: "#1976d2"
                    }}
                  >
                    {user.username[0]?.toUpperCase()}
                  </Avatar>
                </div>
                <div className="col">
                  <h4 className="mb-1">{user.username || "Username"}</h4>
                  <Chip
                    label={user.role}
                    color={isAdmin ? "secondary" : "primary"}
                  />
                </div>
              </div>

              <Divider className="mb-3" />

              {/* 📝 Role Description */}
              <div className="row mb-3">
                <div className="col-12">
                  <h6 className="fw-semibold">Role Description</h6>
                  <p className="text-muted mb-0">
                    {isAdmin
                      ? "As an admin, you have access to manage users, analyze system reports, and configure platform settings."
                      : "As a user, you can view your account info, track your activity, and manage your preferences."}
                  </p>
                </div>
              </div>

              {/* 📞 Contact */}
              <div className="row mb-3">
                <div className="col-12">
                  <h6 className="fw-semibold">Contact Information</h6>
                  <p className="mb-1 text-muted">📧 Email: {user.username}@example.com</p>
                  <p className="mb-0 text-muted">📱 Phone: +91-9876543210</p>
                </div>
              </div>

              <Divider className="mb-3" />

              {/* ⚙️ Settings */}
              <div className="row">
                <div className="col-12">
                  <h6 className="fw-semibold">Account Settings</h6>
                  <div className="d-flex flex-wrap gap-2 mt-2">
                    <Button variant="outlined" color="primary" size="small">
                      Update Profile
                    </Button>
                    <Button variant="outlined" color="secondary" size="small">
                      Change Password
                    </Button>
                    <Button variant="outlined" color="error" size="small">
                      Logout
                    </Button>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default UserProfile;
