function greet(name) {
  return `Welcome, ${name}!`;
}

if (typeof document !== "undefined") {
  const heading = document.getElementById("greeting");

  heading.textContent = greet("Naine");
}
if (typeof module !== "undefined") {
  module.exports = { greet };
}
