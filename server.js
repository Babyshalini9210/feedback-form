const express = require('express');
const path = require('path');
const app = express();
const PORT = 3000;

let feedbacks = [];

// Middleware to parse JSON
app.use(express.json());
// Serve static files
app.use(express.static(path.join(__dirname, 'public')));

// API endpoint to receive feedback
app.post('/api/feedback', (req, res) => {
  const { name, message } = req.body;
  if (name && message) {
    feedbacks.push({ name, message });
    res.json({ success: true, msg: 'Feedback received!' });
  } else {
    res.status(400).json({ success: false, msg: 'Please provide name and message.' });
  }
});

// Start server
app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});
