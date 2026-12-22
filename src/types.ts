export interface ChapterMeta {
  index: number;
  numberLabel: string;
  navTitle: string;
}

export interface SongItem {
  id: string;
  trackLabel: string;
  title: string;
  artist: string;
  /** Path to album artwork in public/images/ (e.g. './images/cover-01.jpg') */
  coverSrc: string;
  /** Path to local MP3/M4A/WAV file in public/music/ (e.g. './music/song-01.mp3') or direct audio URL */
  audioSrc: string;
  /** Personal note explaining why this song reminds you of her */
  note: string;
  /** Optional accent tint for the card / vinyl label */
  accent: 'blush' | 'rose' | 'lilac' | 'cream';
  /** Fallback music-box chord progression used only if the MP3 file hasn't been added yet */
  fallbackPreset: number;
}

export interface ScrapbookPhoto {
  id: string;
  src: string;
  alt: string;
  /** Label shown above or on the Polaroid */
  promptLabel: string;
  /** Small handwritten caption below the photo */
  caption: string;
  /** Optional date or tiny annotation */
  dateTag: string;
  /** Rotation angle in degrees for that candid scrapbook feel */
  tilt: number;
  /** Washi tape color */
  tapeColor: 'pink' | 'lilac' | 'rose' | 'cream';
}

export interface ReasonCard {
  id: string;
  number: string;
  tag: string;
  headline: string;
  detail: string;
}

export interface CouponItem {
  id: string;
  code: string;
  title: string;
  subtitle: string;
  note: string;
  emoji: string;
  accent: 'pink' | 'lilac' | 'rose' | 'cream';
}

export interface SecretMessage {
  id: string;
  sticker: 'heart' | 'star' | 'sparkle';
  title: string;
  message: string;
  /** Subtle mood tag shown inside the popup */
  vibe: 'sweet' | 'funny' | 'romantic';
}

export interface LetterParagraphBlock {
  /** Small subtle annotation for you when customizing (not shown prominently) */
  section: string;
  text: string;
}

export interface BirthdaySiteContent {
  siteBrand: string;
  recipientName: string;
  senderName: string;
  chapters: ChapterMeta[];
  entrance: {
    eyebrow: string;
    questionLine1: string;
    questionHighlight: string;
    subtext: string;
    yesLabel: string;
    noLabel: string;
    rejectionEmoji: string;
    rejectionHeadline: string;
    rejectionLine1: string;
    rejectionLine2: string;
    rejectionLine3: string;
    rejectionButton: string;
  };
  welcome: {
    warningSticker: string;
    headline: string;
    subHeadline: string;
    /** Main Polaroid photo on Chapter 02 — replace with her favorite picture! */
    photoSrc: string;
    photoAlt: string;
    photoCaption: string;
    photoDateTag: string;
    bodyLine1: string;
    bodyLine2: string;
    ctaButton: string;
  };
  songsSection: {
    eyebrow: string;
    title: string;
    subtitle: string;
    songs: SongItem[];
  };
  letter: {
    eyebrow: string;
    title: string;
    subtitleClosed: string;
    subtitleOpen: string;
    envelopeLabel: string;
    stampText: string;
    dateLine: string;
    salutation: string;
    paragraphs: LetterParagraphBlock[];
    closing: string;
    signature: string;
    postScript: string;
  };
  memories: {
    eyebrow: string;
    title: string;
    subtitle: string;
    photos: ScrapbookPhoto[];
    reasonsEyebrow: string;
    reasonsTitle: string;
    reasonsSubtitle: string;
    reasons: ReasonCard[];
  };
  surprises: {
    eyebrow: string;
    title: string;
    subtitle: string;
    couponsHeading: string;
    couponsSubtext: string;
    coupons: CouponItem[];
    secretsHeading: string;
    secretsHint: string;
    secrets: SecretMessage[];
  };
  finale: {
    eyebrow: string;
    wishHeadline: string;
    wishSubtext: string;
    wishPlaceholder: string;
    wishSubmitLabel: string;
    wishConfirmation: string;
    wishConfirmationSub: string;
    proceedToCakeLabel: string;
    cakeHeadline: string;
    cakeSubtext: string;
    blowButtonLabel: string;
    finalTitle: string;
    finalMessage: string;
    finalSignature: string;
    restartLabel: string;
  };
}
