import { useState } from "react";
import { Helmet } from "react-helmet-async";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import { encryptData } from "../utils/encryption"; // Ensure this utility is available

import {
  Box,
  Button,
  Container,
  TextField,
  Typography,
  Alert,
  Paper,
  IconButton,
  InputAdornment
} from "@mui/material";
import { Visibility, VisibilityOff, LockOutlined } from "@mui/icons-material";

const Login = () => {
  const [form, setForm] = useState({ username: "", password: "" });
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    const payload = encryptData({
      username: form.username.trim(),
      password: form.password.trim()
    });

    // 🛠 Log to browser console (for testing only)
    console.log("Sending to backend:", payload);

    try {
      const res = await axios.post("https://urban-development-department.onrender.com/login", payload);
      // const res = await axios.post("http://localhost:5000/login", payload);

      const token = res.data.token;

      if (token) {
        localStorage.setItem("token", token); // ✅ only store token
        navigate("/dashboard");
      } else {
        setError("Invalid response from server.");
      }

    } catch (err) {
      if (err.response?.status === 401) {
        setError("Invalid username or password");
      } else {
        setError("Server error. Please try again later.");
      }
    }
  };

  return (
    <>
      <Helmet>
        <title>Login | Urban Development Department</title>
      </Helmet>

      <Box
        sx={{
          background: "linear-gradient(to right, #004e92, #000428)",
          minHeight: "100vh",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          p: 2
        }}
      >
        <Container maxWidth="xs">
          <Paper
            elevation={8}
            sx={{
              p: 4,
              borderRadius: 3,
              textAlign: "center",
              backgroundColor: "#fff"
            }}
          >
            <LockOutlined sx={{ fontSize: 40, color: "primary.main", mb: 1 }} />
            <Typography variant="h5" gutterBottom>
              Login
            </Typography>

            {error && (
              <Alert severity="error" sx={{ mb: 2 }}>
                {error}
              </Alert>
            )}

            <Box component="form" onSubmit={handleSubmit}>
              <TextField
                fullWidth
                margin="normal"
                label="Username"
                name="username"
                value={form.username}
                onChange={handleChange}
                required
              />

              <TextField
                fullWidth
                margin="normal"
                label="Password"
                name="password"
                type={showPassword ? "text" : "password"}
                value={form.password}
                onChange={handleChange}
                required
                InputProps={{
                  endAdornment: (
                    <InputAdornment position="end">
                      <IconButton
                        onClick={() => setShowPassword((prev) => !prev)}
                        edge="end"
                      >
                        {showPassword ? <VisibilityOff /> : <Visibility />}
                      </IconButton>
                    </InputAdornment>
                  )
                }}
              />

              <Button
                type="submit"
                variant="contained"
                color="primary"
                fullWidth
                sx={{ mt: 3 }}
              >
                Login
              </Button>
            </Box>
          </Paper>
        </Container>
      </Box>
    </>
  );
};

export default Login;
