<div align="center">

# Pragati
### Project Tracker for Projects, Tasks, Deadlines and Budget

**Know what is late, what is at risk and what to do today, all in one simple app.**

<a href="https://aryashsingh53-ag.github.io/SIH26103-Web-based-Integrated-Project-Monitoring-Platform/"><img src="https://img.shields.io/badge/%F0%9F%9A%80%20Live%20Demo-Open%20Website-4f46e5?style=for-the-badge" alt="Live Demo"></a>
<a href="https://github.com/aryashsingh53-AG/SIH26103-Web-based-Integrated-Project-Monitoring-Platform"><img src="https://img.shields.io/badge/GitHub-Source%20Code-16213a?style=for-the-badge&logo=github" alt="Source Code"></a>
<a href="https://github.com/aryashsingh53-AG/SIH26103-Web-based-Integrated-Project-Monitoring-Platform/issues"><img src="https://img.shields.io/badge/Report-An%20Issue-dc3545?style=for-the-badge" alt="Issues"></a>

![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=flat-square&logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=flat-square&logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=flat-square&logo=javascript&logoColor=black)
![Firebase](https://img.shields.io/badge/Auth%20%26%20Cloud-Firebase-FFCA28?style=flat-square&logo=firebase&logoColor=black)
![GitHub Pages](https://img.shields.io/badge/Hosted%20on-GitHub%20Pages-222?style=flat-square&logo=github)
![License](https://img.shields.io/badge/License-MIT-2ea44f?style=flat-square)
![Smart India Hackathon](https://img.shields.io/badge/Smart%20India%20Hackathon-SIH26103-4f46e5?style=flat-square)

</div>

---

## Contents
[The problem](#the-problem) · [Our solution](#our-solution) · [Screenshots](#screenshots) · [Features](#features) · [How status is decided](#how-status-is-decided) · [Tech stack](#tech-stack) · [Project structure](#project-structure) · [Run locally](#run-locally) · [Deploy](#deploy-on-github-pages) · [Set up login](#set-up-login-firebase) · [Data and privacy](#data-and-privacy) · [Roadmap](#roadmap) · [Author](#author)

## The problem
Government and public projects are usually tracked in separate spreadsheets, reports and emails. Managers find out about delays and budget overruns late, when they are already expensive to fix. Teams also do not know what to work on first each day.

## Our solution
**Pragati** (Hindi for *progress*) is a web app that turns project work into a clear daily view. Every project is made of tasks. As tasks are completed, progress is calculated automatically and compared with where the project *should* be today. The app then shows what is late, what is at risk and why.

## Quick links

| Button | Link |
|---|---|
| 🚀 **Live website** | https://aryashsingh53-ag.github.io/SIH26103-Web-based-Integrated-Project-Monitoring-Platform/ |
| 💻 **Repository** | https://github.com/aryashsingh53-AG/SIH26103-Web-based-Integrated-Project-Monitoring-Platform |
| 👤 **Author** | [Aryash Singh](https://github.com/aryashsingh53-AG) · [LinkedIn](https://www.linkedin.com/in/aryash-singh-0a4806410) · [Email](mailto:aryashsingh53@gmail.com) |

## Screenshots
<!-- Replace these image files with new screenshots of the Pragati app. -->
<table>
  <tr>
    <td align="center"><img src="screenshot-register.png" width="250" alt="Register page"><br><sub><b>Register and login</b></sub></td>
    <td align="center"><img src="screenshot-today.png" width="250" alt="Today screen"><br><sub><b>Today: what needs attention</b></sub></td>
  </tr>
  <tr>
    <td align="center"><img src="screenshot-board.png" width="250" alt="Task board"><br><sub><b>Task board</b></sub></td>
    <td align="center"><img src="screenshot-projects.png" width="250" alt="Project cards"><br><sub><b>Project cards with status</b></sub></td>
  </tr>
  <tr>
    <td align="center"><img src="screenshot-budget.png" width="250" alt="Budget screen"><br><sub><b>Budget tracker</b></sub></td>
    <td></td>
  </tr>
</table>

## Features

**Today**
- Greeting by name, with summary cards: projects, open tasks, overdue tasks, tasks due in 7 days and budget used
- **Needs attention**: overdue tasks and at-risk projects, each with a plain-language reason (for example *"2 overdue tasks, 12 points behind plan"*)
- **Next 7 days**: upcoming tasks, tick them off right there

**Board**
- Three columns: To do, In progress, Done
- Add a task in one line (title, project, due date) and move it with the arrow buttons
- Filter the board by project or by person
- Give each task an owner, and edit any task (name, project, owner, due date, status) with the pencil button
- A warning appears if a task is due after its project ends

**Projects**
- A card per project with a status label, a progress bar and a marker for where progress should be today
- Click a card to edit name, department, dates, budget and spending, and to add, tick or delete its tasks
- Progress is calculated from finished tasks, so there is no slider to keep in sync

**Budget**
- Total spent against total budget, with the amount left or over
- A bar per project that turns red when spending goes over budget; type the amount spent to update it

**Account and data**
- **Register and Login** with email and password (Firebase Authentication), with full name, live password checklist, confirm password, show password and **Forgot password** email
- **Continue without an account** to use the app on one device. Projects made this way can be moved into a new account at first login
- Projects saved in the earlier dashboard version are imported automatically at first login
- **Cloud save**: for logged-in users, projects are saved to their own account and open on any phone or computer
- **Undo** after deleting a task or project
- Export projects to CSV, back up and restore all data as a JSON file, or start fresh
- Light and dark mode, phone-friendly layout with a bottom navigation bar, keyboard accessible

## How status is decided
| Status | When |
|---|---|
| ✅ Completed | The project has tasks and all of them are done |
| 🔴 Delayed | Past the end date, or more than 20 points behind plan |
| 🟠 At risk | Any overdue task, more than 8 points behind plan, or spending is over budget |
| 🟢 On track | Everything else |

*Progress* is finished tasks divided by all tasks. *Planned progress* is how far along the project should be today, based on its start and end dates. *Points behind* is planned progress minus actual progress.

## Tech stack
| Part | Technology |
|---|---|
| Frontend | HTML5, CSS3, vanilla JavaScript (no framework, no build step) |
| Login | Firebase Authentication (Email/Password) |
| Cloud data | Cloud Firestore (one private document per user) |
| Local data | Browser `localStorage` |
| Hosting | GitHub Pages |

## Project structure
`index.html` is a single-file app (HTML, CSS and JavaScript together), so the live site needs only this file.

```
├── index.html            The whole website
├── README.md
├── screenshot-*.png      Images used in this README
├── LICENSE
├── index-old-dashboard.html   Optional: the earlier dashboard version
└── pages.yml             Optional GitHub Actions deploy file
```

## Run locally
Open `index.html` in any browser. No install or build step is needed. Choose **Continue without an account** to try it straight away. Login needs an internet connection and may be blocked when the file is opened directly from disk, so test login on the live site or through a local server such as `python -m http.server`.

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
5. Paste it into the `cfg` object in the `<script type="module">` block at the bottom of `index.html`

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

The password checks run in the browser. To enforce a password policy on the server too, open **Authentication → Settings → Password policy** in the Firebase console. For bot protection, add Firebase App Check with reCAPTCHA.

The Firebase web config is safe to publish. Access is controlled by Firebase rules and authorized domains.

## Data and privacy
- **Logged-in users:** projects and tasks are saved as one private document in Cloud Firestore (`users/<user id>`, field `pragati`). A copy is also kept in the browser. If the cloud cannot be reached, the app keeps working and saves on the device only, and the footer tells you.
- **Without an account:** everything stays in this browser on this device. Use **Backup** to keep a copy and **Restore** to load it on another device.
- A first-time guest sees sample projects. Use **Start fresh** to clear them. To change the samples, edit the `sample()` function in `index.html`.

## Roadmap
- [x] Email login, registration and password reset
- [x] Tasks, board, budget and automatic status with reasons
- [x] Cloud save for each user (Firestore)
- [x] CSV export, backup and restore, undo delete
- [ ] Shared projects across a team
- [ ] Roles: admin, project manager, viewer
- [x] Task owners and task editing
- [ ] Comments on tasks
- [ ] Document uploads
- [ ] Delay alerts by email or SMS
- [ ] Map view of project locations

## Author
**Aryash Singh** · [GitHub](https://github.com/aryashsingh53-AG) · [LinkedIn](https://www.linkedin.com/in/aryash-singh-0a4806410) · [Email](mailto:aryashsingh53@gmail.com)

## License
MIT © 2026 Aryash Singh
