import express from "express";
import fetch from "node-fetch";
import cors from "cors";

const app = express();
app.use(cors()); // 允許前端呼叫
app.use(express.json());

app.post("/translate", async (req, res) => {
    try {
        const response = await fetch("https://fog.ephermis.com/translate", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(req.body)
        });
        const data = await response.json();
        res.json(data);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

app.listen(3000, () => console.log("Proxy running on http://localhost:3000"));