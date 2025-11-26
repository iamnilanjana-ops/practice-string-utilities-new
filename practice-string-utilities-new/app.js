// app.js

const stringUtils = require("./stringUtils");

// Test capitalize
console.log(stringUtils.capitalize("hello")); // Hello
console.log(stringUtils.capitalize(""));      // ""

// Test reverse
console.log(stringUtils.reverse("world"));   // "dlrow"
console.log(stringUtils.reverse(""));        // ""

// Test contains
console.log(stringUtils.contains("hello world", "world")); // true
console.log(stringUtils.contains("hello world", "mars"));  // false
console.log(stringUtils.contains("", "test"));             // false
