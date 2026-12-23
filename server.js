const express = require("express");

const app = express();
app.use(express.json());

app.get("/", (req, res) => {
  res.send("LUNA IA está funcionando correctamente 🌙");
});

app.get("/webhook", (req, res) => {
  res.send("Servidor LUNA IA activo");
});

app.post("/webhook", (req, res) => {
  console.log("Mensaje recibido de WhatsApp:", req.body);
  res.sendStatus(200);
});

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(`LUNA IA funcionando en puerto ${PORT}`);
});
