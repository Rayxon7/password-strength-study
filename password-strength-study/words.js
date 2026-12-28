// A small list of words that people often build passwords from.
// Real attackers use lists with millions of leaked passwords; this list is
// only big enough to show the idea.
const WORDS = [
  "password", "pass", "admin", "welcome", "login", "qwerty", "qwertyuiop", "asdfgh", "zxcvbn",
  "abc", "abcd", "iloveyou", "love", "secret", "letmein", "monkey", "dragon", "master", "shadow",
  "sunshine", "princess", "football", "soccer", "baseball", "superman", "batman", "freedom",
  "flower", "summer", "winter", "spring", "autumn", "hello", "trustno1", "computer", "internet",
  "student", "school", "university", "teacher", "family", "friend", "forever", "angel", "happy",
  "tashkent", "uzbekistan", "samarkand", "bukhara", "london", "paris", "america",
  "alex", "anna", "maria", "john", "david", "ali", "aziz", "dilnoza", "rayxon", "kamola",
  "apple", "banana", "orange", "coffee", "chocolate", "pizza", "tiger", "lion", "cat", "dog",
  "google", "facebook", "instagram", "telegram", "youtube", "netflix", "samsung", "iphone",
  "starwars", "pokemon", "minecraft", "roblox", "music", "guitar", "piano", "star", "moon", "sun",
];

if (typeof module !== "undefined") module.exports = { WORDS };
