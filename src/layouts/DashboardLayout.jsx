import { Box, Drawer, CssBaseline } from "@mui/material";
import Sidebar from "../Dashboard/Sidebar";
import Header from "../Dashboard/Header";

const drawerWidth = 240;

const DashboardLayout = ({ children, role }) => (
  <Box sx={{ display: "flex" }}>
    <CssBaseline />
    <Header drawerWidth={drawerWidth} />
    <Drawer
      variant="permanent"
      sx={{
        width: drawerWidth,
        "& .MuiDrawer-paper": { width: drawerWidth, boxSizing: "border-box" }
      }}
    >
      <Sidebar role={role} />
    </Drawer>
    <Box component="main" sx={{ flexGrow: 1, p: 3, mt: 8 }}>
      {children}
    </Box>
  </Box>
);

export default DashboardLayout;
