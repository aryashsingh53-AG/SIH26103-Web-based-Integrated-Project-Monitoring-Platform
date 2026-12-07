<div align="center">

# SIH26103
### Web-based Integrated Project Monitoring Platform

**See every project's progress, budget, milestones and delays on one screen, and know what to fix first.**

<a href="https://aryashsingh53-ag.github.io/SIH26103-Web-based-Integrated-Project-Monitoring-Platform/"><img src="https://img.shields.io/badge/%F0%9F%9A%80%20Live%20Demo-Open%20Website-ff6a13?style=for-the-badge" alt="Live Demo"></a>
<a href="https://github.com/aryashsingh53-AG/SIH26103-Web-based-Integrated-Project-Monitoring-Platform"><img src="https://img.shields.io/badge/GitHub-Source%20Code-0a2038?style=for-the-badge&logo=github" alt="Source Code"></a>
<a href="https://github.com/aryashsingh53-AG/SIH26103-Web-based-Integrated-Project-Monitoring-Platform/issues"><img src="https://img.shields.io/badge/Report-An%20Issue-d62d20?style=for-the-badge" alt="Issues"></a>

![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=flat-square&logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=flat-square&logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=flat-square&logo=javascript&logoColor=black)
![Firebase](https://img.shields.io/badge/Auth-Firebase-FFCA28?style=flat-square&logo=firebase&logoColor=black)
![GitHub Pages](https://img.shields.io/badge/Hosted%20on-GitHub%20Pages-222?style=flat-square&logo=github)
![License](https://img.shields.io/badge/License-MIT-2ea44f?style=flat-square)
![Smart India Hackathon](https://img.shields.io/badge/Smart%20India%20Hackathon-SIH26103-0f5c63?style=flat-square)

</div>

---

## Contents
[The problem](#the-problem) · [Our solution](#our-solution) · [Screenshots](#screenshots) · [Features](#features) · [How status is decided](#how-status-is-decided) · [Tech stack](#tech-stack) · [Run locally](#run-locally) · [Deploy](#deploy-on-github-pages) · [Set up login](#set-up-login-firebase) · [Roadmap](#roadmap) · [Author](#author)

## The problem
Government and public projects are usually tracked in separate spreadsheets, reports and emails. Managers see delays and budget overruns late, when they are already expensive to fix.

## Our solution
One web dashboard that puts every project on a single timeline, compares **actual progress with planned progress**, and warns managers early about projects that are at risk or late.

## Quick links

| Button | Link |
|---|---|
| 🚀 **Live website** | https://aryashsingh53-ag.github.io/SIH26103-Web-based-Integrated-Project-Monitoring-Platform/ |
| 💻 **Repository** | https://github.com/aryashsingh53-AG/SIH26103-Web-based-Integrated-Project-Monitoring-Platform |
| 👤 **Author** | [Aryash Singh](https://github.com/aryashsingh53-AG) · [LinkedIn](https://www.linkedin.com/in/aryash-singh-0a4806410) · [Email](mailto:aryashsingh53@gmail.com) |

## Screenshots
<table>
  <tr>
    <td align="center"><img src="screenshot-summary.png" width="250" alt="Summary and Needs attention"><br><sub><b>Summary, health score and alerts</b></sub></td>
    <td align="center"><img src="screenshot-timeline.png" width="250" alt="Project timeline"><br><sub><b>Project timeline</b></sub></td>
  </tr>
  <tr>
    <td align="center"><img src="screenshot-projects.png" width="250" alt="All projects table"><br><sub><b>All projects with search and filter</b></sub></td>
    <td align="center"><img src="screenshot-details.png" width="250" alt="Project details and budget chart"><br><sub><b>Budget chart and project details</b></sub></td>
  </tr>
</table>

## Features

**Monitor**
- **Project timeline**: every project as a bar from start to end date, with a TODAY line and the finished part filled in
- **Summary strip**: project count, average progress, on track, at risk, delayed, budget spent
- **Automatic status**: On track, At risk, Delayed, Completed
- **Budget by department** chart

**Act early**
- **Needs attention panel**: finds problems automatically (past deadline, far behind schedule, over budget, deadline within 30 days, overdue milestones). Click an alert to open that project
- **Portfolio health score** out of 100

**Manage**
- Add and delete projects; update progress, spending and milestones
- Search and filter the project list by status
- Export all projects to CSV
- Print report (save as PDF)

**Use**
- Login and Register with email and password (Firebase Authentication). The dashboard opens only after login
- **Safer registration**: full name, live password checklist with strength meter (8 to 64 characters, upper and lower case, number, symbol, no spaces, not a common password, no name or email inside it), confirm password and a captcha
- **Cloud save**: each user's projects are saved to their own account (Cloud Firestore) and open on any phone or computer
- Welcome guide, help popup and plain-language status explanations
- Light and dark mode button, keyboard accessible, works on phones

## How status is decided
| Status | When |
|---|---|
| ✅ Completed | Progress is 100% |
| 🔴 Delayed | Past the end date, or more than 20 points behind schedule |
| 🟠 At risk | More than 8 points behind schedule, or spending is over budget |
| 🟢 On track | Everything else |

*Planned progress* is how far along the project should be today, based on its start and end dates. *Points behind* = planned progress minus actual progress.

## Tech stack
| Part | Technology |
|---|---|
| Frontend | HTML5, CSS3, vanilla JavaScript (no build step) |
| Login | Firebase Authentication (Email/Password) |
| Data | Cloud Firestore (one private document per user), with a copy on the device |
| Hosting | GitHub Pages |

## Project structure
`index.html` is a single-file app (HTML, CSS and JavaScript together), so the live site needs only this file.

```
├── index.html      The whole website
├── README.md
├── screenshot-*.png  Images used in this README
├── LICENSE
├── app.js          Earlier separate script (not used by index.html)
├── style.css       Earlier separate styles (not used by index.html)
├── pages.yml       Optional GitHub Actions deploy file
└── gitignore
```

## Run locally
Open `index.html` in any browser. No install or build step is needed. Login needs an internet connection and may be blocked when the file is opened directly, so test login on the live site.

## Deploy on GitHub Pages
1. Push the files to your repository (branch `main`).
2. Go to **Settings → Pages**.
3. Choose **Deploy from a branch → main → / (root)** and save.
4. Your site goes live at https://aryashsingh53-ag.github.io/SIH26103-Web-based-Integrated-Project-Monitoring-Platform/

## Set up login (Firebase)
1. Create a project at https://console.firebase.google.com
2. **Authentication → Sign-in method**: enable **Email/Password**
3. **Authentication → Settings → Authorized domains**: add `aryashsingh53-ag.github.io`
4. **Project settings → Your apps → Web app**: copy the config
5. Paste it into `firebaseConfig` near the bottom of `index.html`

### Set up cloud save (Firestore)
1. Firebase console: **Build → Firestore Database → Create database**
2. Choose a location near you (for India, `asia-south1` Mumbai) and start in **production mode**
3. Open the **Rules** tab, paste the rules below and click **Publish**

```
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    match /users/{uid} {
      allow read, write: if request.auth != null && request.auth.uid == uid;
    }
  }
}
```

These rules let each logged-in user read and write only their own projects.

The password and captcha checks run in the browser. To enforce a password policy on the server too, open **Authentication → Settings → Password policy** in the Firebase console. For stronger bot protection, add Firebase App Check with reCAPTCHA.

The Firebase web config is safe to publish. Access is controlled by Firebase rules and authorized domains.

## Data
Each user's projects are saved as one private document in Cloud Firestore (`users/<user id>`), so they follow the account to any device. A copy is also kept in the browser. If the cloud is not reachable, the site keeps working and saves on the device only. A new account starts with sample projects, which you can edit or delete. To change them, edit the `seed()` function inside `index.html`.

## Roadmap
- [x] Email login and registration
- [x] Automatic alerts and portfolio health score
- [x] Print report and CSV export
- [x] Cloud save for each user (Firestore) and login required for the dashboard
- [ ] Shared projects across a team
- [ ] Roles: admin, project manager, viewer
- [ ] Document uploads
- [ ] Delay alerts by email or SMS
- [ ] Map view of project locations

## Author
**Aryash Singh** · [GitHub](https://github.com/aryashsingh53-AG) · [LinkedIn](https://www.linkedin.com/in/aryash-singh-0a4806410) · [Email](mailto:aryashsingh53@gmail.com)

## License
MIT © 2026 Aryash Singh
