const axios = require("axios");
require("dotenv").config();

async function test() {
  try {
    const res = await axios.post(
      "https://openrouter.ai/api/v1/chat/completions",
      {
        model: "openai/gpt-oss-20b:free",
        messages: [
          {
            role: "user",
            content: "Say Hello",
          },
        ],
      },
      {
        headers: {
          Authorization: `Bearer ${process.env.OPENROUTER_API_KEY}`,
          "Content-Type": "application/json",
        },
      }
    );

    console.log(res.data);
  } catch (err) {
    console.log("STATUS:", err.response?.status);
    console.log(err.response?.data);
  }
}

test();