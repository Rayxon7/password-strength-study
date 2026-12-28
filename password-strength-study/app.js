// Page code: updates both cards every time the password changes.
const SPEED = 1e6;
const input = document.getElementById("pw");

function update() {
  const pw = input.value;
  if (!pw) {
    document.getElementById("meter").textContent = "-";
    document.getElementById("time").textContent = "-";
    document.getElementById("rules").innerHTML = "";
    document.getElementById("method").textContent = "";
    return;
  }

  const score = ruleScore(pw);
  const meter = document.getElementById("meter");
  meter.textContent = score >= 4 ? `Strong (${score}/5)` : `Weak (${score}/5)`;
  meter.className = "big " + (score >= 4 ? "good" : "bad");
  const checks = [
    ["At least 8 characters", pw.length >= 8], ["Lowercase letter", /[a-z]/.test(pw)],
    ["Uppercase letter", /[A-Z]/.test(pw)], ["Number", /[0-9]/.test(pw)], ["Symbol", /[^A-Za-z0-9]/.test(pw)],
  ];
  document.getElementById("rules").innerHTML = checks
    .map(([name, ok]) => `<li class="${ok ? "good" : "bad"}">${ok ? "✓" : "✗"} ${name}</li>`).join("");

  const attacks = { "trying every combination of characters": bruteForceGuesses(pw) };
  const dictionary = dictionaryAttack(pw, WORDS);
  if (dictionary !== null) attacks["a common word with common changes"] = dictionary;
  const byWord = wordGuesses(pw);
  if (byWord !== null) attacks["guessing whole words"] = byWord;
  const [method, guesses] = Object.entries(attacks).sort((a, b) => a[1] - b[1])[0];

  const seconds = guesses / SPEED;
  const time = document.getElementById("time");
  time.textContent = timeText(guesses, SPEED);
  time.className = "big " + (seconds > 3600 * 24 * 365 * 10 ? "good" : "bad");
  document.getElementById("method").textContent =
    `Fastest attack: ${method} (about ${guesses.toExponential(1)} guesses).`;
}

input.addEventListener("input", update);
