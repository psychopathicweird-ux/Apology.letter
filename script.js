function selectOption(answer) {
  const question = document.getElementById("question");
  const yesBtn = document.getElementById("yes-button");
  const noBtn = document.getElementById("no-button");
  const catGif = document.getElementById("cat-heart.gif.gif");

  if (answer === "yes") {
    question.innerHTML = "Yay! 🥰 Thank you for forgiving me!";
    yesBtn.style.display = "none";
    noBtn.style.display = "none";
    catGif.src = "cat-heart.gif.gif"; // Switch to Happy Cat GIF
    createHearts();
  } else {
    // When "No" is clicked, the button runs away 😆
    const x = Math.random() * window.innerWidth * 0.6;
    const y = Math.random() * window.innerHeight * 0.6;
    noBtn.style.position = "absolute";
    noBtn.style.left = '${x}px';
    noBtn.style.top = '${y}px';
  }
}

// Floating hearts animation for when forgiveness is accepted 💖
function createHearts() {
  for (let i = 0; i < 20; i++) {
    const heart = document.createElement("div");
    heart.textContent = "💖";
    heart.style.position = "fixed";
    heart.style.left = Math.random() * 100 + "vw";
    heart.style.animation = "float 3s ease-in infinite";
    heart.style.fontSize = Math.random() * 30 + 20 + "px";
    document.body.appendChild(heart);

    setTimeout(() => heart.remove(), 3000);
  }
}

const style = document.createElement("style");
style.textContent = `
@keyframes float {
  0% { transform: translateY(0); opacity: 1; }
  100% { transform: translateY(-100vh); opacity: 0; }
}
`;
document.head.appendChild(style);