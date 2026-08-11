// Problem 2 — Active User Filter

const filterActiveUsers = users => !Array.isArray(users) || !users.length || users.filter(user => !("isActive" in user)).length ? "Invalid" : users.filter(user => user.isActive);
