const express = require("express");
const app = express();

app.use(express.urlencoded({ extended: true }));

app.post("/whatsapp", (req, res) => {
  const msg = (req.body.Body || "").toLowerCase();
  let reply = "";

  if (msg.includes("hello")) {
    reply = "Hello 👋 I am your Study AI bot!";
  } else {
    reply = "🤖 Ask me any question!";
  }

  res.set("Content-Type", "text/xml");
  res.send(`<Response><Message>${reply}</Message></Response>`);
});

app.get("/", (req, res) => {
  res.send("Bot is running");
});

app.listen(process.env.PORT || 3000, () => {
  console.log("Server running");
});
