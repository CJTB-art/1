if ("serviceWorker" in navigator) {
  navigator.serviceWorker
    .register("sw.js")
    .then(() => console.log("Service Worker Registered"))
    .catch((err) => console.log("Service Worker Failed:", err));
}
// ===== SCREEN MANAGEMENT =====
const screens = document.querySelectorAll(".screen");
function showScreen(id) {
  screens.forEach((s) => s.classList.remove("active"));
  document.getElementById(id).classList.add("active");
}

// ===== HOME BUTTONS =====
document.getElementById("start-game-btn").onclick = () => startLevel(1);

// New: Lesson button to show sub-options
document.getElementById("review-btn").onclick = () => showLessonOptions();

document.getElementById("history-btn").onclick = () =>
  showScreen("history-screen");

// ===== BACK BUTTONS =====
document.querySelectorAll(".back-btn").forEach((btn) => {
  btn.onclick = () => showScreen("home");
});

// ===== LEVEL VARIABLES =====
const problem = document.getElementById("problem");
const choicesContainer = document.getElementById("choices-container");
const feedback = document.getElementById("feedback");
const nextBtn = document.getElementById("next-btn");
const healthBar = document.getElementById("health-bar");
const healthText = document.getElementById("health-text");

let currentLevel = 1;
let stepIndex = 0;
let score = 0;

// ===== LEVEL DATA =====
const levels = {
  1: [
    {
      example: "a<sup>3</sup> × a<sup>2</sup> = a<sup>5<sup>",
      choices: ["Product Rule", "Quotient Rule", "Power Rule", "Zero Exponent"],
      correct: "Product Rule",
    },
    {
      example: "a<sup>5</sup> ÷ a<sup>2</sup> = a<sup>3<sup>",
      choices: ["Product Rule", "Quotient Rule", "Power Rule", "Zero Exponent"],
      correct: "Quotient Rule",
    },
    {
      example: "(a<sup>2</sup>)<sup>3</sup> = a<sup>6<sup>",
      choices: ["Product Rule", "Quotient Rule", "Power Rule", "Zero Exponent"],
      correct: "Power Rule",
    },
  ],
};

// ===== START LEVEL =====
function startLevel(level) {
  currentLevel = level;
  stepIndex = 0;
  score = 0;
  updateHealthBar();
  loadStep();
  showScreen("level-screen");
}

// ===== LOAD STEP =====
function loadStep() {
  feedback.innerText = "";
  nextBtn.style.display = "none";
  nextBtn.onclick = null;

  const stepData = levels[currentLevel][stepIndex];
  if (!stepData) {
    feedback.innerText = `🎉 You completed this level! Score: ${score}/${levels[currentLevel].length}`;
    problem.innerHTML = "";
    choicesContainer.innerHTML = "";
    return;
  }

  // Load problem
  problem.innerHTML = stepData.example;

  // Load choices
  choicesContainer.innerHTML = "";
  stepData.choices.forEach((choice) => {
    const btn = document.createElement("button");
    btn.innerHTML = choice;

    btn.onclick = () => {
      // Disable all buttons
      Array.from(choicesContainer.children).forEach((b) => (b.disabled = true));

      // Check answer
      if (choice === stepData.correct) {
        btn.style.backgroundColor = "#4caf50"; // green
        btn.style.color = "white";
        feedback.innerText = "✅ Correct! +1 point";
        score++;
        updateHealthBar();
      } else {
        btn.style.backgroundColor = "#f44336"; // red
        btn.style.color = "white";
        feedback.innerText = `❌ Wrong! Correct answer: ${stepData.correct}`;

        // Highlight correct answer
        Array.from(choicesContainer.children).forEach((b) => {
          if (b.innerText === stepData.correct) {
            b.style.backgroundColor = "#4caf50";
            b.style.color = "white";
          }
        });
      }

      // Show next button
      nextBtn.style.display = "inline-block";
      nextBtn.onclick = () => {
        stepIndex++;
        loadStep();
      };
    };

    choicesContainer.appendChild(btn);
  });
}

// ===== UPDATE HEALTH/SCORE BAR =====
function updateHealthBar() {
  const widthPercent = (score / levels[currentLevel].length) * 100;
  healthBar.style.width = widthPercent + "%";
  healthText.innerText = `${score}/${levels[currentLevel].length}`;
}

// ===== LAWS OF EXPONENTS TOGGLE =====
document.querySelectorAll(".law h3").forEach((lawHeader) => {
  lawHeader.onclick = () => {
    const details = lawHeader.nextElementSibling.nextElementSibling; // because of <p>
    details.style.display = details.style.display === "none" ? "block" : "none";
  };
});

// ===== LESSON SCREEN CREATION =====
function showLessonOptions() {
  // Clear current laws screen content
  const lawsScreen = document.getElementById("laws-screen");
  lawsScreen.innerHTML = `
    <h1>Lesson Options</h1>
    <div id="lesson-buttons">
      <button id="review-positive">Review: Laws Involving Positive Exponents</button>
      <button id="new-negative">New Lesson: Zero and Negative Exponents</button>
    </div>
    <button class="back-btn">← Home</button>
  `;
  showScreen("laws-screen");

  document.getElementById("review-positive").onclick = () =>
    showLaws("positive");
  document.getElementById("new-negative").onclick = () => showLaws("negative");
  document.querySelector(".back-btn").onclick = () => showScreen("home");
}

// ===== SHOW LAWS BASED ON TYPE =====
function showLaws(type) {
  const lawsScreen = document.getElementById("laws-screen");
  lawsScreen.innerHTML = `<h1>${
    type === "positive" ? "Positive Exponents" : "Negative & Zero Exponents"
  }</h1>
    <div id="law-buttons-container"></div>
    <button class="back-btn">← Lesson Options</button>`;

  const lawButtonsContainer = document.getElementById("law-buttons-container");

  const laws = [
    {
      name: "Product Rule",
      example: type === "positive" ? "a³ × a² = a⁵" : "a⁻³ × a² = a⁻¹",
    },
    {
      name: "Power Rule",
      example: type === "positive" ? "(a²)³ = a⁶" : "(a⁻²)³ = a⁻⁶",
    },
    {
      name: "Power of Product Rule",
      example: type === "positive" ? "(xy)³ = x³y³" : "(xy⁻²)² = x²y⁻⁴",
    },
    {
      name: "Quotient Rule",
      example: type === "positive" ? "a⁵ ÷ a² = a³" : "a⁻⁵ ÷ a² = a⁻⁷",
    },
    {
      name: "Zero Exponent Rule",
      example: type === "positive" ? "7⁰ = 1" : "7⁰ = 1",
    },
  ];

  laws.forEach((law) => {
    const btn = document.createElement("button");
    btn.innerText = law.name;
    btn.style.display = "block";
    btn.style.margin = "10px auto";
    btn.style.padding = "10px 20px";
    btn.onclick = () => showLawExample(law.example);
    lawButtonsContainer.appendChild(btn);
  });

  document.querySelector(".back-btn").onclick = () => showLessonOptions();
}

// ===== SHOW LAW EXAMPLE =====
function showLawExample(example) {
  const lawsScreen = document.getElementById("laws-screen");
  let exampleDiv = document.getElementById("example-display");
  if (!exampleDiv) {
    exampleDiv = document.createElement("div");
    exampleDiv.id = "example-display";
    exampleDiv.style.marginTop = "20px";
    exampleDiv.style.fontSize = "1.2em";
    exampleDiv.style.textAlign = "center";
    lawsScreen.appendChild(exampleDiv);
  }
  exampleDiv.innerHTML = `Example: ${example}`;
}
