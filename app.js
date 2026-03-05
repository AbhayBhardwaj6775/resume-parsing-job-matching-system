const express = require("express");
const fs = require("fs");
const path = require("path");

const { parseResume } = require("./parsers/resumeParser");
const { parseJD } = require("./parsers/jdParser");
const { calculateMatching } = require("./services/matchingService");

const app = express();

// Serve static frontend files
app.use(express.static(path.join(__dirname, "public")));

// Main Matching API
app.get("/match", async (req, res) => {
    try {
        // Parse resume
        const resumeData = await parseResume(
            path.join(__dirname, "data", "resume.pdf")
        );

        // Read all JD files dynamically
        const jdFolderPath = path.join(__dirname, "data", "jds");
        const jdFiles = fs.readdirSync(jdFolderPath);

        const matchingJobs = [];

        jdFiles.forEach(file => {
            const filePath = path.join(jdFolderPath, file);

            // Extract jobId from filename (JD001.txt → JD001)
            const jobId = path.parse(file).name;

            const jdData = parseJD(jobId, filePath);

            const matchResult = calculateMatching(
                resumeData.resumeSkills,
                jdData
            );

            matchingJobs.push(matchResult);
        });

        // Sort by highest matching score
        matchingJobs.sort(
            (a, b) => b.matchingScore - a.matchingScore
        );

        const finalOutput = {
            name: resumeData.name,
            salary: resumeData.salary,
            yearOfExperience: resumeData.yearOfExperience,
            resumeSkills: resumeData.resumeSkills,
            matchingJobs
        };

        res.json(finalOutput);

    } catch (error) {
        console.error(error);
        res.status(500).json({ error: error.message });
    }
});

// Root route (UI)
app.get("/", (req, res) => {
    res.sendFile(path.join(__dirname, "public", "index.html"));
});

// Start server
const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});