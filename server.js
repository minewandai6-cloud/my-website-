const express = require('express');
const cors = require('cors');
const path = require('path');
const OpenAI = require('openai');

const app = express();
app.use(cors());
app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY
});

// Test if backend is alive
app.get('/api/test', (req, res) => {
  res.json({ message: "Glovexa Backend is LIVE ✅" });
});

// Generate Image
app.post('/api/generate-image', async (req, res) => {
  try {
    const { prompt } = req.body;
    if(!prompt) return res.json({ error: "No prompt" });

    const result = await openai.images.generate({
      model: "dall-e-3",
      prompt: prompt,
      size: "1024x1024",
      n: 1
    });

    res.json({ imageUrl: result.data[0].url });
  } catch(e) {
    console.log(e);
    res.json({ error: e.message });
  }
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log("Server running on " + PORT);
});