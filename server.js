const express = require("express");

const app = express();
app.use(express.json());

const VERIFY_TOKEN = process.env.VERIFY_TOKEN;
const WHATSAPP_TOKEN = process.env.WHATSAPP_TOKEN;
const PHONE_NUMBER_ID = process.env.PHONE_NUMBER_ID;
const API_VERSION = process.env.GRAPH_API_VERSION;

app.get("/", (req, res) => {
  res.send("LUNA IA está funcionando 🌙");
});

app.get("/webhook", (req, res) => {
  const mode = req.query["hub.mode"];
  const token = req.query["hub.verify_token"];
  const challenge = req.query["hub.challenge"];

  if (mode === "subscribe" && token === VERIFY_TOKEN) {
    return res.status(200).send(challenge);
  }

  return res.sendStatus(403);
});

async function responderWhatsApp(numero, mensaje) {
  const url =
    `https://graph.facebook.com/${API_VERSION}/${PHONE_NUMBER_ID}/messages`;

  const respuesta = await fetch(url, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${WHATSAPP_TOKEN}`,
      "Content-Type": "application/json"
    },
    body: JSON.stringify({
      messaging_product: "whatsapp",
      to: numero,
      type: "text",
      text: { body: mensaje }
    })
  });

  const resultado = await respuesta.json();

  console.log("Respuesta de Meta:", resultado);

  if (!respuesta.ok) {
    throw new Error(JSON.stringify(resultado));
  }
}

app.post("/webhook", (req, res) => {
  res.sendStatus(200);

  const entradas = req.body.entry || [];

  for (const entrada of entradas) {
    for (const cambio of entrada.changes || []) {
      const mensajes = cambio.value.messages || [];

      for (const mensaje of mensajes) {
        if (mensaje.type === "text") {
          const numero = mensaje.from;

          responderWhatsApp(
            numero,
            "¡Hola! Soy Luna IA 🌙 Gracias por comunicarte con nosotros. ¿En qué podemos ayudarte?"
          ).catch(error => console.error(error));
        }
      }
    }
  }
});

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(`LUNA IA funcionando en puerto ${PORT}`);
});
