# A little world for Sam ♡

A pastel scrapbook 7-chapter birthday website built with React, TypeScript, and Vite.

## Where to put your files & customize everything

Everything you need to edit lives in just **3 places**:

### 1. Photos & Album Covers → `public/images/`
Put her real pictures and song cover art inside `public/images/`:
- `sam-welcome.jpg` (or replace `memory-01.jpg`) — Main Polaroid on Chapter 02
- `memory-01.jpg` to `memory-04.jpg` — The 4 scrapbook Polaroids on Chapter 05
- `cover-01.jpg` to `cover-05.jpg` — Album artwork for the 5 songs on Chapter 03

### 2. Downloaded Songs → `public/music/`
Drop your `.mp3` (or `.m4a` / `.wav` / `.ogg`) files here:
- `song-01.mp3`
- `song-02.mp3`
- `song-03.mp3`
- `song-04.mp3`
- `song-05.mp3`

*(Before real MP3s are added, clicking Play automatically plays a soft built-in music-box preview melody.)*

### 3. All Text, Names, Captions, Letter, Coupons & Secrets → `src/data/content.ts`
Edit `SITE_CONTENT` in `src/data/content.ts` to personalize:
- Your name (`senderName` & `letter.signature`)
- Image paths & captions
- Song titles, artists, MP3 paths & personal explanations
- All 6 paragraphs of the birthday letter
- The 8 reasons why you love her (make them specific to Sam!)
- The 6 birthday coupons
- The 5 hidden secret messages

## Receiving Sam's Birthday Wish via Email (Netlify Forms)

The wish form in Chapter 07 is pre-wired for **Netlify Forms** (see the hidden `birthday-wish` form inside `index.html`).

1. Deploy this project to Netlify (`npm run build`, publish directory `dist`).
2. In your Netlify dashboard, open your site → **Site configuration** → **Notifications** → **Emails and webhooks** → **Form submission notifications**.
3. Add your email address and select the form **`birthday-wish`**.
4. Whenever Sam submits her wish, Netlify emails it straight to your inbox!

## Local Development

```bash
npm install
npm run dev
```

Build for production:

```bash
npm run build
```
