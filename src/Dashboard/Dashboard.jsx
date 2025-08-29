import { Helmet } from "react-helmet-async";
import "../assets/css/Dashboard.css";

import {
  Box,
  Paper,
  Typography,
  Avatar,
  Divider,
  useTheme
} from "@mui/material";

import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip as RechartsTooltip,
  ResponsiveContainer
} from "recharts";

import TrendingUpIcon from "@mui/icons-material/TrendingUp";
import PeopleIcon from "@mui/icons-material/People";
import AttachMoneyIcon from "@mui/icons-material/AttachMoney";
import AccessTimeIcon from "@mui/icons-material/AccessTime";
import { jwtDecode } from "jwt-decode";

const StatCard = ({ icon, title, value, change, color }) => (
  <Paper elevation={4} sx={{ p: 2, borderRadius: 3, height: "100%" }}>
    <Box display="flex" alignItems="center" justifyContent="space-between">
      <Box>
        <Typography variant="subtitle2" color="text.secondary">
          {title}
        </Typography>
        <Typography variant="h5" fontWeight="bold">
          {value}
        </Typography>
        <Typography variant="caption" color={change > 0 ? "green" : "red"}>
          {change > 0 ? "+" : ""}
          {change}%
        </Typography>
      </Box>
      <Avatar sx={{ bgcolor: color, width: 48, height: 48 }}>{icon}</Avatar>
    </Box>
  </Paper>
);

const sampleChartData = [
  { name: "Mon", revenue: 2400 },
  { name: "Tue", revenue: 1398 },
  { name: "Wed", revenue: 9800 },
  { name: "Thu", revenue: 3908 },
  { name: "Fri", revenue: 4800 },
  { name: "Sat", revenue: 3800 },
  { name: "Sun", revenue: 4300 }
];

const Dashboard = () => {
  const theme = useTheme();

  const token = localStorage.getItem("token");
  const role = token ? jwtDecode(token)?.role : "user";

  return (
    <>
      <Helmet>
        <title>Dashboard | Urban Development Dept.</title>
      </Helmet>

      <Box sx={{ px: 2, py: 3 }}>
        <Typography variant="h4" gutterBottom fontWeight={600}>
          {role === "admin" ? "Admin Dashboard" : "User Dashboard"}
        </Typography>
        <Typography variant="subtitle1" color="text.secondary" mb={3}>
          Welcome back! Here's your {role === "admin" ? "admin" : "user"} data overview.
        </Typography>

        {/* Stat Cards */}
        <div className="container-fluid mb-4">
          <div className="row g-3">
            {role === "admin" ? (
              <>
                <div className="col-12 col-sm-6 col-md-3">
                  <StatCard
                    icon={<PeopleIcon />}
                    title="Total Users"
                    value="102"
                    change={12.5}
                    color="#1976d2"
                  />
                </div>
                <div className="col-12 col-sm-6 col-md-3">
                  <StatCard
                    icon={<AttachMoneyIcon />}
                    title="Revenue"
                    value="$1,45,678"
                    change={8.2}
                    color="#2e7d32"
                  />
                </div>
                <div className="col-12 col-sm-6 col-md-3">
                  <StatCard
                    icon={<AccessTimeIcon />}
                    title="Active Projects"
                    value="5"
                    change={-1.2}
                    color="#ed6c02"
                  />
                </div>
                <div className="col-12 col-sm-6 col-md-3">
                  <StatCard
                    icon={<TrendingUpIcon />}
                    title="System Health"
                    value="98.3%"
                    change={0.4}
                    color="#9c27b0"
                  />
                </div>
              </>
            ) : (
              <>
                <div className="col-12 col-sm-6 col-md-3">
                  <StatCard
                    icon={<AccessTimeIcon />}
                    title="My Activity Time"
                    value="4.5h"
                    change={5.2}
                    color="#1976d2"
                  />
                </div>
                <div className="col-12 col-sm-6 col-md-3">
                  <StatCard
                    icon={<AttachMoneyIcon />}
                    title="Payments Made"
                    value="$789"
                    change={-3.1}
                    color="#2e7d32"
                  />
                </div>
                <div className="col-12 col-sm-6 col-md-3">
                  <StatCard
                    icon={<TrendingUpIcon />}
                    title="Form Completion"
                    value="87%"
                    change={1.4}
                    color="#ed6c02"
                  />
                </div>
                <div className="col-12 col-sm-6 col-md-3">
                  <StatCard
                    icon={<PeopleIcon />}
                    title="Community Joined"
                    value="3"
                    change={0}
                    color="#9c27b0"
                  />
                </div>
              </>
            )}
          </div>
        </div>

        {/* Chart */}
        <div className="container-fluid">
          <div className="row g-3">
            <div className="col-md-8 col-12">
              <Paper elevation={4} sx={{ p: 3, borderRadius: 3 }}>
                <Typography variant="h6" mb={1}>
                  {role === "admin" ? "Revenue Trends" : "Activity Summary"}
                </Typography>
                <Divider sx={{ mb: 2 }} />
                <ResponsiveContainer width="100%" height={280}>
                  <LineChart data={sampleChartData}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="name" />
                    <YAxis />
                    <RechartsTooltip />
                    <Line
                      type="monotone"
                      dataKey="revenue"
                      stroke={theme.palette.primary.main}
                      strokeWidth={2}
                    />
                  </LineChart>
                </ResponsiveContainer>
              </Paper>
            </div>

            {/* Activity Panel */}
            <div className="col-md-4 col-12">
              <Paper elevation={4} sx={{ p: 3, borderRadius: 3 }}>
                <Typography variant="h6" mb={1}>
                  Recent Activity
                </Typography>
                <Divider sx={{ mb: 2 }} />
                {(role === "admin"
                  ? [
                    { color: "#1976d2", text: "New user approved", detail: "raj.kumar@example.com", time: "2 mins ago" },
                    { color: "#2e7d32", text: "Report Generated", detail: "Monthly User Stats", time: "20 mins ago" },
                  ]
                  : [
                    { color: "#1976d2", text: "Form submitted", detail: "Housing Subsidy", time: "5 mins ago" },
                    { color: "#2e7d32", text: "Payment Successful", detail: "$120 - Water Bill", time: "1 hour ago" },
                  ]
                ).map((item, index) => (
                  <Box key={index} display="flex" alignItems="center" mb={2}>
                    <Avatar
                      sx={{
                        bgcolor: item.color,
                        width: 30,
                        height: 30,
                        mr: 2
                      }}
                    />
                    <Box>
                      <Typography variant="body2" fontWeight={500}>
                        {item.text}
                      </Typography>
                      <Typography variant="caption" color="text.secondary">
                        {item.detail} — {item.time}
                      </Typography>
                    </Box>
                  </Box>
                ))}
              </Paper>
            </div>
          </div>
        </div>
      </Box>
    </>
  );
};

export default Dashboard;
