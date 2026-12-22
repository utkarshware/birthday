import React from 'react';
import {
  Pause,
  Play,
  SkipBack,
  SkipForward,
  Volume2,
  VolumeX,
  X,
} from 'lucide-react';
import type { SongItem } from '../types';
import type { AudioSnapshot } from '../utils/audioEngine';

interface MiniPlayerProps {
  song: SongItem;
  snapshot: AudioSnapshot;
  onTogglePlay: () => void;
  onPrev: () => void;
  onNext: () => void;
  onToggleMute: () => void;
  onSeek: (ratio: number) => void;
  onClose: () => void;
}

export const MiniPlayer: React.FC<MiniPlayerProps> = ({
  song,
  snapshot,
  onTogglePlay,
  onPrev,
  onNext,
  onToggleMute,
  onSeek,
  onClose,
}) => {
  const progress =
    snapshot.duration > 0 ? Math.min(100, (snapshot.currentTime / snapshot.duration) * 100) : 0;

  const handleBarClick = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const ratio = (e.clientX - rect.left) / rect.width;
    onSeek(ratio);
  };

  return (
    <aside className="mini-player" aria-label="Music player">
      <div className={`mini-player__thumb ${snapshot.isPlaying ? 'is-spinning' : ''}`}>
        <img src={song.coverSrc} alt={song.title} />
      </div>

      <div className="mini-player__info">
        <div className="mini-player__title-row">
          <p className="mini-player__title">{song.title}</p>
          {snapshot.isFallback && <span className="mini-player__badge">Preview</span>}
        </div>
        <p className="mini-player__artist">{song.artist}</p>
        <div
          className="mini-player__bar"
          onClick={handleBarClick}
          role="slider"
          aria-label="Song progress"
          aria-valuemin={0}
          aria-valuemax={100}
          aria-valuenow={Math.round(progress)}
        >
          <div className="mini-player__bar-fill" style={{ width: `${progress}%` }} />
        </div>
      </div>

      <div className="mini-player__controls">
        <button type="button" className="mini-icon-btn" onClick={onPrev} aria-label="Previous song">
          <SkipBack size={15} />
        </button>
        <button
          type="button"
          className="mini-icon-btn mini-icon-btn--play"
          onClick={onTogglePlay}
          aria-label={snapshot.isPlaying ? 'Pause song' : 'Play song'}
        >
          {snapshot.isPlaying ? <Pause size={15} fill="currentColor" /> : <Play size={15} fill="currentColor" />}
        </button>
        <button type="button" className="mini-icon-btn" onClick={onNext} aria-label="Next song">
          <SkipForward size={15} />
        </button>
        <button
          type="button"
          className="mini-icon-btn"
          onClick={onToggleMute}
          aria-label={snapshot.muted ? 'Unmute' : 'Mute'}
        >
          {snapshot.muted ? <VolumeX size={15} /> : <Volume2 size={15} />}
        </button>
        <button type="button" className="mini-icon-btn" onClick={onClose} aria-label="Close player">
          <X size={15} />
        </button>
      </div>
    </aside>
  );
};
