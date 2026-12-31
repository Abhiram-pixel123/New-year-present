/* ------------------------------------------------------------------
   ONE MORE BEAUTIFUL YEAR: everything personal lives in this one file.

   Change the words between the quote marks, save, and refresh the page.
   {her} and {me} are filled in for you wherever they appear.
   Inside a message, write a quote mark as \" or use ' instead.
------------------------------------------------------------------- */
window.PERSONAL = {
  herName: "Hasini",
  myName: "Abhiram",

  // One or more real memories. Each becomes its own paragraph in the letter.
  // For example: ["First memory.", "Second memory."]  While it is empty, the letter skips it.
  memories: [],

  welcome: {
    title: "One More Beautiful Year",
    subtitle: "Before we step into another year, I have something special for you.",
    note: "Take your time. There's no rush.",
  },

  envelope: [
    "Hey you...",
    "I know a simple New Year wish might not be enough to express everything I want to say.",
    "So, I made this little corner of the internet just for you.",
    "Take a moment, explore it, and remember that you are appreciated more than words can explain.",
  ],

  // 7 to 10 works best. The stars arrange themselves, however many you write.
  stars: [
    "Your presence can make an ordinary day feel special.",
    "Never underestimate how much happiness you bring into the lives around you.",
    "You deserve all the beautiful things life has to offer.",
    "I hope this year gives you countless reasons to smile.",
    "Thank you for being exactly who you are.",
    "Even on difficult days, I hope you remember how valuable you are.",
    "May your dreams find their way into reality.",
  ],
  starsSecret: "Some stars shine in the sky. Some make life brighter just by existing.",

  gifts: [
    { title: "A Little Appreciation", message: "Thank you for all the little things that make you special. Sometimes the smallest things about a person leave the biggest impressions." },
    { title: "A Wish For You", message: "I hope this year brings you happiness, confidence, beautiful opportunities, and the courage to chase everything you dream about." },
    { title: "A Little Reminder", message: "On days when you feel unsure of yourself, remember that you are worthy of kindness, happiness, and everything good." },
    { title: "Something From Me", message: "Whatever changes around us, I hope you never stop finding reasons to smile and believing in yourself." },
  ],

  // One line per paragraph. "{memories}" marks where your memories go.
  letter: [
    "Dear {her},",
    "As another year comes to an end, I wanted to take a moment to tell you something.",
    "Sometimes, we get so caught up in our everyday lives that we forget to tell the people around us how much they mean to us.",
    "And I don't want another year to pass without reminding you how special you are.",
    "I'm grateful for the little conversations, the random smiles, the unexpected moments, and all the memories that make life a little more beautiful.",
    "{memories}",
    "I don't know exactly what this coming year has planned for us, but I genuinely hope it brings you happiness, growth, endless opportunities, and everything your heart has been wishing for.",
    "I hope you achieve the things you've been working towards. I hope you find peace on difficult days. I hope you continue becoming the person you dream of being.",
    "And most importantly, never forget that you deserve to be appreciated, respected, supported, and loved.",
    "Thank you for being a beautiful part of my world.",
    "Here's to another year of beautiful moments, unexpected happiness, and countless reasons to smile.",
    "Happy New Year! ❤️",
  ],
  signOff: "With lots of affection,",

  // Put pictures in the "photos" folder, then write e.g. src: "photos/beach.jpg".
  // Set showGallery to false to leave the photo section out completely.
  showGallery: true,
  photos: [
    { src: "photos/eyes.jpg", caption: "Caught you looking" },
    { src: "photos/hands.jpg", caption: "Your hand in mine" },
    { src: "photos/us.jpg", caption: "You and me" },
    { src: "photos/close.jpg", caption: "This close, always", big: true }, // big: true shows it large, on its own
  ],

  finale: {
    message: "Whatever this new year brings, I hope you never forget how special you are.",
    chapter: "Here's to another beautiful chapter. ❤️",
    greeting: "Happy New Year, {her}!",
    lastWish: "If I could make one wish for you this year, it would be that you never run out of reasons to be happy.",
  },

  // Put an mp3 in the "music" folder, then write e.g. "music/our-song.mp3".
  // While this is empty, the music button plays a soft built-in music box.
  musicFile: "",
};
