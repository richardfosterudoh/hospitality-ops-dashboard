# 🍽️ Hospitality Ops Dashboard

![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=flat&logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=flat&logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=flat&logo=javascript&logoColor=black)
![No dependencies](https://img.shields.io/badge/dependencies-none-brightgreen?style=flat)
![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg?style=flat)

A small, dependency-free dashboard inspired by multi-outlet F&B duty management: inventory par levels with low-stock alerts, and a weekly staff schedule.

![Hospitality Ops Dashboard preview](preview.png)
*Preview with sample data.*

**Built by:** Richard Foster Udoh — F&B Duty Manager at Caesar Projects since 2022, BSc Information Technology.
**Skills shown:** HTML, CSS, vanilla JavaScript, DOM rendering, data filtering, practical operations logic (par levels, reorder quantities, shift coverage).

## ✨ Features
- Inventory table with category filter and live search
- Automatic status — **OK / Low / Critical** — from stock vs par level
- Suggested reorder quantity (par − stock)
- Summary cards: items tracked, low-stock count, critical count, staff scheduled
- Weekly schedule grid with shift counts per staff member
- Sample data only — edit the `inventory` and `schedule` arrays in `app.js` with your own

## ▶️ Run
Open `index.html` in any browser. No build step, no dependencies, works offline.

## 🗂️ Files
| File | Purpose |
|---|---|
| `index.html` | Page structure |
| `style.css` | Dark dashboard styling |
| `app.js` | Sample data + rendering logic |
| `preview.png` | Preview image (sample data) |

## License
MIT
