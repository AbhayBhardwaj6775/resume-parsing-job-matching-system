async function loadData() {
    const response = await fetch("/match");
    const data = await response.json();

    const resultDiv = document.getElementById("result");
    resultDiv.innerHTML = "";

    // 🔹 Resume Summary Section
    const summaryDiv = document.createElement("div");
    summaryDiv.className = "job-card";

    summaryDiv.innerHTML = `
        <h2>Resume Summary</h2>
        <p><strong>Salary:</strong> ${data.salary || "Not Mentioned"}</p>
        <p><strong>Experience:</strong> ${data.yearOfExperience || "Not Mentioned"}</p>
        <p><strong>Skills:</strong> ${data.resumeSkills.join(", ")}</p>
    `;

    resultDiv.appendChild(summaryDiv);

    // 🔹 Job Matching Cards
    data.matchingJobs.forEach(job => {
        const jobDiv = document.createElement("div");
        jobDiv.className = "job-card";

        let skillsHtml = "";
        job.skillsAnalysis.forEach(skill => {
            skillsHtml += `
                <p class="${skill.presentInResume ? 'skill-true' : 'skill-false'}">
                    ${skill.skill} (${skill.type}) - 
                    ${skill.presentInResume ? 'Matched' : 'Not Matched'}
                </p>
            `;
        });

        jobDiv.innerHTML = `
            <h2>${job.role}</h2>
            <p><strong>Matching Score:</strong> 
                <span class="score ${getScoreClass(job.matchingScore)}">
                    ${job.matchingScore}%
                </span>
            </p>
            ${skillsHtml}
        `;

        resultDiv.appendChild(jobDiv);
    });
}

function getScoreClass(score) {
    if (score >= 70) return "score-high";
    if (score >= 40) return "score-medium";
    return "score-low";
}