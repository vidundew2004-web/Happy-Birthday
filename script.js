document.addEventListener("DOMContentLoaded", () => {

  let count = 5;

  const countdown = document.getElementById("countdown");
  const openBtn = document.getElementById("openBtn");
  const messageText = document.getElementById("messageText");

  console.log("JS loaded"); // check if script runs

  if (!openBtn) {
    console.error("Button not found!");
    return;
  }

  const timer = setInterval(() => {

    count--;

    if (count > 0) {
      countdown.innerText = count;
    } else {
      clearInterval(timer);

      countdown.innerText = "";

      messageText.style.display = "block";
      openBtn.style.display = "block";
    }

  }, 1000);

  openBtn.addEventListener("click", () => {

  messageText.style.display = "none";
  openBtn.style.display = "none";

  const flowerFrame = document.getElementById("flowerFrame");
  const finalText = document.getElementById("finalText");

  // 🌸 show flowers
  flowerFrame.style.display = "block";
  flowerFrame.src = flowerFrame.src;

  
});

flowers.style.transform = "translateY(1000px)";
});