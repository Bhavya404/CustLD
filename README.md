# CustLD — Ayva (DSA 500 Master Roadmap)

An interactive, clutter-free DSA roadmap covering **500 curated LeetCode problems** across **15 core concepts** (sourced from Striver's A2Z/SDE Sheet, NeetCode 150/All, Blind 75, and LeetCode Top Interview 150).

## Features
- **500 Problems Across 15 Topics**: Collapsible topic accordions (`01 Arrays & Hashing` through `15 Dynamic Programming`) with difficulty breakdowns and search/filter controls.
- **Cognitive Science Workflow**: Active Recall gates (hidden intuition, approach/complexity, and optimal code until clicked), Feynman-style explanations, and `[R]` / `[Y]` / `[G]` spaced-repetition confidence tags.
- **Dual-Language Code Cards**: Rounded dark syntax-highlighted solutions in **C++** and **Python** with line-wrap and copy controls.
- **Permanent Persistence & Sync**: Automatic `localStorage` + `IndexedDB` persistence, JSON export/import, File System auto-save linking, GitHub Gist cloud sync, and LeetCode solved-ID bulk import.

## Run Locally
Open `index.html` directly, or start a local static server:

```sh
python3 -m http.server 8766 --bind 127.0.0.1
```

Then visit `http://127.0.0.1:8766/index.html`.
