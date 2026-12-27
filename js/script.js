
/* ==========================================================
   NIDHI — A LITTLE UNIVERSE
   Complete website interaction controller

   Features:
   - Opening envelope
   - Ambient stars and petals
   - Mobile navigation
   - Birthday letter
   - 21 interactive flip cards
   - Photo gallery and lightbox
   - Interactive personal notes
   - Background music toggle
   - Accessibility and keyboard support

   No countdown or date-based locking logic.
   ========================================================== */

document.addEventListener("DOMContentLoaded", () => {

  "use strict";


  /* ========================================================
     1. HELPER FUNCTIONS
  ======================================================== */

  const $ = (selector, scope = document) =>
    scope.querySelector(selector);

  const $$ = (selector, scope = document) =>
    [...scope.querySelectorAll(selector)];


  function escapeHTML(value) {

    return String(value).replace(/[&<>"']/g, character => ({
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      '"': "&quot;",
      "'": "&#39;"
    }[character]));

  }


  function safePath(path) {

    return String(path).replace(/[<>"']/g, "");

  }


  function createPlaceholder(index) {

    const number = String(index).padStart(2, "0");

    const svg = `
      <svg xmlns="http://www.w3.org/2000/svg"
           viewBox="0 0 600 700">

        <defs>
          <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stop-color="#59415d"/>
            <stop offset="100%" stop-color="#35283e"/>
          </linearGradient>
        </defs>

        <rect width="600" height="700" fill="url(#bg)"/>

        <circle
          cx="300"
          cy="270"
          r="100"
          fill="#e5bfd0"
          opacity=".09"
        />

        <text
          x="300"
          y="310"
          text-anchor="middle"
          fill="#f3dce5"
          font-size="65"
          font-family="Georgia"
        >♡</text>

        <text
          x="300"
          y="390"
          text-anchor="middle"
          fill="#f3dce5"
          font-size="29"
          font-family="Georgia"
        >Your photo goes here</text>

        <text
          x="300"
          y="435"
          text-anchor="middle"
          fill="#d8b8c8"
          font-size="20"
          font-family="Georgia"
        >${number}</text>

      </svg>
    `;

    return (
      "data:image/svg+xml;charset=utf-8," +
      encodeURIComponent(svg)
    );

  }


  function setOverlayScrollLock() {

    const lightboxOpen =
      $("#lightbox").classList.contains("open");

    const noteOpen =
      $("#noteModal").classList.contains("open");

    document.body.classList.toggle(
      "no-scroll",
      lightboxOpen || noteOpen
    );

  }


  /* ========================================================
     2. ELEMENT REFERENCES
  ======================================================== */

  const introScreen = $("#introScreen");
  const mainWebsite = $("#mainWebsite");

  const envelope = $("#envelopeScene")
    .querySelector(".envelope");

  const openButton = $("#openSurprise");

  const menuToggle = $("#menuToggle");
  const mainNavigation = $("#mainNavigation");

  const birthdayLetter = $("#birthdayLetter");
  const birthdayMessageContainer = $("#birthdayMessage");
  const letterButton = $("#letterOpen");

  const reasonsGrid = $("#reasonsGrid");

  const memoryGrid = $("#memoryGrid");
  const memoryCount = $("#memoryCount");

  const lightbox = $("#lightbox");
  const lightboxImage = $("#lightboxImage");

  const lightboxDate = $("#lightboxDate");
  const lightboxTitle = $("#lightboxTitle");
  const lightboxMessage = $("#lightboxMessage");
  const lightboxPosition = $("#lightboxPosition");

  const notesGrid = $("#notesGrid");
  const noteModal = $("#noteModal");

  const noteModalTitle = $("#noteModalTitle");
  const noteModalText = $("#noteModalText");


  /* ========================================================
     3. CREATE AMBIENT STARS
  ======================================================== */

  const starsContainer = $("#stars");

  for (let i = 0; i < 65; i++) {

    const star = document.createElement("i");

    star.className = "star";

    star.style.left =
      `${Math.random() * 100}%`;

    star.style.top =
      `${Math.random() * 100}%`;

    star.style.animationDelay =
      `${Math.random() * 4}s`;

    star.style.animationDuration =
      `${2.5 + Math.random() * 3}s`;

    starsContainer.appendChild(star);

  }


  /* ========================================================
     4. CREATE FLOATING ROSE PETALS
  ======================================================== */

  const petalsContainer = $("#petals");

  for (let i = 0; i < 13; i++) {

    const petal = document.createElement("i");

    petal.className = "petal";

    petal.style.left =
      `${Math.random() * 100}%`;

    petal.style.animationDelay =
      `${Math.random() * -24}s`;

    petal.style.animationDuration =
      `${17 + Math.random() * 17}s`;

    petal.style.transform =
      `rotate(${Math.random() * 180}deg)`;

    petalsContainer.appendChild(petal);

  }


  /* ========================================================
     5. OPENING ENVELOPE EXPERIENCE
  ======================================================== */

  let experienceStarted = false;

  openButton.addEventListener("click", () => {

    if (experienceStarted) {
      return;
    }

    experienceStarted = true;

    openButton.disabled = true;

    openButton.querySelector(
      "span:first-child"
    ).textContent = "Opening your surprise...";


    // Start envelope-opening animation.
    envelope.classList.add("opening");


    // Reveal the main experience.
    window.setTimeout(() => {

      mainWebsite.classList.add("is-visible");

      mainWebsite.setAttribute(
        "aria-hidden",
        "false"
      );

      introScreen.classList.add("leaving");

    }, 1050);


    // Remove the intro screen from accessibility navigation.
    window.setTimeout(() => {

      introScreen.setAttribute(
        "aria-hidden",
        "true"
      );

      window.scrollTo({
        top: 0,
        behavior: "instant"
      });

    }, 2050);

  });


  /* ========================================================
     6. MOBILE NAVIGATION
  ======================================================== */

  menuToggle.addEventListener("click", () => {

    const isOpen =
      mainNavigation.classList.toggle("open");

    menuToggle.setAttribute(
      "aria-expanded",
      String(isOpen)
    );

    menuToggle.setAttribute(
      "aria-label",
      isOpen
        ? "Close navigation"
        : "Open navigation"
    );

  });


  $$("#mainNavigation a").forEach(link => {

    link.addEventListener("click", () => {

      mainNavigation.classList.remove("open");

      menuToggle.setAttribute(
        "aria-expanded",
        "false"
      );

      menuToggle.setAttribute(
        "aria-label",
        "Open navigation"
      );

    });

  });


  /* ========================================================
     7. BIRTHDAY LETTER
  ======================================================== */

  birthdayMessageContainer.innerHTML =
    birthdayMessage.map(paragraph => {

      const safeParagraph = escapeHTML(paragraph);

      const formattedParagraph =
        safeParagraph.replace(
          /\[(.*?)\]/g,
          "<strong>[$1]</strong>"
        );

      return `<p>${formattedParagraph}</p>`;

    }).join("");


  letterButton.addEventListener("click", () => {

    const isOpen =
      birthdayLetter.classList.toggle("is-open");

    letterButton.textContent = isOpen
      ? "♡ Letter opened"
      : "♡ Read my letter";

  });


  /* ========================================================
     8. GENERATE 21 INTERACTIVE FLIP CARDS

     IMPORTANT:
     These cards now use DIV elements for the
     front, back and rotating inner container.

     The button receives the .flipped class.
     CSS rotates .reason-inner when that happens.
  ======================================================== */

  reasonsGrid.innerHTML = "";

  reasons.forEach((reason, index) => {

    const card = document.createElement("button");

    card.className = "reason-card reveal";

    card.type = "button";

    card.setAttribute(
      "aria-label",
      `Reveal reason ${index + 1}`
    );

    card.setAttribute(
      "aria-pressed",
      "false"
    );


    card.innerHTML = `

      <div class="reason-inner">

        <div class="reason-face reason-front">

          <span class="number">
            ${String(index + 1).padStart(2, "0")}
          </span>

          <small>Tap to reveal</small>

        </div>


        <div class="reason-face reason-back">

          <p>${escapeHTML(reason)}</p>

          <span>♡</span>

        </div>

      </div>

    `;


    // Individual click handler for each card.
    card.addEventListener("click", () => {

      const flipped =
        card.classList.toggle("flipped");

      card.setAttribute(
        "aria-pressed",
        String(flipped)
      );

    });


    reasonsGrid.appendChild(card);

  });


  /* ========================================================
     9. GENERATE PHOTO MEMORY GALLERY
  ======================================================== */

  memoryGrid.innerHTML = "";

  memoryCount.textContent =
    `${memories.length} little memories`;


  memories.forEach((memory, index) => {

    const card = document.createElement("button");

    card.className = "memory-card reveal";

    card.type = "button";

    card.style.setProperty(
      "--ratio",
      memory.ratio || "4 / 5"
    );

    card.setAttribute(
      "aria-label",
      `Open memory: ${memory.title}`
    );


    const dateHTML = memory.date
      ? `
        <span class="memory-date">
          ${escapeHTML(memory.date)}
        </span>
      `
      : "";


    card.innerHTML = `

      <span class="memory-image-wrap">

        <img
          src="${safePath(memory.image)}"
          alt="${escapeHTML(memory.title)}"
          loading="lazy"
        >

      </span>


      <span class="memory-caption">

        ${dateHTML}

        <span>

          <h3>${escapeHTML(memory.title)}</h3>

          <p>${escapeHTML(memory.message)}</p>

        </span>

      </span>

    `;


    const image = $("img", card);


    // Display a designed placeholder if an image is missing.
    image.addEventListener("error", () => {

      image.onerror = null;

      image.src = createPlaceholder(index + 1);

    });


    // Open the corresponding individual memory.
    card.addEventListener("click", () => {

      openLightbox(index);

    });


    memoryGrid.appendChild(card);

  });


  /* ========================================================
     10. PHOTO LIGHTBOX
  ======================================================== */

  let activeMemoryIndex = 0;

  let previousLightboxFocus = null;


  function openLightbox(index) {

    if (!memories.length) {
      return;
    }

    activeMemoryIndex =
      (index + memories.length) % memories.length;

    const memory = memories[activeMemoryIndex];


    previousLightboxFocus = document.activeElement;


    lightboxImage.onerror = () => {

      lightboxImage.onerror = null;

      lightboxImage.src =
        createPlaceholder(activeMemoryIndex + 1);

    };


    lightboxImage.src =
      safePath(memory.image);

    lightboxImage.alt =
      memory.title;


    lightboxDate.textContent =
      memory.date || "A LITTLE MEMORY";

    lightboxTitle.textContent =
      memory.title;

    lightboxMessage.textContent =
      memory.message;

    lightboxPosition.textContent =
      `${activeMemoryIndex + 1} / ${memories.length}`;


    lightbox.classList.add("open");

    lightbox.setAttribute(
      "aria-hidden",
      "false"
    );


    setOverlayScrollLock();

    $("#lightboxPrev").focus();

  }


  function closeLightbox() {

    lightbox.classList.remove("open");

    lightbox.setAttribute(
      "aria-hidden",
      "true"
    );

    setOverlayScrollLock();


    if (
      previousLightboxFocus &&
      previousLightboxFocus.isConnected
    ) {

      previousLightboxFocus.focus();

    }

  }


  function moveLightbox(direction) {

    if (!memories.length) {
      return;
    }

    const nextIndex =
      activeMemoryIndex + direction;

    openLightbox(nextIndex);

  }


  $("#lightboxPrev").addEventListener(
    "click",
    () => moveLightbox(-1)
  );


  $("#lightboxNext").addEventListener(
    "click",
    () => moveLightbox(1)
  );


  $$("[data-close-lightbox]").forEach(element => {

    element.addEventListener(
      "click",
      closeLightbox
    );

  });


  /* ========================================================
     11. GENERATE INDIVIDUAL ROMANTIC NOTES
  ======================================================== */

  notesGrid.innerHTML = "";

  let previousNoteFocus = null;


  littleNotes.forEach((note, index) => {

    const button = document.createElement("button");

    button.className = "note-envelope reveal";

    button.type = "button";


    button.innerHTML = `

      <span class="envelope-icon">✉</span>

      <h3>${escapeHTML(note.title)}</h3>

      <p>
        Open this little note ·
        ${String(index + 1).padStart(2, "0")}
      </p>

    `;


    button.addEventListener("click", () => {

      previousNoteFocus = document.activeElement;

      noteModalTitle.textContent =
        note.title;

      noteModalText.textContent =
        note.message;


      noteModal.classList.add("open");

      noteModal.setAttribute(
        "aria-hidden",
        "false"
      );


      setOverlayScrollLock();

      $(".modal-close", noteModal).focus();

    });


    notesGrid.appendChild(button);

  });


  function closeNote() {

    noteModal.classList.remove("open");

    noteModal.setAttribute(
      "aria-hidden",
      "true"
    );

    setOverlayScrollLock();


    if (
      previousNoteFocus &&
      previousNoteFocus.isConnected
    ) {

      previousNoteFocus.focus();

    }

  }


  $$("[data-close-note]").forEach(element => {

    element.addEventListener(
      "click",
      closeNote
    );

  });


  /* ========================================================
     12. KEYBOARD ACCESSIBILITY
  ======================================================== */

  document.addEventListener("keydown", event => {

    // Escape closes active overlays.
    if (event.key === "Escape") {

      closeLightbox();

      closeNote();

    }


    // Arrow keys navigate photographs.
    if (lightbox.classList.contains("open")) {

      if (event.key === "ArrowRight") {

        moveLightbox(1);

      }

      if (event.key === "ArrowLeft") {

        moveLightbox(-1);

      }

    }

  });


  /* ========================================================
     13. SCROLL REVEAL ANIMATIONS

     Run AFTER the gallery, reasons and notes have been
     created, so dynamically generated items are included.
  ======================================================== */

  const revealItems = $$(".reveal");


  if ("IntersectionObserver" in window) {

    const observer = new IntersectionObserver(
      entries => {

        entries.forEach(entry => {

          if (entry.isIntersecting) {

            entry.target.classList.add("visible");

            observer.unobserve(entry.target);

          }

        });

      },
      {
        threshold: 0.12
      }
    );


    revealItems.forEach(item => {

      observer.observe(item);

    });

  } else {

    revealItems.forEach(item => {

      item.classList.add("visible");

    });

  }


  /* ========================================================
     14. SUBTLE DESKTOP MOON PARALLAX
  ======================================================== */

  const reducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
  ).matches;


  const finePointer = window.matchMedia(
    "(pointer: fine)"
  ).matches;


  if (!reducedMotion && finePointer) {

    let ticking = false;

    window.addEventListener(
      "scroll",
      () => {

        if (ticking) {
          return;
        }

        ticking = true;

        window.requestAnimationFrame(() => {

          const moon = $(".moon");

          if (moon) {

            moon.style.transform =
              `translateY(${window.scrollY * 0.08}px)`;

          }

          ticking = false;

        });

      },
      { passive: true }
    );

  }


  /* ========================================================
     15. OPTIONAL BACKGROUND MUSIC

     Music stays OFF until the visitor clicks the button.
     File location: assets/music/soft-piano.mp3
  ======================================================== */

  const music = $("#backgroundMusic");

  const musicButton = $("#musicToggle");


  musicButton.addEventListener(
    "click",
    async () => {

      if (music.paused) {

        try {

          await music.play();

          musicButton.classList.add("playing");

          musicButton.setAttribute(
            "aria-label",
            "Pause background music"
          );

          musicButton.title = "Pause music";

        } catch (error) {

          console.warn(
            "Music could not be played:",
            error
          );

          musicButton.title =
            "Check that the music file exists";

        }

      } else {

        music.pause();

        musicButton.classList.remove("playing");

        musicButton.setAttribute(
          "aria-label",
          "Play background music"
        );

        musicButton.title = "Play music";

      }

    }
  );


  music.addEventListener("error", () => {

    musicButton.classList.add(
      "music-unavailable"
    );

  });


  /* ========================================================
     16. INITIAL ACCESSIBILITY STATE
  ======================================================== */

  introScreen.setAttribute(
    "aria-hidden",
    "false"
  );

  mainWebsite.setAttribute(
    "aria-hidden",
    "true"
  );


  /* ========================================================
     17. DEVELOPMENT MESSAGE
  ======================================================== */

  console.log(
    "Nidhi's birthday website is ready. Made with love. ♡"
  );

});
