# Password Strength vs Cracking Time

**Question:** Does a usual password strength meter tell us how hard a password is to crack?

Most sign-up pages judge a password by rules: at least 8 characters, an uppercase letter, a number and a symbol. An attacker does not follow these rules. They try common words with common changes first. This project compares the two views on 31 test passwords and includes a web page to try your own.

Built with **JavaScript** (Node for the experiment, plain HTML and CSS for the page).

## Method
1. **Strength meter** (`ruleScore`): one point for each rule, 0 to 5. A score of 4 or 5 counts as "strong".
2. **Three attacks** (`password.js`). The attacker uses whichever needs the fewest guesses:

| Attack | How it guesses |
|---|---|
| Brute force | Every combination of the character types used, up to the same length |
| Dictionary | About 100 common words, with capital letters, look-alike symbols (`a` → `@`, `o` → `0`) and endings like `123`, `!` or a year. Also two words joined together |
| Word guessing | For passphrases: whole words from a 7776-word list (the size of the EFF passphrase list) |

3. **Speed:** `experiment.js` measures how many SHA-256 hashes one CPU core can try per second. It was about 1 to 1.5 million on my computer, depending on the run. A second column shows an attacker 1000 times faster. This is an assumption, not a measurement.

## Results
Full table: [results/results.md](results/results.md).

| Group | Meter says | Cracked in |
|---|---|---|
| Word + changes (`P@ssw0rd2026`, `Summer2025!`) | Strong, 4–5/5 | Under a second, 9 of 10 |
| Two common words (`CoffeeTiger123`) | Mostly strong | Under a second, 5 of 5 |
| Short random (`hR3$`, `Qm4!z`) | Mixed | Seconds to hours |
| 8-character random (`kT9#vQ2m`) | Strong, 5/5 | Over 100 years on one core, about 50 days at 1000× |
| Four-word passphrase | Weak, 3/5 | Over 70 years on one core, about a month at 1000× |
| Six-word passphrase | Weak, 3/5 | More than a million years |
| 16-character random | Strong, 5/5 | More than a million years |

- **20 passwords were shown as strong, and 14 of them were cracked in under an hour.**
- **8 passwords were shown as weak but would take more than 10 years** on one core. All of them were passphrases.

## Findings
1. **The meter rewards the wrong things.** `P@ssw0rd2026` gets 5/5, but it is a common word with common changes, so it falls in under a second.
2. **Length matters more than symbols.** A six-word passphrase with no capitals or numbers scored 3/5 but was the strongest kind tested.
3. **Character counting overestimates passphrases.** Counted letter by letter, a four-word passphrase looks impossible to crack. Counted word by word, it is around 70 years on one core and about a month for the faster attacker.
4. **My dictionary attack also has gaps.** `Dr@gon99` survived because it changes only one letter, a pattern my rules did not try. A real attacker with more rules would find it.

## The web page
Open `index.html`. It shows the meter score and the attacker's time side by side. Everything runs in the browser and nothing is sent anywhere. Still, do not type a password you really use.

## Limitations
- The dictionary has about 100 words. Real attackers use lists of millions of leaked passwords, so most results here are **optimistic**.
- Real services store passwords with slow hashes like bcrypt, which are much slower to attack than SHA-256.
- All test passwords were made up for this project.

## Run
```
node test.js
node experiment.js
```
Then open `index.html` in a browser.
