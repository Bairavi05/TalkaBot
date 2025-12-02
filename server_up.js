const textInput = document.getElementById("text-input");
const speakBtn = document.getElementById("speak");
const stopBtn = document.getElementById("stop");
const historyList = document.getElementById("history");

const rate = document.getElementById("rate");
const pitch = document.getElementById("pitch");
const volume = document.getElementById("volume");

const speech = new SpeechSynthesisUtterance();
let voices = [];
const voiceselect = document.getElementById("voices");

// --- Populate voice options ---
function populateVoices() {
  voices = window.speechSynthesis.getVoices();
  voiceselect.innerHTML = "";

  voices.forEach((voice, i) => {
    const option = document.createElement("option");
    option.textContent = `${voice.name} (${voice.lang})`;
    option.value = i;
    voiceselect.appendChild(option);
  });

  if (voices.length > 0) {
    speech.voice = voices[0];
  }
}

window.speechSynthesis.onvoiceschanged = populateVoices;
populateVoices();

voiceselect.addEventListener("change", () => {
  speech.voice = voices[voiceselect.value];
});

// --- Load saved history from localStorage ---
function loadHistory() {
  const savedHistory = JSON.parse(localStorage.getItem("speechHistory")) || [];
  savedHistory.forEach((text) => {
    const li = document.createElement("li");
    li.textContent = text;
    historyList.appendChild(li);
  });
}

// --- Save to history list and localStorage ---
function addToHistory(text) {
  const li = document.createElement("li");
  li.textContent = text;
  historyList.appendChild(li);

  // Save to localStorage
  let savedHistory = JSON.parse(localStorage.getItem("speechHistory")) || [];
  savedHistory.push(text);
  localStorage.setItem("speechHistory", JSON.stringify(savedHistory));
}

// --- Speak Function ---
speakBtn.addEventListener("click", () => {
  const text = textInput.value.trim();
  if (text === "") return alert("Please type something!");

  speech.text = text;
  speech.rate = rate.value;
  speech.pitch = pitch.value;
  speech.volume = volume.value;

  window.speechSynthesis.cancel();
  window.speechSynthesis.speak(speech);

  addToHistory(text); // save it immediately after starting
});

// --- Stop Function ---
stopBtn.addEventListener("click", () => {
  window.speechSynthesis.cancel();
});

// --- Reset Avatar/Status when speech ends (optional) ---
speech.onend = () => {
  console.log("Speech ended");
};

// --- Load existing history when page loads ---
//window.onload = loadHistory;
