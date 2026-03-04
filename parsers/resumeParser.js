const fs = require("fs");
const pdf = require("pdf-parse");
const skillsList = require("../utils/skillDictionary");
const { extractSalary, escapeRegex } = require("../utils/regexUtils");

// Extract raw text
async function extractTextFromPDF(filePath) {
    const dataBuffer = fs.readFileSync(filePath);
    const data = await pdf(dataBuffer);
    return data.text;
}

// Normalize text for safer matching
function normalizeText(text) {
    return text
        .replace(/\s+/g, " ")
        .replace(/C\s*\+\s*\+/gi, "C++")
        .replace(/CI\s*\/\s*CD/gi, "CI/CD")
        .toLowerCase();
}

// Extract skills properly (FIXED C++ issue)
function extractSkills(text) {
    const foundSkills = [];
    const normalizedText = normalizeText(text);

    skillsList.forEach(skill => {
        const normalizedSkill = skill.toLowerCase();

        // Special handling for skills with non-word characters
        if (normalizedSkill.includes("+") || normalizedSkill.includes("#") || normalizedSkill.includes("/")) {
            if (normalizedText.includes(normalizedSkill)) {
                foundSkills.push(skill);
            }
        } else {
            const safeSkill = escapeRegex(normalizedSkill);
            const regex = new RegExp(`\\b${safeSkill}\\b`, "i");

            if (regex.test(normalizedText)) {
                foundSkills.push(skill);
            }
        }
    });

    return foundSkills;
}

// Experience extraction
function calculateExperience(text) {
    const explicitMatch = text.match(/(\d+(\.\d+)?)\s+years?/i);
    if (explicitMatch) {
        return parseFloat(explicitMatch[1]);
    }

    const dateMatch = text.match(
        /(Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec)\s+(\d{4})\s*[-–]\s*(Present|\w+\s+\d{4})/i
    );

    if (dateMatch) {
        const startYear = parseInt(dateMatch[2]);
        const currentYear = new Date().getFullYear();
        return currentYear - startYear;
    }

    return null;
}

// Main parser
async function parseResume(filePath) {
    const text = await extractTextFromPDF(filePath);

    const salary = extractSalary(text);
    const yearOfExperience = calculateExperience(text);
    const resumeSkills = extractSkills(text);

    return {
        name: "Abhay Bhardwaj",
        salary,
        yearOfExperience,
        resumeSkills
    };
}

module.exports = { parseResume };