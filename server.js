const express = require("express");
const path = require("path");
require("dotenv").config();

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());

app.use(express.static(path.join(__dirname, "public")));

app.get("/api/health", (req, res) => {
    res.json({
        message: "TravelGo server is running successfully!"
    });
});

app.listen(PORT, () => {
    console.log(`TravelGo is running at http://localhost:${PORT}`);
});
app.use(express.static(path.join(__dirname, "public")));