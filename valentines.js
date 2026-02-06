const man = document.getElementById("man");
const proposal = document.getElementById("proposal");
const yesBtn = document.getElementById("yes");
const noBtn = document.getElementById("no");
const message = document.getElementById("message");

/* Stop walking and give flower */
setTimeout(() => {
  man.classList.remove("walking");
  man.classList.add("give");
  proposal.style.display = "block";
}, 5000);

/* YES */
yesBtn.addEventListener("click", () => {
  message.style.display = "block";
  yesBtn.style.display = "none";
  noBtn.style.display = "none";
});

/* NO escapes */
function moveNo() {
  const x = Math.random() * 200 - 100;
  const y = Math.random() * 80;
  noBtn.style.transform = `translate(${x}px, ${y}px)`;
}

noBtn.addEventListener("mouseover", moveNo);
noBtn.addEventListener("click", moveNo);
