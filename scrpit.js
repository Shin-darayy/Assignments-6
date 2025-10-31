// ===== 1.fun facts =====
const funFacts = [
  "I love Reading and Cooking new recipes.",
  "I love learning New things.",
  "I enjoy designing creative portfolio websites.",
  "I'm a big fan tech gadgets."
];

// ===== 2. Get references to HTML elements =====
const btn = document.getElementById("funFactBtn");      // The button
const display = document.getElementById("funFactDisplay"); // The <p> where fact appears

// ===== 3. Function to get a random fact =====
function getRandomFact() {
  const randomIndex = Math.floor(Math.random() * funFacts.length);
  return funFacts[randomIndex];
}

// ===== 4. When button is clicked =====
btn.addEventListener("click", () => {
  const fact = getRandomFact();      // Pick one randomly
  display.textContent = fact;        // Show it on the page

  // Optional: add a little animation
  display.classList.remove("show");  // Remove previous animation
  void display.offsetWidth;          // Restart animation
  display.classList.add("show");     // Add animation class
});
