const express = require("express");
const bodyParser = require("body-parser");
const cors = require("cors");
const crypto = require("crypto");

const app = express();
app.use(cors());
app.use(bodyParser.json());

const algorithm = "aes-256-cbc";
const key = crypto.randomBytes(32);
const iv = crypto.randomBytes(16);

app.post("/encrypt", (req, res) => {
    const { text } = req.body;
    if (!text) return res.status(400).send({ error: "Text is required!" });

    const cipher = crypto.createCipheriv(algorithm, key, iv);
    let encryptedText = cipher.update(text, "utf-8", "hex");
    encryptedText += cipher.final("hex");

    res.send({ encryptedText });
});

app.post("/decrypt", (req, res) => {
    const { text } = req.body;
    if (!text) return res.status(400).send({ error: "Text is required!" });

    const decipher = crypto.createDecipheriv(algorithm, key, iv);
    let decryptedText = decipher.update(text, "hex", "utf-8");
    decryptedText += decipher.final("utf-8");

    res.send({ decryptedText });
});

const PORT = 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
