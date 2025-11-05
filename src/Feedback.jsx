import React, { useState, useEffect } from "react";
import {
  Container,
  Box,
  Grid,
  TextField,
  Select,
  MenuItem,
  InputLabel,
  FormControl,
  RadioGroup,
  Radio,
  FormControlLabel,
  Rating,
  Slider,
  Checkbox,
  Typography,
  Button,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Snackbar,
  LinearProgress,
  FormHelperText,
  Stack
} from "@mui/material";

const courseOptions = ["DSA", "Operating Systems", "DBMS", "Networks"];
const instructorOptions = [
  "Prof. PRAVEEN",
  "Prof. ROHIT",
  "Prof. SINGH",
  "Prof. DAS"
];
const feedbackOptions = [
  "Lectures",
  "Labs",
  "Assignments",
  "Projects",
  "Others"
];

export default function FeedbackForm() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    course: "",
    instructor: "",
    recommend: "",
    rating: 0,
    pace: 0,
    workedWell: [],
    comments: "",
    consent: false
  });

  const [errors, setErrors] = useState({});
  const [openDialog, setOpenDialog] = useState(false);
  const [snackbarOpen, setSnackbarOpen] = useState(false);
  const [progress, setProgress] = useState(0);

  // Validation function
  const validate = (name, value) => {
    let errMsg = "";
    switch (name) {
      case "name":
        if (!value) errMsg = "Name is required.";
        else if (value.length < 2) errMsg = "Minimum 2 characters.";
        break;
      case "email":
        if (!value) errMsg = "Email is required.";
        else if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(value))
          errMsg = "Invalid email format.";
        break;
      case "course":
        if (!value) errMsg = "Please select a course.";
        break;
      case "instructor":
        if (!value) errMsg = "Instructor is required.";
        break;
      case "recommend":
        if (!value) errMsg = "Select Yes or No.";
        break;
      case "rating":
        if (value < 1) errMsg = "Rate the course.";
        break;
      case "pace":
        if (value < 1) errMsg = "Set course pace.";
        break;
      case "comments":
        if (!value) errMsg = "Comments are required.";
        else if (value.length < 50)
          errMsg = `Minimum 50 characters required. (${value.length})`;
        break;
      case "consent":
        if (!value) errMsg = "Consent is required.";
        break;
      default:
        errMsg = "";
    }
    return errMsg;
  };

  // Field change handler
  const handleInputChange = (field) => (event) => {
    let newValue = event?.target?.value;

    if (field === "workedWell") {
      const current = formData.workedWell;
      if (event.target.checked) {
        newValue = [...current, event.target.name];
      } else {
        newValue = current.filter((item) => item !== event.target.name);
      }
    }

    if (field === "consent") {
      newValue = event.target.checked;
    }

    setFormData((prev) => ({
      ...prev,
      [field]: newValue
    }));

    setErrors((prev) => ({
      ...prev,
      [field]: validate(field, newValue)
    }));
  };

  // For rating and pace sliders
  const handleRatingChange = (event, newValue) => {
    setFormData((prev) => ({
      ...prev,
      rating: newValue || 0
    }));
    setErrors((prev) => ({
      ...prev,
      rating: validate("rating", newValue || 0)
    }));
  };

  const handlePaceChange = (event, newValue) => {
    setFormData((prev) => ({
      ...prev,
      pace: newValue
    }));
    setErrors((prev) => ({
      ...prev,
      pace: validate("pace", newValue)
    }));
  };

  // Progress calculation
  useEffect(() => {
    const requiredFields = [
      "name",
      "email",
      "course",
      "instructor",
      "recommend",
      "rating",
      "pace",
      "comments",
      "consent"
    ];
    const filledCount = requiredFields.filter(
      (f) => formData[f] && validate(f, formData[f]) === ""
    ).length;
    setProgress((filledCount / requiredFields.length) * 100);
  }, [formData]);

  const isFormValid =
    Object.values(errors).every((e) => e === "") &&
    [ "name","email","course","instructor","recommend","rating","pace","comments","consent" ]
      .every((field) => formData[field] !== "" && formData[field] !== false && formData[field] !== 0);

  const handleSubmit = (event) => {
    event.preventDefault();
    setOpenDialog(true);
  };

  const handleConfirm = () => {
    const existing =
      JSON.parse(localStorage.getItem("feedback_submissions")) || [];
    localStorage.setItem(
      "feedback_submissions",
      JSON.stringify([...existing, formData])
    );
    setOpenDialog(false);
    setSnackbarOpen(true);
    setFormData({
      name: "",
      email: "",
      course: "",
      instructor: "",
      recommend: "",
      rating: 0,
      pace: 0,
      workedWell: [],
      comments: "",
      consent: false
    });
    setErrors({});
  };

  const handleCloseSnackbar = () => {
    setSnackbarOpen(false);
  };

  return (
    <Container maxWidth="sm" sx={{ mt: 4, mb: 8 }}>
      <Box sx={{ width: "100%" }}>
        <Typography variant="h4" component="h1" gutterBottom>
          Student Course Feedback
        </Typography>

        <LinearProgress
          variant="determinate"
          value={progress}
          sx={{ mb: 3 }}
        />

        <Box component="form" onSubmit={handleSubmit} noValidate>
          <Grid container spacing={2} direction="column">
            {/* Student Name */}
            <Grid item xs={12}>
              <TextField
                fullWidth
                label="Student Name"
                value={formData.name}
                onChange={handleInputChange("name")}
                error={!!errors.name}
                helperText={errors.name}
                required
              />
            </Grid>

            {/* Email */}
            <Grid item xs={12}>
              <TextField
                fullWidth
                type="email"
                label="Email"
                value={formData.email}
                onChange={handleInputChange("email")}
                error={!!errors.email}
                helperText={errors.email}
                required
              />
            </Grid>

            {/* Course Select */}
            <Grid item xs={12}>
              <FormControl fullWidth error={!!errors.course} required>
                <InputLabel>Course</InputLabel>
                <Select
                  value={formData.course}
                  label="Course"
                  onChange={handleInputChange("course")}
                >
                  {courseOptions.map((option) => (
                    <MenuItem key={option} value={option}>
                      {option}
                    </MenuItem>
                  ))}
                </Select>
                <FormHelperText>{errors.course}</FormHelperText>
              </FormControl>
            </Grid>

            {/* Instructor Select dropdown */}
            <Grid item xs={12}>
              <FormControl fullWidth error={!!errors.instructor} required>
                <InputLabel>Instructor</InputLabel>
                <Select
                  value={formData.instructor}
                  label="Instructor"
                  onChange={handleInputChange("instructor")}
                >
                  {instructorOptions.map((option) => (
                    <MenuItem key={option} value={option}>
                      {option}
                    </MenuItem>
                  ))}
                </Select>
                <FormHelperText>{errors.instructor}</FormHelperText>
              </FormControl>
            </Grid>

            {/* Recommend RadioGroup */}
            <Grid item xs={12}>
              <FormControl component="fieldset" error={!!errors.recommend} required>
                <Typography id="recommend-label" gutterBottom>
                  Would you recommend this course?
                </Typography>
                <RadioGroup
                  row
                  aria-labelledby="recommend-label"
                  value={formData.recommend}
                  onChange={handleInputChange("recommend")}
                >
                  <FormControlLabel value="Yes" control={<Radio />} label="Yes" />
                  <FormControlLabel value="No" control={<Radio />} label="No" />
                </RadioGroup>
                <FormHelperText>{errors.recommend}</FormHelperText>
              </FormControl>
            </Grid>

            {/* Overall Rating */}
            <Grid item xs={12}>
              <FormControl error={!!errors.rating} required>
                <Typography component="legend">Overall Rating</Typography>
                <Rating
                  name="rating"
                  value={formData.rating}
                  onChange={handleRatingChange}
                />
                <FormHelperText>{errors.rating}</FormHelperText>
              </FormControl>
            </Grid>

            {/* Course Pace Slider */}
            <Grid item xs={12}>
              <FormControl fullWidth error={!!errors.pace} required>
                <Typography gutterBottom>Pace of the course</Typography>
                <Slider
                  value={formData.pace}
                  onChange={handlePaceChange}
                  valueLabelDisplay="on"
                  step={1}
                  marks
                  min={0}
                  max={10}
                  aria-label="Pace of the course"
                />
                <FormHelperText>{errors.pace}</FormHelperText>
              </FormControl>
            </Grid>

            {/* What worked well Checkbox group */}
            <Grid item xs={12}>
              <FormControl component="fieldset">
                <Typography gutterBottom>What worked well?</Typography>
                <Stack direction="row" spacing={1}>
                  {feedbackOptions.map((option) => (
                    <FormControlLabel
                      key={option}
                      control={
                        <Checkbox
                          checked={formData.workedWell.includes(option)}
                          onChange={handleInputChange("workedWell")}
                          name={option}
                        />
                      }
                      label={option}
                    />
                  ))}
                </Stack>
              </FormControl>
            </Grid>

            {/* Comments multiline */}
            <Grid item xs={12}>
              <TextField
                fullWidth
                multiline
                minRows={4}
                label="Comments"
                value={formData.comments}
                onChange={handleInputChange("comments")}
                error={!!errors.comments}
                helperText={
                  errors.comments ? errors.comments : `${formData.comments.length} characters`
                }
                required
              />
            </Grid>

            {/* Consent checkbox */}
            <Grid item xs={12}>
              <FormControl error={!!errors.consent} required>
                <FormControlLabel
                  control={
                    <Checkbox
                      checked={formData.consent}
                      onChange={handleInputChange("consent")}
                    />
                  }
                  label="I agree to share this feedback with the instructor"
                />
                <FormHelperText>{errors.consent}</FormHelperText>
              </FormControl>
            </Grid>

            {/* Submit Button */}
            <Grid item xs={12}>
              <Button
                variant="contained"
                color="primary"
                type="submit"
                disabled={!isFormValid}
                fullWidth
              >
                Submit
              </Button>
            </Grid>
          </Grid>
        </Box>

        {/* Confirmation Dialog */}
        <Dialog open={openDialog} onClose={() => setOpenDialog(false)} maxWidth="sm" fullWidth>
          <DialogTitle>Confirm Feedback Submission</DialogTitle>
          <DialogContent dividers>
            <Typography><strong>Student Name:</strong> {formData.name}</Typography>
            <Typography><strong>Email:</strong> {formData.email}</Typography>
            <Typography><strong>Course:</strong> {formData.course}</Typography>
            <Typography><strong>Instructor:</strong> {formData.instructor}</Typography>
            <Typography><strong>Recommend:</strong> {formData.recommend}</Typography>
            <Typography><strong>Overall Rating:</strong> {formData.rating}</Typography>
            <Typography><strong>Pace of the course:</strong> {formData.pace}</Typography>
            <Typography><strong>What worked well:</strong> {formData.workedWell.join(", ") || "None"}</Typography>
            <Typography><strong>Comments:</strong> {formData.comments}</Typography>
            <Typography><strong>Consent given:</strong> {formData.consent ? "Yes" : "No"}</Typography>
          </DialogContent>
          <DialogActions>
            <Button onClick={() => setOpenDialog(false)}>Cancel</Button>
            <Button variant="contained" onClick={handleConfirm}>
              Confirm
            </Button>
          </DialogActions>
        </Dialog>

        {/* Success Snackbar */}
        <Snackbar
          open={snackbarOpen}
          autoHideDuration={3000}
          onClose={handleCloseSnackbar}
          message="Feedback submitted successfully!"
          anchorOrigin={{ vertical: "bottom", horizontal: "center" }}
        />
      </Box>
    </Container>
  );
}
