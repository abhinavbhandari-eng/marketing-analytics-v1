const express = require('express');
const path = require('path');
const generate = require('./api/generate');

const app = express();
const PORT = process.env.PORT || 3001; // Changed default port to 3001 to avoid conflicts

// Middleware
app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: true, limit: '10mb' }));

// Serve static files from the public directory
app.use(express.static(path.join(__dirname)));

// API routes
app.post('/api/generate', generate);

// Serve the main HTML file for all other routes (SPA behavior)
app.get('*', (req, res) => {
  res.sendFile(path.join(__dirname, 'meta-ads-copilot.html'));
});

// Error handling middleware
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ error: 'Something went wrong!' });
});

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});

module.exports = app;