import express from "express";
import axios from "axios";
import cors from "cors"

const app = express();
const PORT = 3000;

const GEMINI_API_KEY = "AIzaSyCcWvGIAtSiO5UCEmAA_1pW29ymXSd5Cu0"; 

app.use(express.json());
app.use(cors())

app.post("/ask", async (req, res) => {
  const { prompt } = req.body;

  if (!prompt) {
    return res.status(400).json({ error: "Prompt berilishi kerak!" });
  }

  try {
    const response = await axios.post(
      "https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent",
      {
        contents: [
          {
            parts: [{ text: prompt }],
          },
        ],
      },
      {
        headers: {
          "Content-Type": "application/json",
          "X-goog-api-key": GEMINI_API_KEY,
        },
      }
    );

    const output =
      response.data?.candidates?.[0]?.content?.parts?.[0]?.text || "Javob yo‘q";

    res.json({ answer: output });
  } catch (error) {
    console.error("Xatolik:", error.response?.data || error.message);
    res.status(500).json({
      error: error.response?.data || error.message,
    });
  }
});

app.listen(PORT, () => {
  console.log(`✅ Server http://localhost:${PORT} da ishlayapti`);
});
