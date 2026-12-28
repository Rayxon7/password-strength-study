// Two ways to judge a password, and an attack to test them.
// No page code here, so this file runs in the browser and in Node.

// ---------- 1. The usual strength meter: checks rules ----------
function ruleScore(pw) {
  let score = 0;
  if (pw.length >= 8) score++;
  if (/[a-z]/.test(pw)) score++;
  if (/[A-Z]/.test(pw)) score++;
  if (/[0-9]/.test(pw)) score++;
  if (/[^A-Za-z0-9]/.test(pw)) score++;
  return score; // 0 to 5; 4 or more is usually shown as "strong"
}

// ---------- 2. Brute force: try every combination ----------
function charsetSize(pw) {
  let size = 0;
  if (/[a-z]/.test(pw)) size += 26;
  if (/[A-Z]/.test(pw)) size += 26;
  if (/[0-9]/.test(pw)) size += 10;
  if (/[^A-Za-z0-9]/.test(pw)) size += 33;
  return size;
}

// Number of guesses to try every password up to this length with this character set.
function bruteForceGuesses(pw) {
  const size = charsetSize(pw);
  let total = 0;
  for (let length = 1; length <= pw.length; length++) total += Math.pow(size, length);
  return total;
}

// A smarter brute force for passphrases: guess whole words instead of letters.
// 7776 is the size of the EFF word list that is often used to make passphrases.
function wordGuesses(pw) {
  const words = pw.split(/[\s-]+/).filter(Boolean);
  if (words.length < 3) return null;
  return Math.pow(7776, words.length);
}

// ---------- 3. Dictionary attack: common words and common changes ----------
const LEET = { a: "@", o: "0", e: "3", i: "1", s: "$" };

// Replaces letters with look-alike symbols. "soft" keeps the letter s.
function leet(word, soft) {
  return word.split("").map((c) => (soft && c === "s" ? c : LEET[c] || c)).join("");
}

function variants(word) {
  const cap = word[0].toUpperCase() + word.slice(1);
  return [...new Set([word, cap, word.toUpperCase(), leet(word), leet(cap), leet(word, true), leet(cap, true)])];
}

function endings() {
  const list = ["", "!", "?", "."];
  for (let n = 0; n <= 99; n++) list.push(String(n), n + "!");
  for (let n = 0; n <= 9; n++) list.push("0" + n);
  for (let y = 1950; y <= 2030; y++) list.push(String(y), y + "!");
  list.push("123", "1234", "12345", "123456", "123!", "@123");
  return list;
}
const ENDINGS = endings();

// Tries the guesses in a fixed order and counts them. Returns the number of
// guesses needed, or null if the password was not found.
function dictionaryAttack(pw, words) {
  let guesses = 0;
  // one word with an ending
  for (const word of words) {
    for (const v of variants(word)) {
      for (const end of ENDINGS) {
        guesses++;
        if (v + end === pw) return guesses;
      }
    }
  }
  // two words joined, with a short ending
  for (const a of words) {
    for (const b of words) {
      for (const pair of [a + b, cap(a) + cap(b)]) {
        for (const end of ["", "1", "!", "123"]) {
          guesses++;
          if (pair + end === pw) return guesses;
        }
      }
    }
  }
  return null;
}

function cap(word) {
  return word[0].toUpperCase() + word.slice(1);
}

// Turns a number of guesses into a readable time at a given speed.
function timeText(guesses, perSecond) {
  let seconds = guesses / perSecond;
  const units = [["seconds", 60], ["minutes", 60], ["hours", 24], ["days", 365], ["years", Infinity]];
  for (const [name, size] of units) {
    if (seconds < size || name === "years") {
      if (name === "years" && seconds > 1e6) return "more than a million years";
      return seconds < 1 && name === "seconds" ? "under a second" : `${seconds.toFixed(1)} ${name}`;
    }
    seconds /= size;
  }
}

if (typeof module !== "undefined") {
  module.exports = { ruleScore, charsetSize, bruteForceGuesses, wordGuesses, dictionaryAttack, timeText, ENDINGS };
}
