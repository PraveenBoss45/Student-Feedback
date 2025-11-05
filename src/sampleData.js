// Sample feedback data to populate the storage page
export const sampleFeedbackData = [
  {
    name: "Sarah Johnson",
    email: "sarah.johnson@email.com",
    course: "DSA",
    instructor: "Prof. PRAVEEN",
    recommend: "Yes",
    rating: 5,
    pace: 8,
    workedWell: ["Lectures", "Assignments", "Projects"],
    comments: "Excellent course! Professor Praveen explained complex algorithms very clearly. The assignments were challenging but fair, and the projects really helped solidify my understanding of data structures. The pace was perfect - not too fast, not too slow. I would definitely recommend this course to other students.",
    consent: true
  },
  {
    name: "Michael Chen",
    email: "michael.chen@email.com",
    course: "Operating Systems",
    instructor: "Prof. ROHIT",
    recommend: "Yes",
    rating: 4,
    pace: 7,
    workedWell: ["Lectures", "Labs"],
    comments: "Great course with practical labs that really helped understand OS concepts. Professor Rohit's teaching style is engaging and he provides excellent examples. The lab sessions were particularly valuable for hands-on learning. Some topics were a bit challenging but overall very well structured.",
    consent: true
  },
  {
    name: "Emily Rodriguez",
    email: "emily.rodriguez@email.com",
    course: "DBMS",
    instructor: "Prof. SINGH",
    recommend: "No",
    rating: 2,
    pace: 9,
    workedWell: ["Lectures"],
    comments: "The course content is important but the pace was too fast for me. Professor Singh covers a lot of material quickly and I found it difficult to keep up. The lectures are informative but I would have benefited from more practical examples and slower progression through complex topics.",
    consent: true
  },
  {
    name: "David Kim",
    email: "david.kim@email.com",
    course: "Networks",
    instructor: "Prof. DAS",
    recommend: "Yes",
    rating: 5,
    pace: 6,
    workedWell: ["Lectures", "Labs", "Assignments", "Projects"],
    comments: "Outstanding course! Professor Das has a deep understanding of networking concepts and explains them in a way that's easy to follow. The lab assignments were excellent for practical learning. The course pace was perfect and the projects were well-designed to reinforce the theoretical concepts.",
    consent: true
  },
  {
    name: "Lisa Wang",
    email: "lisa.wang@email.com",
    course: "DSA",
    instructor: "Prof. PRAVEEN",
    recommend: "Yes",
    rating: 4,
    pace: 7,
    workedWell: ["Lectures", "Assignments"],
    comments: "Very good course with comprehensive coverage of data structures and algorithms. Professor Praveen is knowledgeable and patient with student questions. The assignments were well-designed to test understanding. I would have liked more practice problems, but overall a solid course.",
    consent: true
  },
  {
    name: "James Wilson",
    email: "james.wilson@email.com",
    course: "Operating Systems",
    instructor: "Prof. ROHIT",
    recommend: "Yes",
    rating: 3,
    pace: 8,
    workedWell: ["Labs", "Projects"],
    comments: "The course covers important OS concepts but some topics were quite challenging. Professor Rohit is helpful but the theoretical parts could use more examples. The lab sessions were the most valuable part of the course. Overall decent but could be improved with better pacing.",
    consent: true
  }
];

// Function to add sample data to localStorage
export const addSampleDataToStorage = () => {
  const existingData = JSON.parse(localStorage.getItem("feedback_submissions")) || [];
  const combinedData = [...existingData, ...sampleFeedbackData];
  localStorage.setItem("feedback_submissions", JSON.stringify(combinedData));
  return combinedData;
};

