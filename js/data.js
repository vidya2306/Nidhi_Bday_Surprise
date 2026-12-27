
/* ==========================================================
   NIDHI — CENTRAL PERSONAL CONTENT DATABASE

   Edit this file to customize the website.

   No need to change index.html when adding memories,
   reasons or notes.
   ========================================================== */


/* ==========================================================
   BIRTHDAY LETTER
   Each string becomes a separate paragraph.
   ========================================================== */

const birthdayMessage = [

  "Today is a celebration of you — your existence, your heart, and all the little things that make you who you are.",

  "I hope you always know how deeply appreciated you are. I love You Babe, and all the little things that make you unmistakably you.",

  "Thank you for being part of my world. You make ordinary moments feel meaningful, and I hope this new year of your life brings you happiness that stays, dreams that come true, and countless reasons to smile.",

  "My wish for you is simple: keep becoming everything you want to be, never doubt how wonderful you are, and always remember that you deserve the very best.",

  "Happy birthday, my Babieeee..... I am cheering for you, today and every day."

];


/* ==========================================================
   21 LITTLE REASONS WHY I LOVE YOU

   Each item creates one interactive flip card.
   You can replace all 21 messages.
   ========================================================== */

const reasons = [

  "The way your smile changes the mood of an entire day.",

  "How wonderfully you are simply yourself.",

  "The little details you notice that others might miss.",

  "Your strength, even on days you don't see it.",

  "The way you make ordinary moments feel special.",

  "Your laugh — especially when it is completely unplanned.",

  "How much heart you put into the things you care about.",

  "The person you are becoming, little by little.",

  "Your kindness in ways both big and small.",

  "The comfort of knowing I can talk to you.",

  "Your expressions that say more than words.",

  "How you make me want to grow.",

  "The way you have your own beautiful perspective.",

  "Your determination when something matters to you.",

  "The little things that make you uniquely you.",

  "How lovely it is to make memories together.",

  "Your honesty and the way you speak from the heart.",

  "The happiness in your simplest moments.",

  "How you bring warmth into my world.",

  "The dreams you carry and the effort you give them.",

  "Because there will always be more reasons."

];


/* ==========================================================
   OUR MEMORIES — PHOTO GALLERY

   HOW TO ADD A PHOTOGRAPH:

   1. Put your photograph inside assets/photos/
   2. Enter its filename in the image property.
   3. Write a unique title.
   4. Add an optional date.
   5. Write its own personal message.

   Supported examples:
   photo1.jpg
   photo2.png
   our-first-picture.webp

   Each object represents ONE photograph.
   ========================================================== */

const memories = [

  {
    id: 1,
    image: "photos/photo1.jpg.jpg",
    title: "Your Smile",
    date: "",
    message: "I could look at this smile a thousand times and never get tired of it.",
    ratio: "4 / 5"
  },

  {
    id: 2,
    image: "photos/photo2.jpg.jpg",
    title: "US",
    date: "",
    message: "Snap k pic tha socha ye bhi add krdeta hu thoda asthetic lgegega",
    ratio: "4 / 5"
  },

  {
    id: 3,
    image: "photos/photo3.jpg.jpg",
    title: "My Favourite Person",
    date: "",
    message: "So many things in the frame to look at but i cant take my eyes off you",
    ratio: "4 / 5"
  },

  {
    id: 4,
    image: "photos/photo4.jpg.jpg",
    title: "Hot lady",
    date: "",
    message: "My sexy lady, watching u in black is still on my wishlist",
    ratio: "4 / 5"
  },

  {
    id: 5,
    image: "photos/photo5.jpg.jpg",
    title: "One for the Album",
    date: "",
    message: "Probably our picture but yet the memorable one Babe ",
    ratio: "4 / 5"
  },

  {
    id: 6,
    image: "photos/photo6.jpg.jpg",
    title: "Just U",
    date: "",
    message: "This picture of yours maked me stare the screen for hours sometimes.",
    ratio: "4 / 5"
  },

  {
    id: 7,
    image: "photos/photo7.jpg.jpg",
    title: "A Date to remember",
    date: "",
    message: "Our first date ended with walk by the lake and sunset .. Really Romantic",
    ratio: "4 / 5"
  },

  {
    id: 8,
    image: "photos/photo8.jpg.jpg",
    title: "Nights with u ",
    date: "",
    message: "So many no of time we fall asleep while on the call and i love to adore u while u sleep",
    ratio: "4 / 5"
  }

];


/* ==========================================================
   LITTLE THINGS I WANT YOU TO KNOW

   Each note opens independently when clicked.
   Add, remove or edit notes as required.
   ========================================================== */

const littleNotes = [

  {
    title: "On a Difficult Day",
    message: "You do not have to have everything figured out today. Take a breath, be gentle with yourself, and remember how capable you are."
  },

  {
    title: "A Little Reminder",
    message: "You make my world softer. I hope you never forget how much light you bring simply by being yourself."
  },

  {
    title: "When You Need Courage",
    message: "I am proud of the person you are and the person you are working so hard to become. Keep going at your own pace."
  },

  {
    title: "For Your Smile",
    message: "Your smile is my favourite view. I hope life gives you a thousand reasons to wear it."
  },

  {
    title: "Something to Remember",
    message: "You deserve happiness that feels peaceful, love that feels safe, and dreams that become real."
  },

  {
    title: "Just Because",
    message: "I hope you never forget how special you are. Not because of what you do, but because of who you are."
  }

];
