// Problem 5 — Debugging Challenge: AI Leaderboard Generator

const generateLeaderboard = students => {
  return !Array.isArray(students) || !students.length || students.some(({ name, score }) => !name || score === undefined || typeof score !== "number"
  ) ? "Invalid" : students.filter(student => student.score >= 70).map(({ name }) => name.toUpperCase()).slice(0, 3);
}
