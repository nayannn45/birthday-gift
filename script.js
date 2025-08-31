const giftBox = document.getElementById("gift-box");
const landing = document.getElementById("landing");
const nameInput = document.getElementById("name-input");
const startBtn = document.getElementById("start-btn");
const usernameField = document.getElementById("username");

const messagesDiv = document.getElementById("messages");
const messageText = document.getElementById("message-text");
const nextBtn = document.getElementById("next-btn");

const giftChoice = document.getElementById("gift-choice");
const yesBtn = document.getElementById("yes-btn");
const noBtn = document.getElementById("no-btn");

const finalDiv = document.getElementById("final");
const finalText = document.getElementById("final-text");
const heartsContainer = document.getElementById("hearts-container");

let messages = [
  "Wishing you endless joy 🎉",
  "Stay blessed always 🌸",
  "You are so special 💖",
  "Have the best day ever 🎂"
];
let index = 0;
let username = "";

// Gift box click → show name input
giftBox.addEventListener("click", () => {
  landing.classList.add("hidden");
  nameInput.classList.remove("hidden");
});

// Name input → start messages
startBtn.addEventListener("click", () => {
  username = usernameField.value || "Friend";
  nameInput.classList.add("hidden");
  messagesDiv.classList.remove("hidden");
  messageText.textContent = messages[index];
});

// Next button → show next message or gift choice
nextBtn.addEventListener("click", () => {
  index++;
  if (index < messages.length) {
    messageText.textContent = messages[index];
  } else {
    messagesDiv.classList.add("hidden");
    giftChoice.classList.remove("hidden");
  }
});

// Gift choice
yesBtn.addEventListener("click", showFinal);
noBtn.addEventListener("click", showFinal);

// Final message
function showFinal() {
  giftChoice.classList.add("hidden");
  finalDiv.classList.remove("hidden");
  finalText.textContent = `Happy Birthday ${username}! ❤️`;
  startHearts();
}

// Hearts animation
function startHearts() {
  setInterval(() => {
    let heart = document.createElement("div");
    heart.classList.add("heart");
    heart.style.left = Math.random() * 100 + "vw";
    heart.style.fontSize = Math.random() * 20 + 15 + "px";
    heart.innerHTML = "❤️";
    heartsContainer.appendChild(heart);

    setTimeout(() => { heart.remove(); }, 5000);
  }, 300);
}