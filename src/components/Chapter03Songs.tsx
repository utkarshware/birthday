import React, { useRef } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  Disc3,
  Pause,
  Play,
} from 'lucide-react';
import type { BirthdaySiteContent, SecretMessage, SongItem } from '../types';
import type { AudioSnapshot } from '../utils/audioEngine';
import { SecretSticker } from './SecretSticker';

interface Chapter03SongsProps {
  content: BirthdaySiteContent['songsSection'];
  audioSnapshot: AudioSnapshot;
  onSelectSong: (song: SongItem) => void;
  secret: SecretMessage;
  secretFound: boolean;
  onDiscoverSecret: (secret: SecretMessage) => void;
  onBack: () => void;
  onNext: () => void;
}

export const Chapter03Songs: React.FC<Chapter03SongsProps> = ({
  content,
  audioSnapshot,
  onSelectSong,
  secret,
  secretFound,
  onDiscoverSecret,
  onBack,
  onNext,
}) => {
  const carouselRef = useRef<HTMLDivElement | null>(null);

  const scrollByCard = (dir: -1 | 1) => {
    const el = carouselRef.current;
    if (!el) return;
    el.scrollBy({ left: dir * 340, behavior: 'smooth' });
  };

  return (
    <section className="songs-section chapter-enter" aria-label="Songs That Remind Me of You">
      <div className="section-header-center">
        <span className="eyebrow-pill">
          <Disc3 size={13} />
          {content.eyebrow}
        </span>
        <h1 className="chapter-heading">{content.title}</h1>
        <p className="chapter-lead">{content.subtitle}</p>

        {/* Hidden Secret #2 — nestled quietly in the header margin */}
        <SecretSticker
          secret={secret}
          found={secretFound}
          onDiscover={onDiscoverSecret}
          className="secret-placement"
          style={{ top: 10, right: 8 }}
        />
      </div>

      <div className="songs-toolbar">
        <span className="songs-journal-label">
          tape deck · {content.songs.length} songs saved for you
        </span>

        <div className="songs-scroll-btns">
          <button
            type="button"
            className="circle-arrow-btn"
            onClick={() => scrollByCard(-1)}
            aria-label="Scroll to previous song"
          >
            <ChevronLeft size={20} />
          </button>
          <button
            type="button"
            className="circle-arrow-btn"
            onClick={() => scrollByCard(1)}
            aria-label="Scroll to next song"
          >
            <ChevronRight size={20} />
          </button>
        </div>
      </div>

      <div className="songs-carousel" ref={carouselRef}>
        {content.songs.map((song) => {
          const isCurrent = audioSnapshot.songId === song.id;
          const isPlaying = isCurrent && audioSnapshot.isPlaying;

          return (
            <article
              key={song.id}
              className={`song-card song-card--${song.accent} ${isPlaying ? 'is-playing' : ''}`}
            >
              <span className="song-card__label">{song.trackLabel}</span>

              <div className="song-card__art-stage">
                <div className="song-card__vinyl" aria-hidden="true" />
                <div className="song-card__cover">
                  <img src={song.coverSrc} alt={`${song.title} artwork`} />
                </div>
              </div>

              <div className="song-card__meta">
                <div>
                  <h2 className="song-card__title">{song.title}</h2>
                  <p className="song-card__artist">{song.artist}</p>
                </div>

                <button
                  type="button"
                  className="song-play-btn"
                  onClick={() => onSelectSong(song)}
                  aria-label={isPlaying ? `Pause ${song.title}` : `Play ${song.title}`}
                >
                  {isPlaying ? (
                    <Pause size={18} fill="currentColor" />
                  ) : (
                    <Play size={18} fill="currentColor" />
                  )}
                </button>
              </div>

              <p className="song-card__note">“{song.note}”</p>
            </article>
          );
        })}
      </div>

      <p className="songs-tip">
        Swipe or use the arrows to flip through your playlist · playback stays right in your mini-player.
      </p>

      <div className="chapter-footer-nav">
        <button type="button" className="btn-soft" onClick={onBack}>
          <ArrowLeft size={15} /> Back
        </button>
        <button type="button" className="btn-primary" onClick={onNext}>
          Next: A Letter For You <ArrowRight size={15} />
        </button>
      </div>
    </section>
  );
};
