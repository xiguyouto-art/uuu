const express = require("express");
const app = express();

app.use(express.json());

// チャットログ保存
let logs = [];

// Roblox → 送信
app.post("/chat", (req, res) => {
  if (!req.body) return res.send("no data");

  const data = {
    player: req.body.player || "unknown",
    message: req.body.message || "",
    time: Date.now()
  };

  logs.push(data);

  // 最大100件保持
  if (logs.length > 100) logs.shift();

  res.send("OK");
});

// Roblox / Discord → 取得
app.get("/chat", (req, res) => {
  res.json(logs);
});

// サーバー起動
app.listen(process.env.PORT || 3000, () => {
  console.log("Roblox-Discord bridge running");
});
