// Problem 4 — Bonus Score Calculato

const bonusScore = scores => {
  return !Array.isArray(scores) || !scores.length || !scores.every(score => typeof score === "number") ? "Invalid" : scores.map(score => score + 10).reduce((sum, score) => sum + score, 0);
};


