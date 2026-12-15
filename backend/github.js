
async function analyzeRepository(owner, repo) {
    const baseUrl = `https://api.github.com/repos/${owner}/${repo}`;

    const headers = {
        "Accept": "application/vnd.github+json"
    };

    // Fetch repository information
    const repoResponse = await fetch(baseUrl, { headers });

    if (!repoResponse.ok) {
        if (repoResponse.status === 404) {
            throw new Error("Repository not found or unavailable.");
        }

        if (repoResponse.status === 403) {
            throw new Error("GitHub API rate limit reached. Try again later.");
        }

        throw new Error("Unable to access this repository.");
    }

    const repository = await repoResponse.json();

    // Fetch additional repository data
    const [
        languageResponse,
        commitsResponse,
        treeResponse,
        readmeResponse
    ] = await Promise.all([
        fetch(`${baseUrl}/languages`, { headers }),
        fetch(`${baseUrl}/commits?per_page=5`, { headers }),
        fetch(
            `${baseUrl}/git/trees/${encodeURIComponent(repository.default_branch)}?recursive=1`,
            { headers }
        ),
        fetch(`${baseUrl}/readme`, { headers })
    ]);

    if (
        !languageResponse.ok ||
        !commitsResponse.ok ||
        !treeResponse.ok
    ) {
        throw new Error("Could not fetch repository analysis.");
    }

    const languages = await languageResponse.json();
    const commits = await commitsResponse.json();
    const treeData = await treeResponse.json();

    // Read README
    let readmeContent = "";

    if (readmeResponse.ok) {
        const readmeData = await readmeResponse.json();

        if (readmeData.content) {
            readmeContent = Buffer.from(
                readmeData.content,
                "base64"
            ).toString("utf-8");
        }
    }

    const headings =
        readmeContent.match(/^#{1,6}\s+.+$/gm) || [];

    const sections = {
        installation: /installation|setup|getting started/i.test(readmeContent),
        features: /features/i.test(readmeContent),
        usage: /usage|how to use/i.test(readmeContent),
        technologies: /technologies|tech stack|built with/i.test(readmeContent),
        contribution: /contribut/i.test(readmeContent)
    };

    // Repository files
    const files = treeData.tree || [];

    const filePaths = files
        .filter(file => file.type === "blob")
        .map(file => file.path.toLowerCase());

    // Detect project types
    const projectTypes = [];

    if (filePaths.some(path => path.endsWith(".java"))) {
        projectTypes.push("Java");
    }

    if (filePaths.some(path => path.endsWith(".py"))) {
        projectTypes.push("Python");
    }

    if (filePaths.some(path =>
        path.endsWith(".js") || path.endsWith(".jsx")
    )) {
        projectTypes.push("JavaScript");
    }

    if (filePaths.some(path =>
        path.endsWith(".ts") || path.endsWith(".tsx")
    )) {
        projectTypes.push("TypeScript");
    }

    if (filePaths.some(path =>
        path.endsWith(".html") || path.endsWith(".css")
    )) {
        projectTypes.push("HTML/CSS");
    }

    if (filePaths.includes("pom.xml")) {
        projectTypes.push("Maven");
    }

    if (filePaths.includes("package.json")) {
        projectTypes.push("Node.js");
    }

    if (filePaths.includes("pyproject.toml")) {
        projectTypes.push("Python project configuration");
    }

    if (filePaths.includes("go.mod")) {
        projectTypes.push("Go");
    }

    if (filePaths.includes("cargo.toml")) {
        projectTypes.push("Rust");
    }

    if (
        filePaths.includes("build.gradle") ||
        filePaths.includes("build.gradle.kts")
    ) {
        projectTypes.push("Gradle");
    }

    if (filePaths.includes("composer.json")) {
        projectTypes.push("PHP");
    }

    if (filePaths.includes("gemfile")) {
        projectTypes.push("Ruby");
    }

    if (filePaths.some(path => path.includes("vite.config."))) {
        projectTypes.push("Vite");
    }

    if (projectTypes.length === 0) {
        projectTypes.push("Unable to identify");
    }

    // Detect dependency configuration files
    const dependencyFilesList = [
        "package.json",
        "requirements.txt",
        "pyproject.toml",
        "pipfile",
        "pom.xml",
        "build.gradle",
        "build.gradle.kts",
        "go.mod",
        "cargo.toml",
        "composer.json",
        "gemfile",
        "pubspec.yaml"
    ];

    const foundDependencyFiles = dependencyFilesList.filter(file =>
        filePaths.includes(file)
    );

    // Detect test files and folders
    const hasTests = filePaths.some(path =>
        /(^|\/)(tests?|__tests__|spec)(\/|$)/i.test(path) ||
        /\.(test|spec)\.[a-z0-9]+$/i.test(path)
    );

    // Repository health checks
    const healthChecks = {
        readme: filePaths.some(path =>
            path === "readme.md" || path.startsWith("readme.")
        ),

        gitignore: filePaths.includes(".gitignore"),

        license: filePaths.some(path =>
            /^license(\.|$)/.test(path)
        ),

        tests: hasTests,

        dependencyConfiguration: foundDependencyFiles.length > 0
    };

    // Calculate repository health score
    const scoreWeights = {
        readme: 20,
        gitignore: 15,
        license: 10,
        tests: 25,
        dependencyConfiguration: 30
    };

    let healthScore = 0;

    Object.entries(healthChecks).forEach(([check, passed]) => {
        if (passed) {
            healthScore += scoreWeights[check];
        }
    });

    let healthRating = "Needs Improvement";

    if (healthScore >= 80) {
        healthRating = "Good";
    } else if (healthScore >= 60) {
        healthRating = "Fair";
    }

    // Improvement suggestions
    const suggestions = [];

    if (!healthChecks.readme) {
        suggestions.push("Add a README file explaining the project.");
    }

    if (!healthChecks.gitignore) {
        suggestions.push("Add a .gitignore file to avoid committing unnecessary files.");
    }

    if (!healthChecks.license) {
        suggestions.push("Consider adding an appropriate open-source license.");
    }

    if (!healthChecks.tests) {
        suggestions.push("Consider adding automated tests for your project.");
    }

    if (!healthChecks.dependencyConfiguration) {
        suggestions.push("Add an appropriate dependency or project configuration file.");
    }

    // Repository maintenance analysis
    const now = new Date();

    const lastPushDate = repository.pushed_at
        ? new Date(repository.pushed_at)
        : null;

    const createdDate = repository.created_at
        ? new Date(repository.created_at)
        : null;

    const daysSinceLastPush = lastPushDate
        ? Math.floor(
            (now.getTime() - lastPushDate.getTime()) /
            (1000 * 60 * 60 * 24)
        )
        : null;

    let maintenanceStatus = "Unknown";

    if (repository.archived) {
        maintenanceStatus = "Archived";
    } else if (daysSinceLastPush !== null) {
        if (daysSinceLastPush <= 90) {
            maintenanceStatus = "Recently Active";
        } else if (daysSinceLastPush <= 365) {
            maintenanceStatus = "Moderate Activity";
        } else {
            maintenanceStatus = "No Recent Pushes";
        }
    }

    // Return complete report
    return {
        name: repository.full_name,
        description: repository.description,
        stars: repository.stargazers_count,
        forks: repository.forks_count,
        url: repository.html_url,

        projectTypes: projectTypes,
        languages: languages,

        recentCommits: commits.map(commit => ({
            message: commit.commit.message,
            date: commit.commit.author?.date
        })),

        files: files.slice(0, 100).map(file => ({
            path: file.path,
            type: file.type
        })),

        totalFiles: files.filter(file =>
            file.type === "blob"
        ).length,

        readme: {
            found: Boolean(readmeContent),
            headings: headings,
            sections: sections
        },

        health: {
            score: healthScore,
            rating: healthRating,
            checks: healthChecks,
            suggestions: suggestions
        },

        dependencyFiles: foundDependencyFiles,

        maintenance: {
            createdAt: repository.created_at,
            lastUpdatedAt: repository.updated_at,
            lastPushAt: repository.pushed_at,
            daysSinceLastPush: daysSinceLastPush,
            openIssues: repository.open_issues_count,
            archived: repository.archived,
            defaultBranch: repository.default_branch,
            status: maintenanceStatus
        },

        treeTruncated: treeData.truncated || false
    };
}

module.exports = analyzeRepository;
