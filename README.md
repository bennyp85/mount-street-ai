# Mount Street Neighbourhood House — Everyday AI

A friendly, senior-accessible website built for the **Everyday AI** sessions at **Mount Street Neighbourhood House** (6 Mount Street, Glen Waverley VIC 3150). It gathers tips, an interactive Prompt Builder, curated AI tools, plain-English Australian AI news, session recaps, and a jargon-free glossary in one place.

## Features
- **Reading Comfort bar**: Switch between `A` (Normal), `A+` (Large), and `A++` (Extra Large) text, toggle **High Contrast** mode, or click **Print Page** for a clean handout.
- **Interactive Prompt Builder**: Uses the Session 1 reusable prompt pattern with 6 one-click examples and a Copy Prompt button.
- **Filterable Tips, AI Tools & News**: Filter by topic, compare Gemini vs ChatGPT vs Kimi, and expand news stories to read the *Me / Younger Generations / Society* discussion lenses and verified Australian sources.
- **Session Recaps**: Tabbed summaries of Session 1, Session 2 (all 8 group-voted demos), and the Hands-On Workshop Guide (Four Practical Explorations).
- **Works everywhere**: Zero build tools required. You can double-click `index.html` directly on a computer or host it on GitHub Pages.

## Preview Locally
You can double-click `index.html` to open it in any browser, or run a quick local server with Python:

```bash
cd mount-street-ai
python3 -m http.server 8000
```

Then open <http://localhost:8000>.

## How to Add or Edit News, Tips, Tools, or Sessions
All content lives in [`data.js`](data.js) — you do not need to edit `index.html` to update the site.

To add a new news story, open `data.js`, find `news: [`, and paste an entry like this at the top of the list:

```js
{
  id: "my-new-story-2027",
  date: "January 2027",
  category: "everyday-ai", // scam-alerts | data-centres | digital-literacy | everyday-ai
  categoryLabel: "Everyday AI",
  title: "Short, clear headline",
  summary: "One or two plain-English sentences explaining why this matters.",
  details: [
    "First helpful point or takeaway.",
    "Second helpful point or takeaway."
  ],
  lenses: {
    me: "How this affects everyday life.",
    younger: "How this affects students and workers.",
    society: "Rules, responsibilities, or community impact."
  },
  sources: [
    { label: "Official Source Name", url: "https://www.example.gov.au" }
  ]
},
```

Save the file, refresh the browser, and commit your change.

## Publishing to GitHub Pages
This folder is ready to publish to <https://github.com/bennyp85/mount-street-ai>.

### Option A — Upload in your web browser (no Git required)
1. Go to <https://github.com/bennyp85/mount-street-ai>.
2. Click **uploading an existing file**.
3. Drag in `index.html`, `styles.css`, `app.js`, `data.js`, `README.md`, and `.nojekyll`.
4. Click **Commit changes**.
5. Go to **Settings → Pages → Build and deployment**, choose **Deploy from a branch**, select **`main`** and **`/ (root)`**, and click **Save**.
6. Your site will be live shortly at `https://bennyp85.github.io/mount-street-ai/`.

### Option B — Push with Git (on a computer with Git installed)
```bash
git init -b main
git add .
git commit -m "Add Mount Street Everyday AI website"
git remote add origin https://github.com/bennyp85/mount-street-ai.git
git push -u origin main
```

Then enable **Settings → Pages** as above.

## Notes
- Uses Australian English throughout and corrects the `"Mouns Street"` typo from the workshop slide decks to **Mount Street Neighbourhood House**.
- External images from the draft slide decks were intentionally omitted in favour of clean layout and crisp inline SVG icons so there are no broken or watermarked images.
