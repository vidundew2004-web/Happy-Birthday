window.onload = () => {

  setTimeout(() => {
    document.body.classList.remove("not-loaded");
  },1000);

  // 💖 show text WITH delay (nice effect)
  setTimeout(() => {
    finalText.style.opacity = "1";
    finalText.style.transform = "translateY(0)";
  }, 800);


  /* STARS */

  setTimeout(() => {
    document.body.classList.add("show-sky");
  },5000);

  /* MOVE FLOWERS UP */

  setTimeout(() => {
    document.body.classList.add("move-camera");
  },5500);


};
function startFireworks() {

  const fire = document.getElementById("fireworksStage");

  // show layer
  fire.style.opacity = "1";

  // IMPORTANT: wait for browser render
  requestAnimationFrame(() => {

    // clear previous canvas
    /* fire.innerHTML = ""; */

    // start fireworks
    function startFireworks() {

  $("#fireworksStage").fireworks({
  sound:false,
  width: window.innerWidth,
  height: window.innerHeight,
  opacity:0.6
});

}
  });
}
  // 🌌 sky view reached

  // wait 3 seconds
  setTimeout(() => {

  document.getElementById("fireworksStage").style.opacity = "1";

}, 10000);
setTimeout(() => {

  // show fireworks
  document.getElementById("fireworksStage").style.opacity = "1";

  // show birthday text slightly later
  setTimeout(() => {

    document.getElementById("birthdayText").style.opacity = "1";

  }, 1500);

}, 13000);
setTimeout(() => {

  document.getElementById("birthdayText").style.opacity = "1";

  document.getElementById("birthdayText").style.transform =
  "translate(-50%, -50%) scale(1)";

  // show button after text
  setTimeout(() => {

    const btn = document.getElementById("messageBtn");

    btn.style.opacity = "1";

    btn.style.transform =
    "translateX(-50%) scale(1)";

  }, 2000);

}, 13000);

document.addEventListener("DOMContentLoaded", () => {

  const btn = document.getElementById("messageBtn");
  const birthdayText = document.getElementById("birthdayText");
  const letter = document.getElementById("letterBox");

  btn.addEventListener("click", () => {

    // ❌ hide birthday text
    birthdayText.style.opacity = "0";
    birthdayText.style.transform =
      "translate(-50%, -50%) scale(0.5)";

    // ❌ hide button
    btn.style.opacity = "0";
    btn.style.transform = "translateX(-50%) scale(0.5)";
    btn.style.pointerEvents = "none";

    // ✅ show letter
    setTimeout(() => {

      letter.style.visibility = "visible";
      letter.style.opacity = "1";
      letter.style.transform =
        "translate(-50%, -50%) scale(1)";
      letter.style.pointerEvents = "auto";

    }, 500);

  });

});