# RepoLens — GitHub Repository Analyzer

RepoLens is a web-based application that analyzes public GitHub repositories and presents important repository information in a single dashboard. It helps users understand repository structure, technologies, documentation, and maintenance status.

## Working Demo

**[Live Demo – RepoLens](PASTE_YOUR_ACTUAL_RENDER_URL_HERE)**

Open the application, enter any public GitHub repository URL, and click **Analyze Repository** to view its analysis.

## Features

- **Repository Overview** – Displays repository name, description, stars, and forks.
- **Language Analysis** – Shows programming languages used in the repository.
- **Recent Commits** – Displays recent commit information.
- **File Explorer** – Provides a preview of the repository's file structure.
- **README Analysis** – Checks README headings and important documentation sections.
- **Repository Health Score** – Evaluates basic project setup and documentation.
- **Project Type Detection** – Identifies the likely project type using repository files.
- **Maintenance Analysis** – Displays repository activity and maintenance information.
- **Improvement Suggestions** – Provides suggestions based on detected repository information.

## Technology Stack

| Technology | Purpose |
|---|---|
| HTML | Frontend structure |
| CSS | Application styling |
| JavaScript | Frontend interactions |
| Node.js | Backend runtime |
| Express.js | Server and API routes |
| GitHub REST API | Repository data retrieval |

## Requirements

- Node.js 18 or later
- npm
- Internet connection

## Installation and Setup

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

5. Open your browser:

   ```text
   http://localhost:5000
   ```

For development:

```bash
npm run dev
```

## How to Use

1. Open RepoLens.
2. Enter a public GitHub repository URL.
3. Click **Analyze Repository**.
4. View the repository analysis dashboard.
5. Explore repository details, languages, commits, files, README checks, health score, and improvement suggestions.

## Project Structure

```text
RepoLens/
├── backend/
│   ├── server.js
│   └── github.js
├── frontend/
│   ├── index.html
│   ├── style.css
│   └── script.js
├── .gitignore
├── package.json
├── package-lock.json
└── README.md
```

## Repository Health Score

RepoLens calculates a basic health score using predefined checks for:

- README documentation
- `.gitignore` file
- License file
- Test files
- Dependency configuration

The score indicates basic repository setup and does not measure overall code quality or security.

## Limitations

- Supports public GitHub repositories only.
- Depends on GitHub REST API availability and rate limits.
- Displays a limited preview of repository files.
- README analysis checks headings and section keywords rather than documentation quality.
- The health score is based on predefined checks and is not a complete quality assessment.

## Future Improvements

- Support for private repositories.
- More detailed code quality analysis.
- Improved documentation analysis.
- Automated testing and security checks.
- Downloadable repository analysis reports.



