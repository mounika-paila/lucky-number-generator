// Keep the current number and recent results in memory for this page session.
let currentNumber = null;
let numberHistory = [];

const numberDisplay = document.getElementById("lucky-number");
const messageDisplay = document.getElementById("lucky-message");
const dateDisplay = document.getElementById("generated-date");
const historyList = document.getElementById("history-list");
const statusMessage = document.getElementById("status-message");
const generateButton = document.getElementById("generate-button");
const copyButton = document.getElementById("copy-button");
const resetButton = document.getElementById("reset-button");

function getLuckyMessage(number) {
  if (number <= 20) {
    return "A fresh beginning is waiting for you!";
  }
  if (number <= 40) {
    return "Good things are coming your way!";
  }
  if (number <= 60) {
    return "Your luck is shining today!";
  }
  if (number <= 80) {
    return "Something exciting might happen!";
  }
  return "Today could be your lucky day!";
}

function getNextNumber() {
  // Choose from the 99 alternatives when a number already exists.
  let number = Math.floor(Math.random() * (currentNumber === null ? 100 : 99)) + 1;
  if (currentNumber !== null && number >= currentNumber) {
    number += 1;
  }
  return number;
}

function renderHistory() {
  historyList.replaceChildren();

  if (numberHistory.length === 0) {
    const emptyItem = document.createElement("li");
    emptyItem.className = "history-empty";
    emptyItem.textContent = "Your numbers will appear here.";
    historyList.append(emptyItem);
    return;
  }

  numberHistory.forEach((number) => {
    const item = document.createElement("li");
    item.textContent = number;
    historyList.append(item);
  });
}

function generateLuckyNumber() {
  try {
    currentNumber = getNextNumber();
    numberHistory.unshift(currentNumber);
    numberHistory = numberHistory.slice(0, 5);

    numberDisplay.textContent = currentNumber;
    numberDisplay.classList.remove("is-changing");
    // Restart the animation so it also plays on consecutive clicks.
    void numberDisplay.offsetWidth;
    numberDisplay.classList.add("is-changing");

    messageDisplay.textContent = getLuckyMessage(currentNumber);
    dateDisplay.textContent = `Generated on ${new Date().toLocaleDateString(undefined, {
      year: "numeric",
      month: "long",
      day: "numeric",
    })}`;
    statusMessage.textContent = "";
    copyButton.disabled = false;
    resetButton.disabled = false;
    renderHistory();
  } catch (error) {
    statusMessage.textContent = "Sorry, we couldn't generate a number. Please try again.";
    console.error("Could not generate a lucky number:", error);
  }
}

async function copyLuckyNumber() {
  if (currentNumber === null) {
    statusMessage.textContent = "Generate a number before copying it.";
    return;
  }

  const textToCopy = String(currentNumber);
  try {
    if (navigator.clipboard && window.isSecureContext) {
      await navigator.clipboard.writeText(textToCopy);
    } else {
      const temporaryInput = document.createElement("textarea");
      temporaryInput.value = textToCopy;
      temporaryInput.setAttribute("readonly", "");
      temporaryInput.style.position = "fixed";
      temporaryInput.style.opacity = "0";
      document.body.append(temporaryInput);
      temporaryInput.select();
      const copied = document.execCommand("copy");
      temporaryInput.remove();

      if (!copied) {
        throw new Error("The browser did not allow copying to the clipboard.");
      }
    }

    statusMessage.textContent = "Lucky number copied!";
  } catch (error) {
    statusMessage.textContent = "Couldn't copy the number. Please select and copy it manually.";
    console.error("Could not copy the lucky number:", error);
  }
}

function resetGenerator() {
  currentNumber = null;
  numberHistory = [];
  numberDisplay.textContent = "?";
  numberDisplay.classList.remove("is-changing");
  messageDisplay.textContent = "Welcome! Your lucky number is waiting to be found.";
  dateDisplay.textContent = "";
  statusMessage.textContent = "";
  copyButton.disabled = true;
  resetButton.disabled = true;
  renderHistory();
}

generateButton.addEventListener("click", generateLuckyNumber);
copyButton.addEventListener("click", copyLuckyNumber);
resetButton.addEventListener("click", resetGenerator);
