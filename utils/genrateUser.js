// utils/generateUser.js
function generateUserId(name) {
  if (!name || typeof name !== "string") return null;

  const parts = name.trim().split(" ");

  const first = parts[0]?.charAt(0).toLowerCase() || "";
  const last = parts[1]?.charAt(0).toLowerCase() || "";

  const randomDigits = Math.floor(1000 + Math.random() * 9000); // 4-digit number

  return `${first}${last}${randomDigits}`;
}

module.exports = generateUserId;
