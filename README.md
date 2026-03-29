# TN Elections 2026 — Dashboard Clone

A full functional clone of [tnelections2026.in](https://tnelections2026.in), built as static HTML/CSS/JS — ready for GitHub Pages deployment.

## Pages

| Page | File | Description |
|------|------|-------------|
| Home | `index.html` | Election KPIs, charts, schedule, key constituencies |
| Alliances | `alliances.html` | Seat-sharing breakdown, alliance profiles |
| Manifesto | `manifesto.html` | Party promises comparison |
| Candidates | `candidates.html` | Searchable/filterable candidate explorer |
| Constituencies | `constituencies.html` | All 234 segments with elector data + modal |
| Elector Stats | `elector-stats.html` | Gender, age, district-level voter data |
| Results | `results.html` | Historical analysis + counting countdown |
| Compare | `compare.html` | Side-by-side constituency comparison |
| About | `about.html` | Data sources, methodology |

## File Structure

```
tn-elections/
├── index.html
├── alliances.html
├── manifesto.html
├── candidates.html
├── constituencies.html
├── elector-stats.html
├── results.html
├── compare.html
├── about.html
├── style.css        ← shared stylesheet
├── shared.js        ← shared layout helpers
├── data.js          ← all mock data
└── README.md
```

## Deploy to GitHub Pages

1. Create a new GitHub repo
2. Upload all files (maintain flat structure — no subdirectories needed)
3. Go to **Settings → Pages → Source → Deploy from branch → main → / (root)**
4. Your site will be live at `https://yourusername.github.io/repo-name/`

## To Replace Mock Data with Real Data

- Edit `data.js` — all mock data lives there
- `DATA.candidates` — replace with real ECI/CEO candidate list (JSON)
- `DATA.constituencies` — replace with real elector roll data
- `DATA.electorStats.districtData` — replace with TN CEO district data

## Tech Stack

- Plain HTML5 + CSS3 + Vanilla JS (no build step required)
- [Chart.js 4.4](https://www.chartjs.org/) via CDN for all charts
- [IBM Plex Sans + IBM Plex Mono](https://fonts.google.com/) via Google Fonts
- No frameworks, no dependencies to install

## Data Sources (Production)

- [Election Commission of India](https://eci.gov.in)
- [Tamil Nadu Chief Electoral Officer](https://www.elections.tn.gov.in)
