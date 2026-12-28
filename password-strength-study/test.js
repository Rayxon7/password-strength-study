// Run with: node test.js
const assert = require("assert");
const { ruleScore, bruteForceGuesses, dictionaryAttack } = require("./password.js");
const { WORDS } = require("./words.js");

assert.strictEqual(ruleScore("P@ssw0rd2026"), 5);
assert.strictEqual(ruleScore("abc"), 1);
assert.strictEqual(bruteForceGuesses("ab"), 26 + 26 * 26);
assert.ok(dictionaryAttack("P@ssw0rd2026", WORDS) !== null, "common pattern is found");
assert.ok(dictionaryAttack("Summer2025!", WORDS) !== null);
assert.ok(dictionaryAttack("CoffeeTiger123", WORDS) !== null, "two words are found");
assert.strictEqual(dictionaryAttack("kT9#vQ2m", WORDS), null, "random password is not in the dictionary");
console.log("All tests passed");
