const analyzeResume = (text) => {
  const skills = [
    "React",
    "Node.js",
    "Express",
    "MongoDB",
    "JavaScript",
    "Python",
    "Git",
    "REST API",
  ];

  const foundSkills = [];
  const missingSkills = [];

  skills.forEach((skill) => {
    if (text.toLowerCase().includes(skill.toLowerCase())) {
      foundSkills.push(skill);
    } else {
      missingSkills.push(skill);
    }
  });

  const score = Math.round(
    (foundSkills.length / skills.length) * 100
  );

  return {
    score,
    foundSkills,
    missingSkills,
  };
};

module.exports = analyzeResume;