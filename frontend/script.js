
const analyzeBtn = document.getElementById("analyzeBtn");
const repoUrl = document.getElementById("repoUrl");
const message = document.getElementById("message");
const results = document.getElementById("results");

analyzeBtn.addEventListener("click", async () => {
    const url = repoUrl.value.trim();

    if (!url) {
        message.textContent = "Please enter a GitHub repository URL.";
        message.style.color = "red";
        return;
    }

    analyzeBtn.disabled = true;
    analyzeBtn.textContent = "Analyzing...";
    results.classList.add("hidden");

    message.textContent = "Fetching repository data...";
    message.style.color = "#4f46e5";

    try {
        const response = await fetch(
            `/api/analyze?url=${encodeURIComponent(url)}`
        );

        const data = await response.json();

        if (!response.ok) {
            throw new Error(data.error || "Analysis failed.");
        }

        // Repository overview
        document.getElementById("repoName").textContent =
            data.name || "Unknown";

        document.getElementById("stars").textContent =
            data.stars ?? 0;

        document.getElementById("forks").textContent =
            data.forks ?? 0;

        document.getElementById("description").textContent =
            data.description || "No description available.";

        const repoLink = document.getElementById("repoLink");
        repoLink.href = data.url || "#";

        // Health score
        const health = data.health || {};

        document.getElementById("healthScore").textContent =
            `${health.score ?? 0}/100`;

        document.getElementById("healthRating").textContent =
            health.rating || "Not available";

        const scoreDetails =
            document.getElementById("scoreDetails");

        scoreDetails.replaceChildren();

        const scoreWeights = {
            readme: 20,
            gitignore: 15,
            license: 10,
            tests: 25,
            dependencyConfiguration: 30
        };

        Object.entries(health.checks || {}).forEach(
            ([name, passed]) => {
                const item = document.createElement("div");
                item.className = "health-item";

                const label = document.createElement("span");
                label.textContent = name;

                const points = document.createElement("span");

                points.textContent = passed
                    ? `${scoreWeights[name] || 0} points`
                    : `0/${scoreWeights[name] || 0} points`;

                item.append(label, points);
                scoreDetails.appendChild(item);
            }
        );

        // Repository maintenance report
        const maintenance = data.maintenance || {};

        const maintenanceStatus =
            document.getElementById("maintenanceStatus");

        const maintenanceDetails =
            document.getElementById("maintenanceDetails");

        maintenanceStatus.replaceChildren();
        maintenanceDetails.replaceChildren();

        const statusItem = document.createElement("div");
        statusItem.className = "health-item";

        const statusLabel = document.createElement("span");
        statusLabel.textContent = "Maintenance Status";

        const statusValue = document.createElement("strong");
        statusValue.textContent = maintenance.status || "Unknown";

        statusItem.append(statusLabel, statusValue);
        maintenanceStatus.appendChild(statusItem);

        function addMaintenanceDetail(label, value) {
            const item = document.createElement("div");
            item.className = "health-item";

            const name = document.createElement("span");
            name.textContent = label;

            const result = document.createElement("span");
            result.textContent = value;

            item.append(name, result);
            maintenanceDetails.appendChild(item);
        }

        function formatDate(value) {
            if (!value) {
                return "Not available";
            }

            const date = new Date(value);

            return Number.isNaN(date.getTime())
                ? "Not available"
                : date.toLocaleDateString();
        }

        addMaintenanceDetail(
            "Created Date",
            formatDate(maintenance.createdAt)
        );

        addMaintenanceDetail(
            "Last Updated",
            formatDate(maintenance.lastUpdatedAt)
        );

        addMaintenanceDetail(
            "Last Push",
            formatDate(maintenance.lastPushAt)
        );

        addMaintenanceDetail(
            "Days Since Last Push",
            maintenance.daysSinceLastPush === null ||
            maintenance.daysSinceLastPush === undefined
                ? "Not available"
                : `${maintenance.daysSinceLastPush} days`
        );

        addMaintenanceDetail(
            "Open Issues",
            maintenance.openIssues ?? 0
        );

        addMaintenanceDetail(
            "Default Branch",
            maintenance.defaultBranch || "Not available"
        );

        addMaintenanceDetail(
            "Archived",
            maintenance.archived ? "Yes" : "No"
        );

        // Detected project types
        const projectTypesElement =
            document.getElementById("projectTypes");

        projectTypesElement.replaceChildren();

        (data.projectTypes || ["Unable to identify"]).forEach(type => {
            const item = document.createElement("div");
            item.className = "health-item";
            item.textContent = type;
            projectTypesElement.appendChild(item);
        });

        // Programming languages
        const languagesElement =
            document.getElementById("languages");

        languagesElement.replaceChildren();

        const languageEntries =
            Object.entries(data.languages || {});

        const totalBytes = languageEntries.reduce(
            (sum, [, bytes]) => sum + bytes,
            0
        );

        if (totalBytes === 0) {
            languagesElement.textContent =
                "No language information available.";
        } else {
            languageEntries.forEach(([language, bytes]) => {
                const percentage =
                    ((bytes / totalBytes) * 100).toFixed(1);

                const item = document.createElement("div");
                item.className = "language-item";

                const info = document.createElement("div");
                info.className = "language-info";

                const name = document.createElement("span");
                name.textContent = language;

                const percent = document.createElement("span");
                percent.textContent = `${percentage}%`;

                info.append(name, percent);

                const bar = document.createElement("div");
                bar.className = "language-bar";

                const fill = document.createElement("div");
                fill.className = "language-fill";
                fill.style.width = `${percentage}%`;

                bar.appendChild(fill);
                item.append(info, bar);

                languagesElement.appendChild(item);
            });
        }

        // Recent commits
        const commitsElement =
            document.getElementById("commits");

        commitsElement.replaceChildren();

        const commits = data.recentCommits || [];

        if (commits.length === 0) {
            commitsElement.textContent = "No commits available.";
        } else {
            commits.forEach(commit => {
                const item = document.createElement("div");
                item.className = "commit-item";

                const commitMessage = document.createElement("p");
                commitMessage.textContent = commit.message;

                const date = document.createElement("small");
                date.textContent = commit.date
                    ? new Date(commit.date).toLocaleString()
                    : "Date unavailable";

                item.append(commitMessage, date);
                commitsElement.appendChild(item);
            });
        }

        // Repository file explorer
        const fileExplorer =
            document.getElementById("fileExplorer");

        const totalFiles =
            document.getElementById("totalFiles");

        fileExplorer.replaceChildren();

        totalFiles.textContent =
            `Total files: ${data.totalFiles ?? 0}`;

        (data.files || []).forEach(file => {
            const item = document.createElement("div");

            item.className = file.type === "tree"
                ? "file-item folder"
                : "file-item";

            item.textContent =
                (file.type === "tree" ? "📁 " : "📄 ") +
                file.path;

            fileExplorer.appendChild(item);
        });

        if (data.treeTruncated) {
            const notice = document.createElement("p");

            notice.textContent =
                "Showing the first 100 entries. The repository has more files.";

            fileExplorer.appendChild(notice);
        }

        // README analysis
        const readmeStatus =
            document.getElementById("readmeStatus");

        const readmeChecks =
            document.getElementById("readmeChecks");

        readmeChecks.replaceChildren();

        if (!data.readme || !data.readme.found) {
            readmeStatus.textContent = "README file not found.";
        } else {
            readmeStatus.textContent =
                `README found. ${(data.readme.headings || []).length} headings detected.`;

            Object.entries(data.readme.sections || {}).forEach(
                ([section, present]) => {
                    const item = document.createElement("div");
                    item.className = "readme-check";

                    const name = document.createElement("span");
                    name.textContent =
                        section.charAt(0).toUpperCase() +
                        section.slice(1);

                    const status = document.createElement("span");

                    status.className = present
                        ? "check-status present"
                        : "check-status missing";

                    status.textContent = present
                        ? "Present"
                        : "Not detected";

                    item.append(name, status);
                    readmeChecks.appendChild(item);
                }
            );
        }

        // Repository health checks
        const healthChecksElement =
            document.getElementById("healthChecks");

        const suggestionsElement =
            document.getElementById("suggestions");

        healthChecksElement.replaceChildren();
        suggestionsElement.replaceChildren();

        Object.entries(health.checks || {}).forEach(
            ([name, present]) => {
                const item = document.createElement("div");
                item.className = "health-item";

                const label = document.createElement("span");
                label.textContent = name;

                const status = document.createElement("span");
                status.textContent = present ? "Found" : "Missing";
                status.style.color = present ? "green" : "red";

                item.append(label, status);
                healthChecksElement.appendChild(item);
            }
        );

        const suggestions = health.suggestions || [];

        if (suggestions.length === 0) {
            suggestionsElement.textContent =
                "No basic improvement suggestions.";
        } else {
            suggestions.forEach(suggestion => {
                const item = document.createElement("div");
                item.className = "health-suggestion";
                item.textContent = suggestion;
                suggestionsElement.appendChild(item);
            });
        }

        message.textContent = "Analysis completed successfully!";
        message.style.color = "green";

        results.classList.remove("hidden");

    } catch (error) {
        message.textContent = error.message;
        message.style.color = "red";

    } finally {
        analyzeBtn.disabled = false;
        analyzeBtn.textContent = "Analyze Repository";
    }
});
