# Resume Parsing & Job Matching System

## Overview

This project is a rule-based Resume Parsing and Job Matching System built using Node.js.

The goal of the system is to:
- Extract structured information from a resume PDF
- Parse multiple Job Descriptions (JDs)
- Compare skills between resume and JDs
- Calculate a matching score
- Display results in a simple web interface

This implementation strictly follows the assignment requirement of not using any generative AI or LLM services.

---

## Tech Stack

- Node.js
- Express.js
- pdf-parse (for extracting text from resume PDF)
- HTML, CSS, JavaScript (for frontend UI)

---

## How the System Works

### 1. Resume Parsing

The resume is provided in PDF format.

The system:
- Extracts raw text from the PDF using `pdf-parse`
- Uses regular expressions to detect:
  - Salary (if mentioned)
  - Years of experience (if mentioned)
- Extracts skills using a predefined skill dictionary

The skill extraction is rule-based and deterministic.

---

### 2. Job Description Parsing

Each JD file is stored as a text file.

The parser:
- Identifies the job role
- Separates **Required Skills** and **Preferred (Optional) Skills**
- Extracts skills using the same skill dictionary used for resume parsing

This ensures consistency in comparison.

---

### 3. Matching Logic

The matching score is calculated using:

Matching Score =  
(Matched Required Skills / Total Required Skills) × 100

Only required skills affect the score.

Optional skills are displayed for transparency but are not included in the score calculation.

---

## Features

- Resume PDF parsing
- Salary extraction (if present)
- Experience extraction (if present)
- Skill-level comparison (Matched / Not Matched)
- Required vs Optional skill separation
- Matching score calculation
- Multiple JD support
- Job ranking based on highest score
- Clean UI for result visualization

---

## Folder Structure
resume-parsing-job-matching-system/

parsers/
resumeParser.js
jdParser.js

services/
matchingService.js

utils/
skillDictionary.js
regexUtils.js

data/
resume.pdf
jds/

public/
index.html
style.css
script.js

app.js
README.md

---

## Installation

Install dependencies:
npm install.

Important: Use stable version of pdf-parse:
npm install pdf-parse@1.1.1

---

## Running the Project

Start the server:
node app.js

Open in browser:
http://localhost:3000


Click **Analyze Resume** to view results.

---

## Assumptions

- Resume contains clearly written skill names.
- Salary and experience are explicitly mentioned if present.
- Job Descriptions contain structured sections like:
  - Required Skills
  - Preferred Skills

---

## Limitations

- Skill extraction depends on keyword presence.
- The system does not handle semantic variations (e.g., JS vs JavaScript).
- Experience calculation from date ranges is not implemented.
- No database integration (data is file-based).

---

## Possible Improvements

- Add synonym mapping for better skill detection
- Add resume upload feature instead of fixed file
- Implement weighted scoring model
- Store skills and JDs in database
- Add Docker support

---

## Conclusion

This project demonstrates:

- Modular backend architecture
- Rule-based text processing
- Regex usage
- Skill comparison logic
- Matching score calculation
- Basic frontend integration

The system is fully compliant with assignment constraints and does not use any AI-based APIs or LLM services.