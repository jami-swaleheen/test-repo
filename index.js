// Dummy test file. If anything is ever added below this file's last line
// (for example after a long run of spaces or blank lines), the repo was tampered with.

function greet(name) {
  return `Hello, ${name}!`;
}

function add(a, b) {
  return a + b;
}

if (require.main === module) {
  console.log(greet("world"));
  console.log(`2 + 3 = ${add(2, 3)}`);
}

module.exports = { greet, add };
