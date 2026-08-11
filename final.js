// Problem 1 — Student Introduction Generator

const studentIntroduction = student => {
  const { name, age, course } = student || {};

  return typeof student !== "object" || student === null || Array.isArray(student) || !name || !age || !course ? "Invalid" : `My name is ${name}. I am ${age} years old. I am learning ${course}.`;
};

// Problem 2 — Active User Filter

const filterActiveUsers = users => !Array.isArray(users) || !users.length || users.filter(user => !("isActive" in user)).length ? "Invalid" : users.filter(user => user.isActive);

// Problem 3 —Trending Hashtag Counter

const countHashtags = caption => typeof caption !== "string" ? "Invalid" : caption.split(" ").filter(word => word.startsWith("#")).reduce(
  (result, tag) => ({
    hashtagCount: result.hashtagCount + 1,
    longestTag:
      tag.slice(1).length > result.longestTag.length ? tag.slice(1) : result.longestTag
  }),
  { hashtagCount: 0, longestTag: "" }
);

// Problem 4 — Bonus Score Calculato

const bonusScore = scores => {
  return !Array.isArray(scores) || !scores.length || !scores.every(score => typeof score === "number") ? "Invalid" : scores.map(score => score + 10).reduce((sum, score) => sum + score, 0);
};

// Problem 5 — Debugging Challenge: AI Leaderboard Generator

const generateLeaderboard = students => {
  return !Array.isArray(students) || !students.length || students.some(({ name, score }) => !name || score === undefined || typeof score !== "number"
  ) ? "Invalid" : students.filter(student => student.score >= 70).map(({ name }) => name.toUpperCase()).slice(0, 3);
}




