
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

  "I hope you always know how deeply appreciated you are. I love the way you [add something you love about her], the way you [add another quality], and all the little things that make you unmistakably you.",

  "Thank you for being part of my world. You make ordinary moments feel meaningful, and I hope this new year of your life brings you happiness that stays, dreams that come true, and countless reasons to smile.",

  "My wish for you is simple: keep becoming everything you want to be, never doubt how wonderful you are, and always remember that you deserve the very best.",

  "Happy birthday, my love. I am cheering for you, today and every day."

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
    image: "assets/photos/photo1.jpg",
    title: "That Beautiful Day",
    date: "",
    message: "I didn't know this moment would become one of my favourite memories.",
    ratio: "4 / 5"
  },

  {
    id: 2,
    image: "assets/photos/photo2.jpg",
    title: "Your Smile",
    date: "",
    message: "I could look at this smile a thousand times and never get tired of it.",
    ratio: "4 / 5"
  },

  {
    id: 3,
    image: "assets/photos/photo3.jpg",
    title: "My Favourite Person",
    date: "",
    message: "Somehow, every picture with you becomes my favourite picture.",
    ratio: "4 / 5"
  },

  {
    id: 4,
    image: "assets/photos/photo4.jpg",
    title: "A Little Moment",
    date: "",
    message: "A small moment, a lovely memory, and a feeling I want to keep.",
    ratio: "4 / 5"
  },

  {
    id: 5,
    image: "assets/photos/photo5.jpg",
    title: "One for the Album",
    date: "",
    message: "If I could save a feeling inside a photograph, it would be this one.",
    ratio: "4 / 5"
  },

  {
    id: 6,
    image: "assets/photos/photo6.jpg",
    title: "Just Us",
    date: "",
    message: "Nothing extraordinary had to happen. Being here was enough.",
    ratio: "4 / 5"
  },

  {
    id: 7,
    image: "assets/photos/photo7.jpg",
    title: "A Day to Keep",
    date: "",
    message: "I hope we get to look back at this and smile for years.",
    ratio: "4 / 5"
  },

  {
    id: 8,
    image: "assets/photos/photo8.jpg",
    title: "More Memories Ahead",
    date: "",
    message: "One page from our story, with so many beautiful pages still unwritten.",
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
