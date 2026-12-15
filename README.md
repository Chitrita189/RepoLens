# RepoLens — GitHub Repository Analyzer

RepoLens is a student project that analyzes public GitHub repositories and presents repository information in one dashboard.

## Features

- Repository overview, including stars, forks and description
- Programming language breakdown
- Recent commit information
- Repository file-tree preview
- README heading and section checks
- Basic repository setup checks and health score
- Project-type and dependency-file detection
- Repository maintenance analysis
- Improvement suggestions based on detected repository information

## Technology Stack

- **HTML** – Structures the frontend.
- **CSS** – Styles the application and its layout.
- **JavaScript** – Handles frontend interactions and displays repository analysis results.
- **Node.js** – Runs the backend environment.
- **Express.js** – Handles server requests and API routes.
- **GitHub REST API** – Fetches repository information.

## Requirements

- Node.js 18 or later (Node.js 20 LTS or newer is recommended).
- Internet connection.

## Installation and Setup

1. Clone or download this repository.
2. Open the project folder in a terminal.
3. Install the required dependencies:

   ```bash
   npm install
   ```

4. Start the application:

   ```bash
   npm start
   ```

5. Open the following URL in your browser:

   ```text
   http://localhost:5000
   ```

For development with automatic server restart, use:

```bash
npm run dev
```

## How to Use

1. Open RepoLens in your browser.
2. Enter a public GitHub repository URL in this
