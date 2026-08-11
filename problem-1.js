// Problem 1 — Student Introduction Generator

const studentIntroduction = student => {
  const { name, age, course } = student || {};

  return typeof student !== "object" || student === null || Array.isArray(student) || !name || !age || !course ? "Invalid" : `My name is ${name}. I am ${age} years old. I am learning ${course}.`;
};

