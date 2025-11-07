import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import OpenAI from "openai";

dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());

const client = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

app.post("/api/chat", async (req, res) => {
  const { message } = req.body;
  console.log("User:", message);

  try {
    const completion = await client.chat.completions.create({
      model: "gpt-4o-mini", // or "gpt-4-turbo" / "gpt-3.5-turbo"
      messages: [{ role: "user", content: message }],
    });

    const aiReply = completion.choices[0].message.content;
    res.json({ reply: aiReply });
  } catch (error) {
    console.error("Error from OpenAI:", error);
    res.status(500).json({ reply: "⚠️ Error connecting to AI model." });
  }
});

app.listen(5000, () => console.log("✅ Server running on http://localhost:5000"));
