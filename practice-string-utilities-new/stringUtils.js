// stringUtils.js

// Capitalizes the first letter of a string
function capitalize(str) {
  if (!str) return ""; // handle empty or undefined
  return str.charAt(0).toUpperCase() + str.slice(1);
}

// Reverses the characters in a string
function reverse(str) {
  if (!str) return "";
  return str.split("").reverse().join("");
}

// Checks if a substring exists within a string
function contains(str, substr) {
  if (!str || !substr) return false;
  return str.includes(substr);
}

// Export the functions
module.exports = { capitalize, reverse, contains };
