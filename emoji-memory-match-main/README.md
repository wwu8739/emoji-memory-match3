# 🐱‍👤 Emoji Memory Match

**Developer:** Wansheng Wu  
**Date:** March 28, 2026  
**Goal:** Match all emoji pairs with the fewest attempts and fastest time.

## Live Links

- Live demo: https://wwu8739.github.io/emoji-memory-match/
- Source code: https://github.com/wwu8739/emoji-memory-match
- Developer profile: https://github.com/wwu8739

## How to Play

Flip two cards at a time. If the emoji match, they stay revealed. If they do not match, they flip back over. Finish the board as quickly as possible.

## Technologies Used

- HTML5 semantic landmarks
- Bootstrap 5 navbar, cards, buttons, and modals
- Custom CSS with Google Fonts, CSS variables, advanced selectors, and reduced-motion support
- Modern JavaScript with ES modules
- localStorage for player settings and best score

## Wireframe

The project wireframe is stored at [`images/wireframe.svg`](images/wireframe.svg).

## Code Explanation

```js
export function createDeck(pairs, theme) {
  const emojis = shuffle(themes[theme] ?? themes.animals).slice(0, pairs);
  return shuffle(emojis.flatMap((emoji, index) => [
    { id: `${index}-a`, emoji, matched: false },
    { id: `${index}-b`, emoji, matched: false }
  ]));
}
```

This function builds the game from a data array instead of hard-coded HTML. It chooses emoji from the selected theme, creates two matching card objects for each emoji, then shuffles the full deck so each new round has a different layout.

## Project Structure

```text
/root
  index.html
  /scripts
    app.js
    game.js
    storage.js
  /styles
    game.css
  /images
    wireframe.svg
    screenshot1.jpg
    screenshot2.jpg
  README.md
```

## Known Omissions

No known omissions.
