# 🍽️ Hospitality Ops Dashboard

![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=flat&logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=flat&logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=flat&logo=javascript&logoColor=black)
![No dependencies](https://img.shields.io/badge/dependencies-none-brightgreen?style=flat)
![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg?style=flat)

A small, dependency-free dashboard for small hospitality businesses: inventory par levels with low-stock alerts, a reorder list you can export, and a weekly staff schedule.

## Why this exists

Small hotels, restaurants and bars usually track stock and rotas in notebooks or scattered spreadsheets, and commercial operations software is priced for chains. This project is a free, open, single-file tool a small outlet can open in any browser - no server, no build step, no subscription - built from real day-to-day hospitality operations experience across multiple outlets.

## ✨ Features
- Inventory table with category filter and live search
- Automatic status - **OK / Low / Critical** - from stock vs par level
- Suggested reorder quantity (par − stock)
- **Export reorder list (CSV)** - one click downloads every item below par, ready to open in Excel/Sheets or send to a supplier
- Summary cards: items tracked, low-stock count, critical count, staff scheduled
- Weekly schedule grid with shift counts per staff member
- Sample data only - edit the `inventory` and `schedule` arrays in `app.js` with your own

## ▶️ Run
Open `index.html` in any browser. No build step, no dependencies, works offline.

## 🗂️ Files
| File | Purpose |
|---|---|
| `index.html` | Page structure |
| `style.css` | Dark dashboard styling |
| `app.js` | Sample data + rendering logic |
| `LICENSE` | MIT licence |
| `CHANGELOG.md` | Version history |
| `CONTRIBUTING.md` | How to contribute |

## 🗺️ Roadmap
- Load inventory from a CSV file instead of editing code
- Multiple outlets / locations
- Print-friendly reorder sheet
- Local storage so edits survive a page refresh

## Built by
**Richard Foster Udoh** - hospitality operations professional at Caesar Projects since 2022 (multi-outlet F&B operations, POS systems, guest experience), BSc Information Technology.
**Skills shown:** HTML, CSS, vanilla JavaScript, DOM rendering, data filtering, practical operations logic (par levels, reorder quantities, shift coverage).

## Contributing
Contributions are welcome - see [CONTRIBUTING.md](CONTRIBUTING.md).

## License
MIT - see [LICENSE](LICENSE).
