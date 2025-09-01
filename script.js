
let lastAdvice = ""; // store last advice text

// Typing effect
function typeText(element, text, speed = 40) {
  element.innerText = "";
  let i = 0;
  let timer = setInterval(() => {
    element.innerText += text.charAt(i);
    i++;
    if (i >= text.length) clearInterval(timer);
  }, speed);
}

// Play beep
function playBeep() {
  const beep = new Audio("https://actions.google.com/sounds/v1/alarms/beep_short.ogg");
  beep.play();
}

// Loading spinner
function showLoading(show) {
  document.getElementById("loading").style.display = show ? "block" : "none";
}

// Speak advice
function speakAdvice(text) {
  if ("speechSynthesis" in window) {
    let utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = "en-US";
    utterance.pitch = 1;
    utterance.rate = 1;
    utterance.volume = 1;
    speechSynthesis.speak(utterance);
  }
}

// Repeat advice
function repeatAdvice() {
  if (lastAdvice) {
    speakAdvice(lastAdvice);
  }
}

// Main function
function getAdvice() {
  let symptoms = document.getElementById("symptoms").value.toLowerCase();
  let age = parseInt(document.getElementById("age").value);
  let duration = parseInt(document.getElementById("duration").value);

  let advice = "Please enter valid details.";
  let emergency = false;

  showLoading(true);

  setTimeout(() => {
    if (symptoms.includes("fever") && duration > 3) {
      advice = "Fever for more than 3 days — please consult a nurse.";
    } else if (symptoms.includes("cough") && age < 5) {
      advice = "Cough in children under 5 can be serious — consult a nurse.";
    } else if (symptoms.includes("breathing")) {
      advice = "⚠️ Difficulty breathing is an emergency! Seek help immediately.";
      emergency = true;
    } else {
      advice = "Monitor symptoms. If they worsen, seek medical help.";
    }

    lastAdvice = advice; // save for repeat

    let adviceBox = document.getElementById("advice");
    adviceBox.classList.remove("show", "emergency");

    setTimeout(() => {
      typeText(adviceBox, advice);
      adviceBox.classList.add("show");

      speakAdvice(advice); // speak out loud
      document.getElementById("repeatBtn").style.display = "inline-block";

      if (emergency) {
        adviceBox.classList.add("emergency");
        playBeep();
      }

      let nurse = document.getElementById("nurse");
      nurse.style.transform = "rotate(-20deg)";
      setTimeout(() => (nurse.style.transform = "rotate(0deg)"), 600);
    }, 300);

    showLoading(false);
  }, 1500);
}

// Simulated payment
function consultNurse() {
  window.open("https://flutterwave.com/pay/dummy-link", "_blank");
}

// Dark mode
function toggleDarkMode() {
  document.body.classList.toggle("dark");
  const btn = document.querySelector(".dark-toggle");
  btn.innerText = document.body.classList.contains("dark") ? "☀️ Light Mode" : "🌙 Dark Mode";
}
