import React, { useState } from "react";
import { 
  ThemeProvider, 
  createTheme, 
  CssBaseline, 
  AppBar, 
  Toolbar, 
  Typography, 
  Button, 
  Box
} from "@mui/material";
import { 
  RateReview as RateReviewIcon, 
  Storage as StorageIcon 
} from "@mui/icons-material";
import FeedbackForm from "./Feedback";
import FeedbackStorage from "./FeedbackStorage";

const theme = createTheme({
  palette: {
    primary: {
      main: "#2a9461"
    }
  },
  shape: {
    borderRadius: 10
  }
});

export default function App() {
  const [currentPage, setCurrentPage] = useState("form");

  const renderCurrentPage = () => {
    switch (currentPage) {
      case "form":
        return <FeedbackForm />;
      case "storage":
        return <FeedbackStorage />;
      default:
        return <FeedbackForm />;
    }
  };

  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <AppBar position="static" elevation={2}>
        <Toolbar>
          <RateReviewIcon sx={{ mr: 2 }} />
          <Typography variant="h6" component="div" sx={{ flexGrow: 1 }}>
            Student Feedback System
          </Typography>
          <Button 
            color="inherit" 
            onClick={() => setCurrentPage("form")}
            startIcon={<RateReviewIcon />}
            sx={{ 
              mr: 2,
              backgroundColor: currentPage === "form" ? "rgba(255,255,255,0.1)" : "transparent"
            }}
          >
            Submit Feedback
          </Button>
          <Button 
            color="inherit" 
            onClick={() => setCurrentPage("storage")}
            startIcon={<StorageIcon />}
            sx={{ 
              backgroundColor: currentPage === "storage" ? "rgba(255,255,255,0.1)" : "transparent"
            }}
          >
            View Feedback
          </Button>
        </Toolbar>
      </AppBar>
      <Box sx={{ minHeight: '100vh', backgroundColor: '#f5f5f5' }}>
        {renderCurrentPage()}
      </Box>
    </ThemeProvider>
  );
}
