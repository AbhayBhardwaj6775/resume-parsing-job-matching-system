function calculateMatching(resumeSkills, jdData) {
    const allSkills = [
        ...jdData.requiredSkills,
        ...jdData.optionalSkills
    ];

    const skillsAnalysis = allSkills.map(skill => ({
        skill,
        presentInResume: resumeSkills.includes(skill)
    }));

    const matchedCount = skillsAnalysis.filter(
        s => s.presentInResume
    ).length;

    const totalSkills = allSkills.length;

    const matchingScore = totalSkills === 0
        ? 0
        : Math.round((matchedCount / totalSkills) * 100);

    return {
        jobId: jdData.jobId,
        role: jdData.role,
        aboutRole: jdData.aboutRole,
        skillsAnalysis,
        matchingScore
    };
}

module.exports = { calculateMatching };