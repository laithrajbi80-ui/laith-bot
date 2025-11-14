const express = require("express");
const app = express();
const bot = require("./app"); // هذا يستدعي البوت من app.js

app.get("/", (req, res) => {
  res.send("Bot is running!");
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log("Server is running on port " + PORT);
});
