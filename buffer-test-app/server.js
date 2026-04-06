require("dotenv").config();

const express = require("express");
const axios = require("axios");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());

const ACCESS_TOKEN = process.env.BUFFER_ACCESS_TOKEN;
const ORG_ID = process.env.ORG_ID;

// Test route
app.get("/", (req, res) => {
  res.send("Server running 🚀");
});

// ✅ GraphQL POST (fixed)
app.post("/post", async (req, res) => {
  const { text } = req.body;

  try {
    const response = await axios.post(
      "https://api.buffer.com/graphql",
      {
        query: `
          mutation {
            createIdea(input: {
              organizationId: "${ORG_ID}",
              content: {
                text: "${text}"
              }
            }) {
              id
              content {
                text
              }
            }
          }
        `
      },
      {
        headers: {
          Authorization: `Bearer ${ACCESS_TOKEN}`,
          "Content-Type": "application/json"
        }
      }
    );

    res.json(response.data);
  } catch (error) {
    console.error(error.response?.data || error.message);
    res.status(500).json(error.response?.data || error.message);
  }
});

// Start server
app.listen(3000, () => {
  console.log("Server running on http://localhost:3000");
});