# RepoLens — GitHub Repository Analyzer

RepoLens is a web-based application that analyzes public GitHub repositories and presents important repository information in a single dashboard. It helps users understand a repository's structure, technologies, documentation, and maintenance status without manually exploring multiple files.

## Official Demo

**[Click Here to Open RepoLens](https://YOUR-RENDER-SERVICE-NAME.onrender.com)**

Open the live application, enter any public GitHub repository URL, and click **Analyze Repository** to view its analysis.

## Features

- **Repository Overview** – Displays repository name, description, stars, and forks.
- **Language Analysis** – Shows the programming languages used in the repository.
- **Recent Commits** – Displays recent commit information.
- **File Explorer** – Provides a preview of the repository's file structure.
- **README Analysis** – Checks README headings and important documentation sections.
- **Repository Health Score** – Evaluates basic project setup and documentation checks.
- **Project Type Detection** – Identifies the likely project type using repository files.
- **Maintenance Analysis** – Displays repository activity and maintenance-related information.
- **Improvement Suggestions** – Provides suggestions based on detected repository information.

## Technology Stack

| Technology | Purpose |
|---|---|
| HTML | Structures the frontend |
| CSS | Styles the application |
| JavaScript | Handles frontend interactions |
| Node.js | Runs the backend environment |
| Express.js | Handles server requests and API routes |
| GitHub REST API | Retrieves repository information |

## Requirements

- Node.js 18 or later (Node.js 20 LTS or newer recommended)
- npm
- Internet connection

## Installation and Setup

To run RepoLens locally:

1. Clone the repository:

   ```bash
   git clone https://github.com/Chitrita189/RepoLens.git
   ```

2. Navigate to the project folder:

   ```bash
   cd RepoLens
   ```

3. Install dependencies:

   ```bash
   npm install
   ```

4. Start the application:

   ```bash
   npm start
   ```

5. Open your browser and visit:

   ```text
   http://localhost:5000
   ```

For development with automatic server restart, run:

```bash
npm run dev
```

## How to Use

1. Open the RepoLens application.
2. Enter a public GitHub repository URL.
3. Click the **Analyze Repository** button.
4. Wait for the repository information to load.
5. Explore the dashboard to view repository details, languages, commits, files, README checks, health score, and suggestions.

## Project Structure

```text
RepoLens/
│
├── backend/
│   ├── server.js
│   └── github.js
│
├── frontend/
│   ├── index.html
│   ├── style.css
│   └── script.js
│
├── .gitignore
├── package.json
├── package-lock.json
└── README.md
```

## Repository Health Score

RepoLens calculates a basic repository health score using predefined checks related to:

- README documentation
- `.gitignore` file
- License file
- Test files
- Dependency configuration

The score provides a basic indication of repository setup. It does not measure code quality, security, or overall software reliability.

## Limitations

- Currently supports public GitHub repositories only.
- Repository information depends on the availability of the GitHub REST API.
- GitHub API rate limits may affect requests.
- The file explorer displays a limited preview of repository files.
- README analysis checks for headings and section keywords rather than evaluating documentation quality.
- The health score is based on predefined checks and is not a complete quality assessment.

## Future Improvements

- Add support for private repositories.
- Introduce more detailed code quality checks.
- Improve documentation analysis.
- Add automated testing and security checks.
- Provide downloadable repository analysis reports.

## Source Code

**[View RepoLens on GitHub](https://github.com/Chitrita189/RepoLens)**

