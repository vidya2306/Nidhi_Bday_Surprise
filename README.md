
# Nidhi — A Little Universe ♡

A personalized romantic birthday website, created using HTML, CSS and Vanilla JavaScript.

## Project Overview

This website is designed as a digital birthday gift, combining:

- A romantic animated opening envelope
- Moonlight-inspired visual design
- Birthday letter
- 21 interactive reasons
- Personalized photograph gallery
- Individual photo captions and messages
- Interactive romantic notes
- Emotional final birthday message

## Technology

- HTML5
- CSS3
- Vanilla JavaScript
- GitHub Pages

No React, Node.js, npm or build tools are required.

## Project Structure

```text
nidhi-birthday/
│
├── index.html
├── README.md
│
├── css/
│   └── style.css
│
├── js/
│   ├── data.js
│   └── script.js
│
└── assets/
    ├── photos/
    ├── icons/
    ├── fonts/
    └── music/
```

## Adding Your Photographs

1. Open `assets/photos/`.
2. Upload your photographs.
3. Open `js/data.js`.
4. Find the `memories` array.
5. Update the image filename, title, date and message.

Example:

```javascript
{
  id: 1,
  image: "assets/photos/our-first-picture.jpg",
  title: "Our First Memory",
  date: "14 February 2026",
  message: "Write your personal message here.",
  ratio: "4 / 5"
}
```

Each photograph has its own message.

You can add, remove or rearrange memory objects without editing the HTML.

## Editing Birthday Messages

Open `js/data.js`.

You can customize:

- `birthdayMessage`
- `reasons`
- `memories`
- `littleNotes`

All personal content is maintained in this single file.

## Optional Background Music

Place your chosen music file here:

```text
assets/music/soft-piano.mp3
```

The music toggle is disabled when the audio file is unavailable.

Music does not autoplay.

Only use music you have permission to use.

## Run Locally

### Option 1: Open HTML Directly

1. Download the repository.
2. Open the project folder.
3. Double-click `index.html`.

### Option 2: Visual Studio Code

1. Open the project folder in VS Code.
2. Install the Live Server extension.
3. Right-click `index.html`.
4. Select Open with Live Server.

## Publish Through GitHub Pages

1. Open your GitHub repository.
2. Select Settings.
3. Open Pages.
4. Select Deploy from a branch.
5. Choose `main`.
6. Choose `/ (root)`.
7. Save.

Your website will be published at the GitHub Pages URL shown in that section.

## Important Project Behaviour

The birthday website opens directly through an animated envelope.

The user manually opens the envelope to reveal the main website.

There is no countdown, no date-based locking, no automatic unlocking and no birthday time verification.

All sections remain accessible whenever the website is visited.

## Accessibility and Performance

- Responsive mobile-first layouts.
- Reduced-motion preference support.
- Lazy-loaded memory photographs.
- Keyboard-accessible photo lightbox.
- Lightweight CSS and JavaScript animations.
- No framework or build dependencies.

---

Made with love, just for Nidhi. ♡
