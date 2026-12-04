<<<<<<< HEAD
# portfolio-
=======
# Arunkumar G — GTA Vice City Interactive Portfolio

A modular, component-based interactive web portfolio inspired by GTA Vice City.

## Folder Structure

```text
arunkumar-portfolio/
├── index.html                  # Main HTML shell & HUD layout
├── styles/
│   └── main.css                # Theme colors, menu highlights, modals & animations
├── assets/
│   └── images/                 # Background photos (hero, skills, projects, skyline, contact)
└── src/
    ├── main.js                 # App state, screen router & ↑↓←→ keyboard controls
    ├── data/
    │   └── portfolioData.js    # EDIT HERE: bio, skills, project repo URLs, academy & certificates
    ├── utils/
    │   ├── audio.js            # GTA Vice City synthesized sound effects
    │   └── clipboard.js        # Copy-to-clipboard & toast helper
    └── components/
        ├── Hud.js              # Background switcher, minimap & objective bar
        ├── HomeMenu.js         # Main title & vertical menu
        ├── AboutScreen.js      # About Me summary & stat cards
        ├── SkillsScreen.js     # Filterable skill bars
        ├── ProjectsScreen.js   # Project cards, mission briefing & direct repo links
        ├── AcademyScreen.js    # Degree & Diploma timeline
        ├── CertificatesScreen.js # Course & Internship cards
        ├── ContactScreen.js    # Email, Location, GitHub & Send Message trigger
        ├── LoadoutWheel.js     # Tech Stack radial wheel (TAB / Start Game)
        ├── ExitModal.js        # Yes/No Exit confirmation + goodbye screen
        └── MessageModal.js     # Direct email transmission form
```

## How to Run Locally

Because this project uses standard ES Modules (`type="module"`), run a local server instead of double-clicking `index.html`:

- **VS Code**: Install the *Live Server* extension, right-click `index.html`, and click **Open with Live Server**.
- **Terminal**: Run `npx serve .` or `python3 -m http.server 5500`, then open `http://localhost:5500`.

## Quick Edits

- **Update your project GitHub links**: Open `src/data/portfolioData.js` and edit `repoUrl` inside `PROJECTS`.
- **Add new skills, projects, or certificates**: Edit the arrays in `src/data/portfolioData.js`.
- **Swap background images**: Replace any image inside `assets/images/` keeping the same filename.
>>>>>>> 71bf293 (Initial portfolio)
