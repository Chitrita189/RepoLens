
const express = require("express");
const path = require("path");
const analyzeRepository = require("./github");

const app = express();
const PORT = process.env.PORT || 5000;

app.use(express.json());

app.use(express.static(path.join(__dirname, "../frontend")));

app.get("/api/analyze", async (req, res) => {
    try {
        const { url } = req.query;

        if (!url) {
            return res.status(400).json({
                error: "Please provide a GitHub repository URL."
            });
        }

        const parsedUrl = new URL(url);

        if (parsedUrl.hostname !== "github.com") {
            return res.status(400).json({
                error: "Please enter a valid GitHub URL."
            });
        }

        const parts = parsedUrl.pathname
            .split("/")
            .filter(Boolean);

        if (parts.length !== 2) {
            return res.status(400).json({
                error: "Enter a repository URL with owner and name."
            });
        }

        const owner = parts[0];
        const repo = parts[1].replace(/\.git$/, "");

        const result = await analyzeRepository(owner, repo);

        res.json(result);

    } catch (error) {
        res.status(500).json({
            error: error.message || "Analysis failed."
        });
    }
});

app.listen(PORT, () => {
    console.log(`RepoLens running at http://localhost:${PORT}`);
});
