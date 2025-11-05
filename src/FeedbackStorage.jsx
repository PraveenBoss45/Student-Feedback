import React, { useState, useEffect } from "react";
import {
  Container,
  Box,
  Typography,
  Card,
  CardContent,
  Grid,
  Chip,
  Rating,
  Divider,
  TextField,
  InputAdornment,
  Button,
  Stack,
  Alert,
  Paper
} from "@mui/material";
import {
  Search as SearchIcon,
  Person as PersonIcon,
  School as SchoolIcon,
  Email as EmailIcon,
  RateReview as RateReviewIcon,
  Add as AddIcon
} from "@mui/icons-material";
import { addSampleDataToStorage } from "./sampleData";

export default function FeedbackStorage() {
  const [feedbackData, setFeedbackData] = useState([]);
  const [filteredData, setFilteredData] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");

  // Load feedback data from localStorage
  useEffect(() => {
    const storedFeedback = JSON.parse(localStorage.getItem("feedback_submissions")) || [];
    setFeedbackData(storedFeedback);
    setFilteredData(storedFeedback);
  }, []);

  // Simple search functionality
  useEffect(() => {
    let filtered = feedbackData;

    // Search filter
    if (searchTerm) {
      filtered = filtered.filter(feedback =>
        feedback.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        feedback.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
        feedback.comments.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    setFilteredData(filtered);
  }, [feedbackData, searchTerm]);

  const clearSearch = () => {
    setSearchTerm("");
  };

  const addSampleData = () => {
    const updatedData = addSampleDataToStorage();
    setFeedbackData(updatedData);
    setFilteredData(updatedData);
  };

  const getRecommendColor = (recommend) => {
    return recommend === "Yes" ? "success" : "error";
  };

  return (
    <Container maxWidth="lg" sx={{ mt: 4, mb: 8 }}>
      <Box sx={{ mb: 4 }}>
        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 2 }}>
          <Box>
            <Typography variant="h4" component="h1" gutterBottom>
              <RateReviewIcon sx={{ mr: 2, verticalAlign: 'middle' }} />
              Feedback Storage
            </Typography>
            <Typography variant="subtitle1" color="text.secondary">
              View and manage all submitted feedback
            </Typography>
          </Box>
          <Button
            variant="outlined"
            startIcon={<AddIcon />}
            onClick={addSampleData}
            sx={{ height: 'fit-content' }}
          >
            Add Sample Data
          </Button>
        </Box>
      </Box>

      {/* Simple Search */}
      <Paper sx={{ p: 3, mb: 3 }}>
        <Stack direction="row" spacing={2} alignItems="center">
          <TextField
            fullWidth
            placeholder="Search by name, email, or comments..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            InputProps={{
              startAdornment: (
                <InputAdornment position="start">
                  <SearchIcon />
                </InputAdornment>
              ),
            }}
          />
          {searchTerm && (
            <Button variant="outlined" onClick={clearSearch}>
              Clear
            </Button>
          )}
        </Stack>
      </Paper>

      {/* Results Count */}
      <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
        Showing {filteredData.length} of {feedbackData.length} feedback entries
      </Typography>

      {/* Feedback Cards */}
      {filteredData.length === 0 ? (
        <Alert severity="info">
          {feedbackData.length === 0 
            ? "No feedback has been submitted yet." 
            : "No feedback matches your current filters."}
        </Alert>
      ) : (
        <Grid container spacing={3}>
          {filteredData.map((feedback, index) => (
            <Grid item xs={12} md={6} lg={4} key={index}>
              <Card sx={{ height: '100%', display: 'flex', flexDirection: 'column' }}>
                <CardContent sx={{ flexGrow: 1 }}>
                  {/* Header with name and rating */}
                  <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', mb: 2 }}>
                    <Box>
                      <Typography variant="h6" component="h3" gutterBottom>
                        <PersonIcon sx={{ mr: 1, verticalAlign: 'middle', fontSize: '1.2rem' }} />
                        {feedback.name}
                      </Typography>
                      <Typography variant="body2" color="text.secondary">
                        <EmailIcon sx={{ mr: 1, verticalAlign: 'middle', fontSize: '1rem' }} />
                        {feedback.email}
                      </Typography>
                    </Box>
                    <Box sx={{ textAlign: 'right' }}>
                      <Rating value={feedback.rating} readOnly size="small" />
                      <Typography variant="body2" color="text.secondary">
                        {feedback.rating}/5
                      </Typography>
                    </Box>
                  </Box>

                  <Divider sx={{ my: 2 }} />

                  {/* Course and Instructor */}
                  <Box sx={{ mb: 2 }}>
                    <Typography variant="body2" color="text.secondary" gutterBottom>
                      <SchoolIcon sx={{ mr: 1, verticalAlign: 'middle', fontSize: '1rem' }} />
                      Course & Instructor
                    </Typography>
                    <Typography variant="body1" gutterBottom>
                      <strong>{feedback.course}</strong>
                    </Typography>
                    <Typography variant="body2" color="text.secondary">
                      {feedback.instructor}
                    </Typography>
                  </Box>

                  {/* Recommendation */}
                  <Box sx={{ mb: 2 }}>
                    <Chip
                      label={`Recommend: ${feedback.recommend}`}
                      color={getRecommendColor(feedback.recommend)}
                      size="small"
                    />
                  </Box>

                  {/* Comments */}
                  <Box>
                    <Typography variant="body2" color="text.secondary" gutterBottom>
                      Comments:
                    </Typography>
                    <Typography 
                      variant="body2" 
                      sx={{ 
                        fontStyle: 'italic',
                        maxHeight: '100px',
                        overflow: 'hidden',
                        textOverflow: 'ellipsis',
                        display: '-webkit-box',
                        WebkitLineClamp: 4,
                        WebkitBoxOrient: 'vertical'
                      }}
                    >
                      {feedback.comments}
                    </Typography>
                  </Box>
                </CardContent>
              </Card>
            </Grid>
          ))}
        </Grid>
      )}
    </Container>
  );
}
