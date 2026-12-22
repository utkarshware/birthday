import React, { useEffect, useState } from 'react';
import { Chapter01Entrance } from './components/Chapter01Entrance';
import { Chapter02Welcome } from './components/Chapter02Welcome';
import { Chapter03Songs } from './components/Chapter03Songs';
import { Chapter04Letter } from './components/Chapter04Letter';
import { Chapter05Memories } from './components/Chapter05Memories';
import { Chapter06Surprises } from './components/Chapter06Surprises';
import { Chapter07CakeWish } from './components/Chapter07CakeWish';
import { ChapterNav } from './components/ChapterNav';
import { CursorSparkles } from './components/CursorSparkles';
import { FloatingDecor } from './components/FloatingDecor';
import { MiniPlayer } from './components/MiniPlayer';
import { SecretModal } from './components/SecretModal';
import { SITE_CONTENT } from './data/content';
import type { SecretMessage, SongItem } from './types';
import { audioEngine, type AudioSnapshot } from './utils/audioEngine';
import { loadPersistedState, savePersistedState } from './utils/persistence';

export const App: React.FC = () => {
  const [chapterIndex, setChapterIndex] = useState<number>(0);
  const [maxReached, setMaxReached] = useState<number>(0);

  // Persistent state across chapters (never resets when changing pages!)
  const [persisted, setPersisted] = useState(() => loadPersistedState());
  const [activeSecretModal, setActiveSecretModal] = useState<SecretMessage | null>(null);

  // Global music player state (stays alive across ALL chapters!)
  const [audioSnapshot, setAudioSnapshot] = useState<AudioSnapshot>(() => audioEngine.getSnapshot());
  const [playerDismissed, setPlayerDismissed] = useState(false);

  useEffect(() => {
    document.title = SITE_CONTENT.siteBrand;
  }, []);

  useEffect(() => {
    savePersistedState(persisted);
  }, [persisted]);

  useEffect(() => {
    const unsub = audioEngine.subscribe(setAudioSnapshot);
    return () => {
      unsub();
      audioEngine.stopAll();
    };
  }, []);

  const goToChapter = (idx: number) => {
    const clamped = Math.max(0, Math.min(SITE_CONTENT.chapters.length - 1, idx));
    setChapterIndex(clamped);
    setMaxReached((prev) => Math.max(prev, clamped));
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleBack = () => goToChapter(chapterIndex - 1);
  const handleNext = () => goToChapter(chapterIndex + 1);

  const handleRestart = () => {
    setChapterIndex(0);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Secrets
  const handleDiscoverSecret = (secret: SecretMessage) => {
    setPersisted((prev) => ({
      ...prev,
      foundSecrets: prev.foundSecrets.includes(secret.id)
        ? prev.foundSecrets
        : [...prev.foundSecrets, secret.id],
    }));
    setActiveSecretModal(secret);
  };

  // Coupons
  const handleToggleRedeemCoupon = (couponId: string) => {
    setPersisted((prev) => ({
      ...prev,
      redeemedCoupons: prev.redeemedCoupons.includes(couponId)
        ? prev.redeemedCoupons.filter((id) => id !== couponId)
        : [...prev.redeemedCoupons, couponId],
    }));
  };

  // Wish
  const handleWishTextChange = (wishText: string) => {
    setPersisted((prev) => ({ ...prev, wishText }));
  };

  const handleWishSubmitted = () => {
    setPersisted((prev) => ({ ...prev, wishSubmitted: true }));
  };

  // Audio player handlers
  const songs = SITE_CONTENT.songsSection.songs;
  const activeSong: SongItem | undefined = songs.find((s) => s.id === audioSnapshot.songId);

  const handleSelectSong = (song: SongItem) => {
    setPlayerDismissed(false);
    if (audioSnapshot.songId === song.id && audioSnapshot.isPlaying) {
      audioEngine.pause();
    } else {
      audioEngine.playSong(song);
    }
  };

  const handleTogglePlay = () => {
    if (!activeSong) return;
    if (audioSnapshot.isPlaying) {
      audioEngine.pause();
    } else {
      audioEngine.playSong(activeSong);
    }
  };

  const handleSkipSong = (dir: -1 | 1) => {
    if (!songs.length) return;
    const currentIdx = songs.findIndex((s) => s.id === audioSnapshot.songId);
    const nextIdx = (currentIdx + dir + songs.length) % songs.length;
    setPlayerDismissed(false);
    audioEngine.playSong(songs[nextIdx]);
  };

  const secrets = SITE_CONTENT.surprises.secrets;

  return (
    <div className="app-shell">
      <FloatingDecor />
      <CursorSparkles />

      {chapterIndex > 0 && (
        <ChapterNav
          brand={SITE_CONTENT.siteBrand}
          chapters={SITE_CONTENT.chapters}
          currentIndex={chapterIndex}
          maxReachedIndex={maxReached}
          onGoTo={goToChapter}
          onBack={handleBack}
          onNext={handleNext}
          onRestart={handleRestart}
        />
      )}

      <main
        className={`chapter-stage ${chapterIndex === 0 ? 'chapter-stage--entrance' : ''}`}
      >
        {chapterIndex === 0 && (
          <Chapter01Entrance
            content={SITE_CONTENT.entrance}
            onEnter={() => goToChapter(1)}
          />
        )}

        {chapterIndex === 1 && (
          <Chapter02Welcome
            content={SITE_CONTENT.welcome}
            secret={secrets[0]}
            secretFound={persisted.foundSecrets.includes(secrets[0].id)}
            onDiscoverSecret={handleDiscoverSecret}
            onBack={handleBack}
            onNext={handleNext}
          />
        )}

        {chapterIndex === 2 && (
          <Chapter03Songs
            content={SITE_CONTENT.songsSection}
            audioSnapshot={audioSnapshot}
            onSelectSong={handleSelectSong}
            secret={secrets[1]}
            secretFound={persisted.foundSecrets.includes(secrets[1].id)}
            onDiscoverSecret={handleDiscoverSecret}
            onBack={handleBack}
            onNext={handleNext}
          />
        )}

        {chapterIndex === 3 && (
          <Chapter04Letter
            content={SITE_CONTENT.letter}
            secret={secrets[2]}
            secretFound={persisted.foundSecrets.includes(secrets[2].id)}
            onDiscoverSecret={handleDiscoverSecret}
            onBack={handleBack}
            onNext={handleNext}
          />
        )}

        {chapterIndex === 4 && (
          <Chapter05Memories
            content={SITE_CONTENT.memories}
            secret={secrets[3]}
            secretFound={persisted.foundSecrets.includes(secrets[3].id)}
            onDiscoverSecret={handleDiscoverSecret}
            onBack={handleBack}
            onNext={handleNext}
          />
        )}

        {chapterIndex === 5 && (
          <Chapter06Surprises
            content={SITE_CONTENT.surprises}
            redeemedCoupons={persisted.redeemedCoupons}
            onToggleRedeem={handleToggleRedeemCoupon}
            foundSecrets={persisted.foundSecrets}
            secret={secrets[4]}
            onDiscoverSecret={handleDiscoverSecret}
            onBack={handleBack}
            onNext={handleNext}
          />
        )}

        {chapterIndex === 6 && (
          <Chapter07CakeWish
            content={SITE_CONTENT.finale}
            recipientName={SITE_CONTENT.recipientName}
            wishText={persisted.wishText}
            wishSubmitted={persisted.wishSubmitted}
            onWishTextChange={handleWishTextChange}
            onWishSubmitted={handleWishSubmitted}
            onBack={handleBack}
            onRestart={handleRestart}
          />
        )}
      </main>

      {activeSong && !playerDismissed && (
        <MiniPlayer
          song={activeSong}
          snapshot={audioSnapshot}
          onTogglePlay={handleTogglePlay}
          onPrev={() => handleSkipSong(-1)}
          onNext={() => handleSkipSong(1)}
          onToggleMute={() => audioEngine.toggleMute()}
          onSeek={(ratio) => audioEngine.seek(ratio)}
          onClose={() => {
            audioEngine.pause();
            setPlayerDismissed(true);
          }}
        />
      )}

      {activeSecretModal && (
        <SecretModal
          secret={activeSecretModal}
          foundCount={persisted.foundSecrets.length}
          totalCount={secrets.length}
          onClose={() => setActiveSecretModal(null)}
        />
      )}
    </div>
  );
};

export default App;
