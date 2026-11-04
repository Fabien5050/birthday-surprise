# Birthday Surprise

A React + Vite birthday page based on the code you provided.

## Requirements
- Node.js (LTS recommended)
- npm (included with Node.js)

## Run the project
1. Extract the `birthday` folder.
2. Open the `birthday` folder in VS Code.
3. Open the VS Code terminal in that folder.
4. Run:

   ```bash
   npm install
   npm run dev
   ```

5. Open the local address printed in the terminal (usually http://localhost:5173).

## Create a production build
```bash
npm run build
```

## Where to make changes
- `src/App.jsx` — page content, messages, timeline, cards, and interactions.
- `src/index.css` — global styles.
- `tailwind.config.js` — Tailwind CSS configuration.
- `index.html` — browser tab title and page metadata.

## Personalize the page
Search in `src/App.jsx` for:
- `Happy Birthday, My Love` to change the greeting.
- `loveReasons` to edit the flip cards.
- `timelineEvents` to edit the memories.
- `envelopes` to edit the letter messages.
- `targetDate.setDate(...)` to change the demo countdown. The current code counts down to three days after the page is opened.

## Notes
- The supplied code had a small syntax typo in the confetti particle count; it has been corrected.
- The music buttons currently change their visual state, but the supplied code does not include an audio file or audio playback logic. Add your own music file and playback handling if you want real background music.
- Confetti is loaded from a CDN the first time it is triggered, so an internet connection is needed for that effect.
