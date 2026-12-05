<div align="center">

# SIH26103
### Web-based Integrated Project Monitoring Platform

Track project progress, budget, milestones and delays in one place.

<a href="https://aryashsingh53-ag.github.io/SIH26103-Web-based-Integrated-Project-Monitoring-Platform/"><img src="https://img.shields.io/badge/%F0%9F%9A%80%20Live%20Demo-Open%20Website-ff6a13?style=for-the-badge" alt="Live Demo"></a>
<a href="https://github.com/aryashsingh53-AG/SIH26103-Web-based-Integrated-Project-Monitoring-Platform"><img src="https://img.shields.io/badge/GitHub-Source%20Code-0a2038?style=for-the-badge&logo=github" alt="Source Code"></a>
<a href="https://github.com/aryashsingh53-AG/SIH26103-Web-based-Integrated-Project-Monitoring-Platform/issues"><img src="https://img.shields.io/badge/Report-An%20Issue-d62d20?style=for-the-badge" alt="Issues"></a>

![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=flat-square&logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=flat-square&logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=flat-square&logo=javascript&logoColor=black)
![GitHub Pages](https://img.shields.io/badge/Hosted%20on-GitHub%20Pages-222?style=flat-square&logo=github)
![License](https://img.shields.io/badge/License-MIT-2ea44f?style=flat-square)
![Smart India Hackathon](https://img.shields.io/badge/Smart%20India%20Hackathon-SIH26103-0f5c63?style=flat-square)

</div>

---

## Quick links

| Button | Link |
|---|---|
| 🚀 **Live website** | https://aryashsingh53-ag.github.io/SIH26103-Web-based-Integrated-Project-Monitoring-Platform/ |
| 💻 **Repository** | https://github.com/aryashsingh53-AG/SIH26103-Web-based-Integrated-Project-Monitoring-Platform |
| 👤 **Author** | [Aryash Singh](https://github.com/aryashsingh53-AG) · [LinkedIn](https://www.linkedin.com/in/aryash-singh-0a4806410) · [Email](mailto:aryashsingh53@gmail.com) |

## Features
- **Site plan timeline**: every project as a bar from start to end, with a TODAY line and the finished part filled in
- **Summary strip**: project count, average progress, on-track, at-risk, delayed, budget spent
- **Project register**: search and filter by status, actual vs planned progress for each project
- **Automatic status**: On track, At risk, Delayed, Completed
- **Budget by department** chart
- Update progress, spending and milestones; add and delete projects
- Export all projects to CSV
- Light and dark mode, keyboard accessible, works on phones

## Status rules
| Status | When |
|---|---|
| ✅ Completed | Progress is 100% |
| 🔴 Delayed | Past the end date, or more than 20 points behind schedule |
| 🟠 At risk | More than 8 points behind schedule, or spending is over budget |
| 🟢 On track | Everything else |

## Project structure
```
SIH26103/
├── index.html              Page layout
├── assets/
│   ├── style.css           Styles
│   └── app.js              App logic and sample data
├── .github/workflows/
│   └── pages.yml           Auto-deploy to GitHub Pages
├── README.md
├── LICENSE
└── .gitignore
```
A single-file version (styles and script inside `index.html`) also works on its own.

## Run locally
Open `index.html` in any browser. No install or build step is needed.

## Deploy on GitHub Pages
1. Push this folder to a repository named `SIH26103` (branch `main`).
2. Go to **Settings → Pages**.
3. Choose **Deploy from a branch → main → / (root)** and save. (Or choose **GitHub Actions** to use `pages.yml`.)
4. Your site goes live at https://aryashsingh53-ag.github.io/SIH26103-Web-based-Integrated-Project-Monitoring-Platform/

## Data
Data is stored in the browser (localStorage), so each browser keeps its own copy. Edit the `seed()` function in `assets/app.js` to change the sample projects.

## Roadmap
- [ ] Shared backend and database (Node/Express + PostgreSQL or Firebase)
- [ ] Login with roles (admin, project manager, viewer)
- [ ] Document uploads
- [ ] Automatic delay alerts by email or SMS

## License
MIT © 2026 Aryash Singh
