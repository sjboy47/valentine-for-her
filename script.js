const man = document.getElementById("man");
const girl = document.getElementById("girl");
const proposal = document.getElementById("proposal");
const yesBtn = document.getElementById("yes");
const noBtn = document.getElementById("no");
const message = document.getElementById("message");
const music = document.getElementById("bg-music");

/* WALK BOY */
let position = -80;
man.style.left = position + "px";

const walkInterval = setInterval(() => {
  position += 2;
  man.style.left = position + "px";

  const manRect = man.getBoundingClientRect();
  const girlRect = girl.getBoundingClientRect();

  if (manRect.right >= girlRect.left - 10) {
    clearInterval(walkInterval);
    man.classList.remove("walking");
    man.classList.add("give");
    proposal.style.display = "block";
  }
}, 16);

/* YES CLICK */
yesBtn.addEventListener("click", () => {
  message.style.display = "block";
  yesBtn.style.display = "none";
  noBtn.style.display = "none";

  man.classList.add("kiss");
  girl.classList.add("kiss");

  startHearts();
  playMusic();
});

/* NO ESCAPE */
function moveNo() {
  const x = Math.random() * 200 - 100;
  const y = Math.random() * 80;
  noBtn.style.transform = `translate(${x}px, ${y}px)`;
}

noBtn.addEventListener("mouseover", moveNo);
noBtn.addEventListener("click", moveNo);

/* HEARTS */
function startHearts() {
  setInterval(() => {
    createHeart(man);
    createHeart(girl);
  }, 400);
}

function createHeart(person) {
  const heart = document.createElement("div");
  heart.className = "heart";
  heart.textContent = ["💖", "💕", "💘"][Math.floor(Math.random() * 3)];

  const rect = person.getBoundingClientRect();
  heart.style.left = rect.left + rect.width / 2 + "px";
  heart.style.top = rect.top - 10 + "px";

  document.body.appendChild(heart);
  setTimeout(() => heart.remove(), 2500);
}

/* MUSIC (browser-safe) */
function playMusic() {
  music.volume = 0.5;
  music.play().catch(() => {
    console.log("Autoplay blocked until user interaction");
  });
}
