// Import express and ngrok
const express = require("express");
const ngrok = require("@ngrok/ngrok");

const app = express();
const PORT = 5000;

// Default route
app.get("/", (req, res) => {
  res.send("Hello, server is running and accessible via ngrok!");
});

// Start server
app.listen(PORT, async () => {
  console.log('✅ Server is running locally at http://localhost:5000');

  try {
    // Connect ngrok tunnel
    const listener = await ngrok.connect({ addr: PORT, authtoken_from_env: true });
    console.log('🌍 Public URL: ${listener.url()}');
  } catch (err) {
    console.error("❌ Error starting ngrok:", err);
  }
});