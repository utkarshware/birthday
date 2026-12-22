import type { BirthdaySiteContent } from "../types";

/**
 * 💗 MASTER CUSTOMIZATION FILE FOR SAM'S BIRTHDAY WEBSITE
 * -------------------------------------------------------------------------
 * Edit ALL text, images, songs, captions, letter paragraphs, coupons,
 * and hidden messages right here!
 *
 * WHERE TO PUT YOUR FILES:
 * 1. PHOTOS & ALBUM COVERS → put them in: `public/images/`
 *    Then reference them as `'./images/your-file-name.jpg'`
 *
 * 2. DOWNLOADED SONGS (.mp3 / .m4a / .wav / .ogg) → put them in: `public/music/`
 *    Then reference them as `'./music/song-01.mp3'` (etc.)
 *    (Until you add real .mp3 files, clicking Play plays a gentle built-in
 *     preview melody so everything still feels magical!)
 *
 * 3. WISH EMAIL NOTIFICATIONS (Netlify Forms):
 *    After deploying to Netlify, go to:
 *    Site configuration → Notifications → Emails and webhooks → Add email notification
 *    and choose the form named `birthday-wish`.
 */

export const SITE_CONTENT: BirthdaySiteContent = {
  siteBrand: "A little world for Sam ♡",
  recipientName: "Sam",
  senderName: "Utkarsh", // ← Replace with your name / nickname she calls you

  chapters: [
    {
      index: 0,
      numberLabel: "CHAPTER 01 OF 07",
      navTitle: "The secret entrance",
    },
    {
      index: 1,
      numberLabel: "CHAPTER 02 OF 07",
      navTitle: "Welcome, my Sweet heart!",
    },
    {
      index: 2,
      numberLabel: "CHAPTER 03 OF 07",
      navTitle: "Songs that remind me of you",
    },
    { index: 3, numberLabel: "CHAPTER 04 OF 07", navTitle: "A letter for you" },
    {
      index: 4,
      numberLabel: "CHAPTER 05 OF 07",
      navTitle: "Our little memories",
    },
    {
      index: 5,
      numberLabel: "CHAPTER 06 OF 07",
      navTitle: "A little something for you",
    },
    {
      index: 6,
      numberLabel: "CHAPTER 07 OF 07",
      navTitle: "Make a wish & cake!",
    },
  ],

  /* ── CHAPTER 01: THE SECRET ENTRANCE ─────────────────────────────────── */
  entrance: {
    eyebrow: "Secret Identity Check",
    questionLine1: "Wait a second... are you",
    questionHighlight: "Sam?",
    subtext:
      "Just making sure the birthday girl is the one holding the screen right now.",
    yesLabel: "YES, THAT’S ME 💗",
    noLabel: "No, wrong person",
    rejectionEmoji: "😭",
    rejectionHeadline: "EXCUSE ME???",
    rejectionLine1: "This website is exclusively reserved for Sam.",
    rejectionLine2: "Wrong person.",
    rejectionLine3: "Now go back and try again!",
    rejectionButton: "GO BACK TO YOUR BOYFRIEND'S WEBSITE",
  },

  /* ── CHAPTER 02: WELCOME, MY GIRL! ───────────────────────────────────── */
  welcome: {
    warningSticker: "WARNING: Excessive cuteness ahead",
    headline: "AWWWW!! MY GIRLFRIEND IS HEREEEE!!",
    subHeadline: "Happy Birthday, my Love! 💗",
    // ↓ Replace with one of her favorite photos in `public/images/sam-welcome.jpg`
    photoSrc: "./images/main.jpeg",
    photoAlt: "My favorite picture of my cutie patootie ",
    photoCaption: "literally my favorite person ever",
    photoDateTag: "birthday edition ♡",
    bodyLine1: "Soooo, I made this little corner of the internet just for you.",
    bodyLine2:
      "There are a few things I want to tell you, some memories I want you to revisit and a whole lot of love waiting for you.",
    ctaButton: "LET'S BEGIN OUR LITTLE ADVENTURE? →",
  },

  /* ── CHAPTER 03: SONGS THAT REMIND ME OF YOU ─────────────────────────── */
  songsSection: {
    eyebrow: "Mini Music Journal",
    title: "Songs That Remind Me of You",

    subtitle: "",
    songs: [
      {
        id: "song-1",
        trackLabel: "01. You + Me = Sorted",
        title: "Mere Liye Tum Kaafi Ho", // ← Replace with your chosen song title
        artist: "Ayushmann Khurrana", // ← Replace with the artist name
        coverSrc: "./images/FAVSTICKER.png", // ← Replace with './images/cover-01.jpg'
        audioSrc: "./music/MereLiyeTum.mp3", // ← Put your MP3 in public/music/song-01.mp3
        note: "Tum Kuch Adhoore Se, Hum Bhi Kuch Aadhe....... Adha-Adha Hum Jo Dono Mila De, Toh Ban Jayegi Apni Ek Jindgani........ Yeh Duniya Mile Na Mile Hum Ko.... Khushiyan Bhaga Dengi Har Gham Ko....... Tum Sath Ho Phir Kya Baki, Hai, Mere Liye Tum Kafi Ho...!",
        accent: "rose",
        fallbackPreset: 0,
      },
      {
        id: "song-2",
        trackLabel: "02. All I ever ask for.",
        title: "Tu Chahiye",
        artist: "Atif Aslam and Pritam",
        coverSrc: "./images/blushing.jpg", // ← Replace with './images/cover-02.jpg'
        audioSrc: "./music/TuChahiye.mp3", // ← Put your MP3 in public/music/song-02.mp3
        note: "Koi aur dooja kyun mujhe, naa tere siva chahiye?.....Har safar mein mujhe tu hi rehnuma chahiye....Jeene ko bas mujhe tu hi meherbaan chahiye...Ho, seene mein agar tu dard hai, naa koi davaa chahiye....Tu lahoo ki tarah ragon mein ravaan chahiye....Anjaam jo chaahe mera ho, aagaaz yun chahiye",
        accent: "lilac",
        fallbackPreset: 1,
      },
      {
        id: "song-3",
        trackLabel: "03. Where my heart finally rests",
        title: "Ananya",
        artist: "Arijit Singh",
        coverSrc: "./images/cozywithSamandCat.jpg", // ← Replace with './images/cover-03.jpg'
        audioSrc: "./music/Ananya.mp3", // ← Put your MP3 in public/music/song-03.mp3
        note: "Tum ho to har pal ko.........Motiyon ki tarah chun raha hoon...........Nazron se tum kehti ho jo.........Apni aankhon se main sun raha hoon.............Aisa hai yeh silsila.......!    Ananya ho.....Tum hi tum hi tum hi meri ananya..........Hmm... Tum hi tum hi tum hi meri ananya.....",
        accent: "blush",
        fallbackPreset: 2,
      },
      {
        id: "song-4",
        trackLabel: "04. My heart chose you before I even spoke",
        title: "Dil Na Jaaneya",
        artist: "Arijit Singh",
        coverSrc: "./images/headphoneMusicListening.jpg", // ← Replace with './images/cover-04.jpg'
        audioSrc: "./music/DilNaJaneeya.mp3", // ← Put your MP3 in public/music/song-04.mp3
        note: "Galaan teri meethiya main saari raat sunda jaau, Nazar na lag jaaye pyaar saare jag se chupau....Galaan teri meethiya main saari raat sunda jaau, Nazar na lag jaaye pyaar saare jag se chupau....Aa chal na bhulaye... naaraziya, Ke ek duje ke maane bina, Kab do dilo ki hui yaariya...Dil na jaaneya!",
        accent: "cream",
        fallbackPreset: 3,
      },
      {
        id: "song-5",
        trackLabel: "05. My Silent Prayer",
        title: "Khat",
        artist: "Navjot Ahuja",
        coverSrc: "./images/snapshot.jpg", // ← Replace with './images/cover-05.jpg'
        audioSrc: "./music/Khat.mp3", // ← Put your MP3 in public/music/song-05.mp3
        note: "Teri baatein nasamajh si......... phir bhi jaayaz lag rahi hain......Tu pareshaan kar rahi hai.......... phir bhi masoom lag rahi hai........ Tere liye mandir jaaun.......Tere naam ka diya jalaaun......Hansta rahe tu chaahe jo ho.........Teri hansi ko nazar na lagе.......",
        accent: "rose",
        fallbackPreset: 4,
      },
    ],
  },

  /* ── CHAPTER 04: A LETTER FOR YOU ────────────────────────────────────── */
  letter: {
    eyebrow: "The Emotional Centre",
    title: "A Letter For my Love",
    subtitleClosed:
      "Tap the heart seal to unfold your envelope and slide the letter out.",
    subtitleOpen: "Take your time Sam!. Every single word is just for you.",
    envelopeLabel: "For Sam, on her birthday",
    stampText: "OPEN WITH LOVE",
    dateLine: "22nd December, 2026",
    salutation: "My Love,",
    paragraphs: [
      {
        section: "1. Birthday opening",
        text: "Hi Sam! Happy Birthday, my love! ",
      },
      {
        section: "2. What makes Sam special",
        text: "Hope u have a bombastic, dhamakedar and crazy year iss baar!.........It's been 31 days now since I first saw u and I still can't believe my kismat that I met u that day........ My destiny really drove me to the right person possible in this world...........",
      },
      {
        section: "3. Favorite things about her",
        text: "I can't tell u how happy I was on 4th December and tbh I can't even express my happiness since then....... I've never been loved like this by anyone except my family and u gave me all that love, care and affection.......... I promise u I'll never make u feel sad (bus no pout wali photo please), never disappoint u and never make u cry. You are the best thing that ever happened to me.......",
      },
      {
        section: "4. Memories you cherish",
        text: "I know there are a lot of things that happened in ur past and with family.......but trust me, Sam u never have to look back and remember a single thing......... I'll give u all the love and care possible and I'll always take care of u forever.......Yaawr I had planned a surprise for u...........but mere laptop ne bt dedi! but abhi theek ho gya mera laptop hehehe ... lessgoooo.........but I promise Jan mein when we meet..... I'll give u the best gift possible (no expensive gifts and I won't do anything you don't like....pakka).......... ",
      },
      {
        section: "5. What you wish for her",
        text: "I'll pray ki u achieve everything u ever wished for.........I really appreciate ur hard work and I wish u the very best and I loveeeeee you the most.............",
      },
      {
        section: "6. Personal closing",
        text: "Happiest birthday,my love!........Be happy, stay safe and keep smiling always 🫶🏻❣️",
      },
    ],
    closing: "Forever & always yours,",
    signature: "Utkarsh ♡", // ← Replace with your name!
    postScript:
      "P.S. Don’t forget to look around for tiny hidden stickers… I may have left a few secrets for you.",
  },

  /* ── CHAPTER 05: OUR LITTLE MEMORIES ─────────────────────────────────── */
  memories: {
    eyebrow: "Scrapbook & Little Reasons",
    title: "Our Little Memories",
    subtitle:
      "Four Polaroids close to my heart, plus a stack of reasons why I’m completely gone for you.",
    // ↓ Replace the 4 image files in `public/images/` and customize the captions!
    photos: [
      {
        dateTag: "",
        id: "mem-1",
        src: "./images/main1.jpeg", // ← Replace with your real photo
        alt: "Favourite picture of my love",
        promptLabel: "My favourite picture of you.",
        caption:
          "Still makes my heart do a tiny backflip every time I scroll past it.",
        tilt: -2.4,
        tapeColor: "pink",
      },
      {
        dateTag: "",
        id: "mem-2",
        src: "./images/firsttime.jpeg", // ← Replace with your real photo
        alt: "A moment I will never forget",
        promptLabel: "A moment I'll never forget.",
        caption: "One of those days I quietly tucked away to keep forever.",
        tilt: 2.1,
        tapeColor: "lilac",
      },
      {
        dateTag: "",
        id: "mem-3",
        src: "./images/cutie.jpeg", // ← Replace with your real photo
        alt: "Sam’s cutest random picture",
        promptLabel: "Your cutest random picture.",
        caption: "Unfiltered, unprepared and somehow still so adorable.",
        tilt: -1.6,
        tapeColor: "cream",
      },
      {
        dateTag: "",
        id: "mem-4",
        src: "./images/last.jpeg", // ← Replace with your real photo
        alt: "A memory I wish I could relive",
        promptLabel: "Taken on special request.",
        caption:
          "Perks of asking nicely....getting to keep this smile all to myself.",
        tilt: 1.9,
        tapeColor: "rose",
      },
    ],
    reasonsEyebrow: "Interactive Flip Deck",
    reasonsTitle: "Reasons Why I Love You",
    reasonsSubtitle:
      "Tap the card to flip and reveal another little reason, make them all yours!",
    // ↓ Customize these so they're 100% specific to Sam (her laugh, habits, inside jokes!)
    reasons: [
      {
        id: "r1",
        number: "01",
        tag: "your laugh",
        headline: "The way you lose it midstory",
        detail:
          "When you laugh so hard before you even reach the punchline, I forget the joke completely because I’m just happy listening to you.",
      },
      {
        id: "r2",
        number: "02",
        tag: "expressions",
        headline: "Your instant reaction face",
        detail:
          "You literally cannot hide a single thought....your eyebrows and smile tell the entire story half a second before you speak.",
      },
      {
        id: "r3",
        number: "03",
        tag: "kindness",
        headline: "How gently you treat me",
        detail:
          "Everyone else was having a good time, yet you came straight to the kitchen to help me clean. It’s a kindness I’ll never forget.",
      },
      {
        id: "r4",
        number: "04",
        tag: "tiny habit",
        headline: "Your cute everyday habits",
        detail:
          "All the little quirks you do without even realizing it, they’re secretly my favorite part of being so close to you.",
      },
      {
        id: "r5",
        number: "05",
        tag: "inside joke",
        headline: "That strong personality zero filter humor",
        detail:
          "Nobody makes me laugh like you do. Strongest personality in the room yet your humor is completely broken and somehow it matches mine perfectly.",
      },
      {
        id: "r6",
        number: "06",
        tag: "calm",
        headline: "How you feel like home",
        detail:
          "No matter how chaotic my day gets, hearing your voice or getting a text from you instantly resets my whole mood.",
      },
      {
        id: "r7",
        number: "07",
        tag: "drama + cuteness",
        headline: "Even your annoyed face is cute",
        detail:
          "Like when I asked Abhaydeep to send me a sticker of you. You were trying so hard to be mad, and seeing you that annoyed only made you ten times cuter.",
      },
      {
        id: "r8",
        number: "08",
        tag: "everything",
        headline: "Simply being 100% you",
        detail:
          "Thoughtful, funny, stubborn in the best way and completely irreplaceable. I’d choose you in every single timeline.",
      },
    ],
  },

  /* ── CHAPTER 06: A LITTLE SOMETHING FOR YOU ──────────────────────────── */
  surprises: {
    eyebrow: "Tickets & Tiny Secrets",
    title: "A Little Something For You",
    subtitle:
      "A few vintage love coupons to redeem whenever your heart desires plus a little secret hunt.",
    couponsHeading: "Birthday Coupons",
    couponsSubtext:
      "Tap any ticket to peel & reveal its promise and tap again to stamp it redeemed!",
    coupons: [
      {
        id: "coupon-1",
        code: "SAM-01",
        title: "Unlimited hugs",
        subtitle: "Redeem anytime.",
        note: "No expiry date. Valid for long squeezes, forehead kisses & extra-tight cuddles.",
        emoji: "🤗",
        accent: "pink",
      },
      {
        id: "coupon-2",
        code: "SAM-02",
        title: "Your personal chef",
        subtitle: "On demand!",
        note: "No expiry date. Whenever you want, whatever you crave I'll cook it for you with zero complaints and all my love (and yes I'll even handle the cleanup).",
        emoji: "🍳",
        accent: "lilac",
      },
      {
        id: "coupon-3",
        code: "SAM-03",
        title: "Private evening concert",
        subtitle: "VIP seat for one.",
        note: "No expiry date. Every time you want, whatever song you wanna listen, just name it and I'll play it for you, live and unfiltered.",
        emoji: "🎸",
        accent: "cream",
      },
      {
        id: "coupon-4",
        code: "SAM-04",
        title: "Free bicep pass",
        subtitle: "Fresh out the gym.",
        note: "Official permission to squeeze, poke or admire the biceps anytime you want plus a builtin pillow and effortless hugs on request.",
        emoji: "💪",
        accent: "rose",
      },
      {
        id: "coupon-5",
        code: "SAM-05",
        title: "Back to where it started",
        subtitle: "Projector night for two.",
        note: "Our first date was a movie on the projector at my place so consider this an unlimited pass to recreate it whenever my baby wants.",
        emoji: "🎬",
        accent: "lilac",
      },
      {
        id: "coupon-6",
        code: "SAM-06",
        title: "One free veto card",
        subtitle: "Win any debate instantly.",
        note: "Use responsibly… okay actually use it whenever you want, I already let you win anyway.",
        emoji: "🎟️",
        accent: "pink",
      },
    ],
    secretsHeading: "Secret Sticker Hunt",
    secretsHint:
      "Psst… 5 tiny heart & star stickers are hiding somewhere inside this little world. Tap them whenever you spot one! (No hints here — go explore!)",
    // Placed discreetly across Chapters 02, 03, 04, 05, and 06 (locations NOT listed in nav!)
    secrets: [
      {
        id: "secret-1",
        sticker: "star",
        title: "Secret Note #1",
        message: "Psst... you're my favourite notification.",
        vibe: "sweet",
      },
      {
        id: "secret-2",
        sticker: "heart",
        title: "Secret Note #2",
        message: "You look cute even when you're annoying.",
        vibe: "funny",
      },
      {
        id: "secret-3",
        sticker: "sparkle",
        title: "Secret Note #3",
        message: "I still get butterflies because of you.",
        vibe: "romantic",
      },
      {
        id: "secret-4",
        sticker: "heart",
        title: "Secret Note #4",
        message: "Okay, now stop smiling at the screen. Or don't.",
        vibe: "funny",
      },
      {
        id: "secret-5",
        sticker: "star",
        title: "Secret Note #5",
        message:
          "Bonus truth: you already won my whole heart, forever and always.",
        vibe: "romantic",
      },
    ],
  },

  /* ── CHAPTER 07: MAKE A WISH & THE BIRTHDAY CAKE ─────────────────────── */
  finale: {
    eyebrow: "The Grand Finale",
    wishHeadline: "Okay birthday girl, it's time to make a wish! ✨",
    wishSubtext:
      "Close your eyes, think of something beautiful, and write your wish.",
    wishPlaceholder: "Write your secret birthday wish here…",
    wishSubmitLabel: "Seal & Send My Wish 💌",
    wishConfirmation:
      "Your wish has been delivered to the universe... and maybe to someone who loves you very much. 💗",
    wishConfirmationSub: "Now let’s light up your cake and celebrate properly!",
    proceedToCakeLabel: "Bring Out My Cake →",
    cakeHeadline: "HAPPY BIRTHDAY, MY SAM!!",
    cakeSubtext: "One last thing before we finish...",
    blowButtonLabel: "BLOW THE CANDLES 🕯️",
    finalTitle: "Here’s to you, my Sam 💗",
    finalMessage:
      "Thank you for walking through this little corner of the internet I made for you. I hope you smiled, blushed a little, found a secret or two, and felt how deeply loved you are — today and every single day after.",
    finalSignature: "Happy Birthday, forever yours ♡",
    restartLabel: "Restart Our Little Adventure",
  },
};
