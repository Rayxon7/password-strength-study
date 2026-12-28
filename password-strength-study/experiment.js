// Compares the usual strength meter with two attacks on 30 test passwords.
// Run with: node experiment.js
const crypto = require("crypto");
const fs = require("fs");
const { ruleScore, bruteForceGuesses, wordGuesses, dictionaryAttack, timeText } = require("./password.js");
const { WORDS } = require("./words.js");

// Groups of test passwords. None of them is a real person's password.
const TESTS = {
  "word + changes": ["P@ssw0rd2026", "Summer2025!", "Welcome123", "Tashkent2026!", "Dr@gon99", "Football10!",
                     "L0nd0n1990", "Superman7", "Princess2000!", "Iloveyou123"],
  "two common words": ["CoffeeTiger123", "applebanana", "SunshineMoon!", "MusicGuitar1", "DogCat123"],
  "short random": ["kT9#vQ2m", "x7Lp", "Qm4!z", "a8Zk2p", "hR3$"],
  "long random": ["v8#Kq2!mZp9Lw4xR", "T5r!nB8qXz2#Lm6W", "pQ7$wE3!rT9&yU2k"],
  "passphrase": ["purple-kettle-river-moon", "quiet orange bicycle lamp", "seven-cloudy-turtles-dance",
                 "notebook window silver garden", "frozen-tea-under-stars", "brave-onion-jazz-planet",
                 "maple river kite spoon", "maple-river-kite-spoon-cloud-lamp"],
};

// How many SHA-256 guesses this computer can try per second.
function measureSpeed() {
  const target = crypto.createHash("sha256").update("not-this").digest("hex");
  const start = process.hrtime.bigint();
  let count = 0;
  while (process.hrtime.bigint() - start < 1_000_000_000n) {
    for (let i = 0; i < 1000; i++) {
      if (crypto.createHash("sha256").update("guess" + count).digest("hex") === target) break;
      count++;
    }
  }
  return count;
}

function main() {
  const speed = measureSpeed();
  console.log(`This computer: about ${speed.toLocaleString()} SHA-256 guesses per second (one CPU core)\n`);

  const rows = [];
  for (const [group, passwords] of Object.entries(TESTS)) {
    for (const pw of passwords) {
      // Each attack gives a number of guesses; the attacker uses the fastest one.
      const attacks = { "brute force": bruteForceGuesses(pw) };
      const dictionary = dictionaryAttack(pw, WORDS);
      if (dictionary !== null) attacks["dictionary"] = dictionary;
      const byWord = wordGuesses(pw);
      if (byWord !== null) attacks["word guessing"] = byWord;
      const [method, guesses] = Object.entries(attacks).sort((a, b) => a[1] - b[1])[0];
      rows.push({
        group, pw, rule: ruleScore(pw), method, guesses,
        time: timeText(guesses, speed),
        fast: timeText(guesses, speed * 1000),
      });
    }
  }

  console.log("Password                        | Group            | Meter | Cracked by    | Time (this CPU)          | 1000x faster attacker");
  for (const r of rows) {
    console.log(`${r.pw.padEnd(31)} | ${r.group.padEnd(16)} | ${r.rule}/5   | ${r.method.padEnd(13)} | ${r.time.padEnd(24)} | ${r.fast}`);
  }

  // Summary: does a "strong" meter score mean the password is hard to crack?
  const strong = rows.filter((r) => r.rule >= 4);
  const weakButStrong = strong.filter((r) => r.guesses / speed < 3600);
  const lowScoreHard = rows.filter((r) => r.rule < 4 && r.guesses / speed > 3600 * 24 * 365 * 10);
  console.log(`\nShown as strong (4-5): ${strong.length} passwords`);
  console.log(`  ...but cracked in under an hour: ${weakButStrong.length}`);
  console.log(`Shown as weak (0-3) but would take over 10 years: ${lowScoreHard.length}`);

  const lines = ["# Results", "", `Speed: about ${speed.toLocaleString()} SHA-256 guesses per second on one CPU core.`, "",
    "| Password | Group | Meter | Cracked by | Time (this CPU) | 1000x faster attacker |", "|---|---|---|---|---|---|",
    ...rows.map((r) => `| \`${r.pw}\` | ${r.group} | ${r.rule}/5 | ${r.method} | ${r.time} | ${r.fast} |`), "",
    `- Shown as strong (4-5): ${strong.length}, cracked in under an hour: ${weakButStrong.length}`,
    `- Shown as weak (0-3) but would take over 10 years: ${lowScoreHard.length}`];
  fs.mkdirSync("results", { recursive: true });
  fs.writeFileSync("results/results.md", lines.join("\n") + "\n");
}

main();
