// =========================================================================
//  SISTER'S BIRTHDAY SCRAPBOOK — PERSONALIZE EVERYTHING HERE (config.js)
//  Just edit the text, photos, and song below — no need to touch index.html!
// =========================================================================

window.SISTER_CONFIG = {
  // 1. Names, Date & Secret PIN
  sisterName: "Priya",                        // Her name or nickname
  brotherName: "Pritam",                     // Your name
  birthdayDate: "2026-12-11T00:00:00+05:30", // Format: YYYY-MM-DDTHH:MM:SS+05:30
  pin: "1112",                               // 4-digit unlock PIN
  pinHint: "Hint: Try 1112 (change this in config.js)",

  // 2. Hero Welcome Banner
  heroBadge: "BEST SISTER IN THE WORLD • BIRTHDAY EDITION",
  heroHeadline: "Happy Birthday,",
  heroMessage:
    "From childhood fights over the TV remote to always having each other's back—thank you for being my built-in best friend, advisor, and biggest supporter.",
  heroPhoto: "./images/1.jpg",

  // 3. Childhood-to-Now Sibling Scrapbook Timeline
  timelineTitle: "Growing Up Together",
  timelineSubtitle: "A few snapshots from our favorite chapters.",
  memories: [
    {
      era: "Chapter 01 • Throwback",
      title: "Partner In Crime Since Day One",
      caption: "From sharing snacks to blaming each other whenever something broke at home.",
      photo: "./images/2.jpg"
    },
    {
      era: "Chapter 02 • The Chaos",
      title: "Unfiltered Laughs & Inside Jokes",
      caption: "Nobody else can make me laugh until my stomach hurts with just one look across the room.",
      photo: "./images/3.jpg"
    },
    {
      era: "Chapter 03 • Always There",
      title: "My Safe Space & Best Advisor",
      caption: "Whether I need honest advice or someone to hype me up, you always show up without asking.",
      photo: "./images/6.jpg "
    },
    {
      era: "Today • Your Day",
      title: "Shining Brighter Every Year",
      caption: "Watching you chase your goals and grow into who you are today makes me endlessly proud.",
      photo: "./images/4.jpg"
    }
  ],

  // 4. "Why You're The Best Sister" Sticky Notes Board
  notesTitle: "Sticky Notes For You",
  notesSubtitle: "Tap any note to highlight it.",
  stickyNotes: [
    {
      tag: "01 • REAL ONE",
      title: "Brutally Honest",
      text: "You always tell me the truth when I need to hear it—even if you tease me right after."
    },
    {
      tag: "02 • HEART OF GOLD",
      title: "Quietly Caring",
      text: "You look out for everyone in the family and remember the smallest things that make people smile."
    },
    {
      tag: "03 • MAIN CHARACTER",
      title: "Unstoppable Energy",
      text: "When you set your mind on something, nothing stands in your way. Keep aiming high."
    },
    {
      tag: "04 • FOREVER TEAM",
      title: "Always In Your Corner",
      text: "No matter how busy life gets, one call and I am always right there for you."
    }
  ],

  // 5. Photo Wall
  galleryTitle: "Sibling Hall of Fame",
  gallerySubtitle: "Tap any photo to open fullscreen.",
  gallery: [
    { src: "./images/1.jpg", caption: "Throwback vibes" },
    { src: "./images/2.jpg", caption: "Always smiling" },
    { src: "./images/3.jpg", caption: "Favorite sibling duo" },
    { src: "./images/4.jpg", caption: "Core memory" },
    { src: "./images/5.jpg", caption: "Birthday queen" }
  ],

  // 6. Brother's Birthday Letter
  letterTitle: "A Note From Your Brother",
  letterParagraphs: [
    "Happy Birthday!",
    "I don't say this nearly enough because we spend half our time roasting each other, but I am genuinely grateful to have you as my sister.",
    "Thank you for always listening, guiding me, covering for me when needed, and celebrating every small win like it's huge.",
    "I hope this year brings you massive success, good health, peace of mind, and everything you have been working so hard for. Have the best day!"
  ],
  letterSignoff: "Your brother always,",

  // 7. Sibling Treat Vouchers (Tap to claim!)
  vouchersTitle: "Birthday Treat Vouchers",
  vouchersSubtitle: "Official brother-issued coupons. Tap to claim yours!",
  vouchers: [
    {
      badge: "TREAT • 01",
      title: "Your Favorite Food / Coffee Treat",
      desc: "One full cafe or restaurant treat completely sponsored by me—no budget excuses."
    },
    {
      badge: "TREAT • 02",
      title: "Zero-Chores / No-Favor Pass",
      desc: "Redeemable once when I ask you to bring water or do a random errand."
    },
    {
      badge: "TREAT • 03",
      title: "Movie / Shopping Companion Pass",
      desc: "I tag along with zero complaints and carry the bags."
    }
  ],

  // 8. Optional Birthday Song Player (Put .mp3 in audio/ and set path below)
  // Leave audioFile: "" to cleanly hide the player.
  music: {
    trackTitle: "Birthday Vibes",
    artistName: "For the best sister",
    audioFile: "", // Example: "./audio/song1.mp3"
    coverPhoto: "./images/5.jpg"
  },

  // 9. Cake Wish & Secret Bonus
  finaleHeadline: "Make A Big Wish!",
  finaleMessage:
    "Here is to another year of happiness, big dreams, and unforgettable memories together.",
  secretBonusTitle: "Bonus Brother Promise ✨",
  secretBonusText:
    "No matter where life takes both of us, you will always have a brother cheering loudest for you. Happy Birthday!"
};
