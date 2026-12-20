const express = require("express");
const sqlite3 = require("sqlite3").verbose();
const path = require("path");

const app = express();
const PORT = 3000;

// Read JSON data from the frontend
app.use(express.json());

// Connect to SQLite database
const db = new sqlite3.Database(
    path.join(__dirname, "portfolio.db"),
    (err) => {
        if (err) {
            console.error("Database connection failed:", err.message);
        } else {
            console.log("Connected to SQLite database!");
        }
    }
);

// Create contact table
db.run(`
    CREATE TABLE IF NOT EXISTS contacts (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        name TEXT NOT NULL,
        email TEXT NOT NULL,
        message TEXT NOT NULL
    )
`);

// Display portfolio website
app.get("/", (req, res) => {
    res.sendFile(path.join(__dirname, "../index.html"));
});

app.get("/style.css", (req, res) => {
    res.sendFile(path.join(__dirname, "../style.css"));
});

app.get("/script.js", (req, res) => {
    res.sendFile(path.join(__dirname, "../script.js"));
});

// Save contact form information
app.post("/api/contact", (req, res) => {
    const { name, email, message } = req.body;

    if (!name || !email || !message) {
        return res.status(400).json({
            success: false,
            message: "Please fill in all fields."
        });
    }

    const sql = `
        INSERT INTO contacts (name, email, message)
        VALUES (?, ?, ?)
    `;

    db.run(sql, [name, email, message], function (err) {
        if (err) {
            return res.status(500).json({
                success: false,
                message: "Unable to save your message."
            });
        }

        res.json({
            success: true,
            message: "Your message was saved successfully!"
        });
    });
});

// Start server
app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
});
