const express = require("express");
const router = express.Router();

router.post("/chat", async (req, res) => {
  const { message } = req.body;
  console.log("REQ BODY:", message);

  try {
    const response = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent?key=${process.env.GEMINI_API_KEY}`,
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          contents: [
            {
              parts: [{ text: message }]
            }
          ]
        })
      }
    );

    const data = await response.json();

    res.json({
      reply: data.candidates[0].content.parts[0].text
    });
  } catch (err) {
    console.error("GEMINI ERROR:", err);
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;