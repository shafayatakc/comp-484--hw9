# JavaScript Mini Demo — Homework 9

## GitHub Pages Link

[Live Site](https://YOUR-USERNAME.github.io/YOUR-REPO-NAME/)

> Replace the URL above with your actual GitHub Pages link after enabling it in your repository settings.

---



## Built-In Objects and Methods Used

### `Date` Object
- `new Date()` — creates an object representing the current date and time
- `.getMonth()` — returns the month (0–11); add 1 to get the human-readable month
- `.getDate()` — returns the day of the month (1–31)
- `.getFullYear()` — returns the four-digit year

### `Number` Object
- `Number()` — converts a value to a number
- `Number.isNaN()` — checks whether a value is NaN (Not a Number)
- `Number.isInteger()` — checks whether a value is a whole integer
- `.toFixed(2)` — formats a number to a specified number of decimal places

---

## Reflection

The easiest part was the Date Display section; using the built-in Date methods was straightforward once I accounted for the 0-indexed months. Part 2 was the most challenging because the instructions required repeating the conversion logic for four separate variables without using loops or arrays. I learned that the Date object tracks time in milliseconds from 1970 and provides easy getters for custom formatting. For the Number object, I discovered that Number.isNaN() is essential since NaN is never equal to itself, making traditional comparison operators useless. 
---

