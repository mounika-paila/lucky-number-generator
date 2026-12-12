# What's Your Lucky Number?

A fun, responsive Lucky Number Generator built with HTML, CSS, and vanilla JavaScript.

## Features

- Generates a random number from 1 to 100
- Avoids generating the same number consecutively
- Displays a number-specific encouraging message
- Shows the generation date
- Copies the lucky number to the clipboard
- Keeps the last five generated numbers
- Includes reset and friendly welcome states
- Uses smooth animations and responsive glassmorphism styling

## Files

- `index.html` - Application structure and content
- `style.css` - Layout, colors, animations, and responsive design
- `script.js` - Number generation and all interactive behavior

## Run Locally

No installation or internet connection is required.

1. Open this project folder.
2. Open `index.html` in a modern web browser.

Alternatively, start a basic local server:

```powershell
python -m http.server 8000
```

Then visit `http://localhost:8000` in your browser.

## How It Works

HTML provides the number card, buttons, and history section. CSS creates the gradient, glass effect, responsive layout, and animations. JavaScript listens for button clicks, uses `Math.random()` to select numbers, updates the page, prevents consecutive repeats, and manages copy and reset actions.
