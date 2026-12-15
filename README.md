 HEAD
# RepoLens — GitHub Repository Analyzer

RepoLens is a student project that analyzes public GitHub repositories and presents repository information in one dashboard.

## Features

- Repository overview, stars, forks and description
- Programming-language breakdown from GitHub
- Recent commit information
- Repository file-tree preview
- README heading and section checks
- Basic repository setup checks and a weighted score
- Project-type and dependency-file detection
- Maintenance details based on repository timestamps
- Improvement suggestions based on detected repository signals

## Technology Stack

- HTML, CSS and JavaScript for the frontend
- Node.js and Express.js for the backend
- GitHub REST API as the repository data source

## Requirements

- Node.js 18 or later (Node.js 20 LTS or newer is recommended)
- Internet connection

## Run locally

1. Extract or clone the project.
2. Open a terminal in the `RepoLens` folder.
3. Install dependencies: `npm install`
4. Start the application: `npm start`
5. Open `http://localhost:5000` in your browser.

For development with automatic restart, run `npm run dev`.

## How to use

Paste a public repository URL in this format: `https://github.com/owner/repository`, then select **Analyze Repository**. Private repositories are not supported by this version.

## Understanding the score

The score is a basic repository setup and organization indicator based on visible signals such as README, `.gitignore`, license, tests, dependency configuration and documentation. It is not a measure of code correctness, security, performance or overall software quality. A missing signal does not always mean a project is poor; some projects legitimately use different conventions.

## Current limitations

- GitHub's unauthenticated API has request limits. If the limit is reached, wait and try again later.
- The file-tree endpoint can return a truncated tree for very large repositories.
- Project-type and test detection use file names and common conventions, so results are best-effort.
- README section checks search for common keywords and cannot judge writing quality.
- Maintenance status uses the repository's latest push date; it does not prove that a project is actively maintained.
- The analyzer does not execute repository code or perform a security audit.

## Project structure

```text
RepoLens/
├── backend/
│   ├── github.js
│   └── server.js
├── frontend/
│   ├── index.html
│   ├── script.js
│   └── style.css
├── .gitignore
├── package.json
└── README.md
```

# RepoLens
origin/main
