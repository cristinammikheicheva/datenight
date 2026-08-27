const defaultIdeas = [
  { text: "Teach Spanish", category: "Learning" },
  { text: "Teach Python", category: "Learning" },
  { text: "Learn R", category: "Learning" },
  { text: "Writing prompts", category: "Learning" },
  { text: "Geo Guessr", category: "Indoors" },
  { text: "Quizzes", category: "Indoors" },
  { text: "Crossword :)", category: "Indoors" },
  { text: "Study together (flashcards)", category: "Learning" },
  { text: "Teach Cristina Medical stuff", category: "Learning" },
  { text: "Tv shows/Movies", category: "Indoors" },
  { text: "Plan things to do in the future (like trips)", category: "Indoors" },
  { text: "Forge a bucket list type thing of things for us to complete together", category: "Indoors" },
  { text: "Horton Heard a Who", category: "Indoors" },
  { text: "Teach singing", category: "Learning" },
  { text: "Brush up on intuitive calc", category: "Learning" },
  { text: "Watch Star Trek", category: "Indoors" },
  { text: "Gym", category: "Active" },
  { text: "Her Disney and his Disney", category: "Indoors" },
  { text: "Teach piano", category: "Learning" },
  { text: "Sight singing/rhythm practice", category: "Learning" },
  { text: "Math review/quizzes", category: "Learning" },
  { text: "Go on a run then get frozen yogurt", category: "Active" },
  { text: "Bake together", category: "Indoors" },
  { text: "Go on a walk by the water", category: "Outdoors" },
  { text: "Bavette's Bar & Boeuf", category: "Food & Drink" },
  { text: "Aba", category: "Food & Drink" },
  { text: "Au Cheval", category: "Food & Drink" },
  { text: "Three Dots and a Dash", category: "Food & Drink" },
  { text: "LH Rooftop", category: "Food & Drink" }
];

let savedIdeas = JSON.parse(localStorage.getItem("dateIdeas"));
if (!savedIdeas || savedIdeas.length === 0 || typeof savedIdeas[0] === 'string') {
  savedIdeas = defaultIdeas;
  localStorage.setItem("dateIdeas", JSON.stringify(defaultIdeas));
}

let dateIdeas = savedIdeas;
let completedIdeas = JSON.parse(localStorage.getItem("completedIdeas")) || [];
let currentIdea = null;

const ideaDisplay = document.getElementById("idea-display");
const generateBtn = document.getElementById("generate-btn");
const markDoneBtn = document.getElementById("mark-done-btn");
const categoryFilter = document.getElementById("category-filter");
const historyList = document.getElementById("history-list");
const historyCount = document.getElementById("history-count");

function saveData() {
  localStorage.setItem("dateIdeas", JSON.stringify(dateIdeas));
  localStorage.setItem("completedIdeas", JSON.stringify(completedIdeas));
}

function renderHistory() {
  historyList.innerHTML = "";
  completedIdeas.forEach((idea) => {
    const li = document.createElement("li");
    const title = typeof idea === "string" ? idea : idea.text;
    const category = idea.category ? ` (${idea.category})` : "";
    li.textContent = title + category;
    historyList.appendChild(li);
  });
  historyCount.textContent = completedIdeas.length;
}

generateBtn.addEventListener("click", () => {
  const selectedCategory = categoryFilter.value;
  const filteredPool = selectedCategory === "All" 
    ? dateIdeas 
    : dateIdeas.filter(item => item.category === selectedCategory);

  if (filteredPool.length === 0) {
    ideaDisplay.textContent = `No dates left in "${selectedCategory}"!`;
    markDoneBtn.classList.add("hidden");
    return;
  }

  ideaDisplay.style.opacity = 0;
  
  setTimeout(() => {
    const randomIndex = Math.floor(Math.random() * filteredPool.length);
    currentIdea = filteredPool[randomIndex];
    
    ideaDisplay.innerHTML = "";

    if (currentIdea.category) {
      const badge = document.createElement("span");
      badge.className = "category-badge";
      badge.textContent = currentIdea.category;
      ideaDisplay.appendChild(badge);
    }

    const textSpan = document.createElement("span");
    textSpan.textContent = currentIdea.text;
    ideaDisplay.appendChild(textSpan);

    if (currentIdea.category === "Food & Drink") {
      const searchLocation = encodeURIComponent(`${currentIdea.text} Chicago`);
      const linkAnchor = document.createElement("a");
      linkAnchor.href = `https://www.google.com/maps/search/?api=1&query=${searchLocation}`;
      linkAnchor.target = "_blank";
      linkAnchor.className = "directions-link";
      linkAnchor.textContent = "Get Directions";
      ideaDisplay.appendChild(linkAnchor);
    }

    ideaDisplay.style.opacity = 1;
    markDoneBtn.classList.remove("hidden");
  }, 150);
});

markDoneBtn.addEventListener("click", () => {
  if (!currentIdea) return;

  dateIdeas = dateIdeas.filter((idea) => idea.text !== currentIdea.text);
  completedIdeas.push(currentIdea);

  saveData();
  renderHistory();

  ideaDisplay.textContent = `Completed! Pick another?`;
  markDoneBtn.classList.add("hidden");
  currentIdea = null;
});

renderHistory();

/* --- FLOATING HEARTS BACKGROUND ANIMATION --- */
const canvas = document.getElementById("heart-canvas");
const ctx = canvas.getContext("2d");

let width = canvas.width = window.innerWidth;
let height = canvas.height = window.innerHeight;

window.addEventListener("resize", () => {
  width = canvas.width = window.innerWidth;
  height = canvas.height = window.innerHeight;
});

class Heart {
  constructor() {
    this.reset();
  }

  reset() {
    this.x = Math.random() * width;
    this.y = height + Math.random() * 100;
    this.size = Math.random() * 15 + 10;
    this.speed = Math.random() * 1.5 + 0.5;
    this.opacity = Math.random() * 0.5 + 0.3;
    this.swingSpeed = Math.random() * 0.02 + 0.01;
    this.swing = 0;
  }

  draw() {
    ctx.save();
    ctx.translate(this.x + Math.sin(this.swing) * 20, this.y);
    ctx.scale(this.size / 30, this.size / 30);
    ctx.fillStyle = `rgba(255, 255, 255, ${this.opacity})`;
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.bezierCurveTo(-15, -15, -25, 5, 0, 25);
    ctx.bezierCurveTo(25, 5, 15, -15, 0, 0);
    ctx.fill();
    ctx.restore();
  }

  update() {
    this.y -= this.speed;
    this.swing += this.swingSpeed;
    if (this.y < -30) {
      this.reset();
    }
  }
}

const hearts = Array.from({ length: 25 }, () => new Heart());

function animate() {
  ctx.clearRect(0, 0, width, height);
  hearts.forEach(heart => {
    heart.update();
    heart.draw();
  });
  requestAnimationFrame(animate);
}

animate();