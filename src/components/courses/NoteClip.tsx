import { useState } from "react";
import { Play } from "lucide-react";

export type NoteClipProps = {
  id: string;
  title: string;
  channel?: string;
};

/**
 * Click-to-load YouTube clip. Nothing is requested from YouTube until the
 * student presses the preview: before that the card is a plain button and a
 * normal link. The player uses youtube-nocookie.com when it loads.
 */
export function NoteClip({ id, title, channel }: NoteClipProps) {
  const [playing, setPlaying] = useState(false);
  const watchUrl = `https://www.youtube.com/watch?v=${id}`;
  return (
    <div className="note-clip-card">
      {playing ? (
        <div className="note-clip-frame">
          <iframe
            src={`https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0`}
            title={title}
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            allowFullScreen
            loading="lazy"
            referrerPolicy="strict-origin-when-cross-origin"
          />
        </div>
      ) : (
        <button type="button" className="note-clip-preview" onClick={() => setPlaying(true)}>
          <span className="note-clip-play" aria-hidden="true">
            <Play className="h-5 w-5" fill="currentColor" />
          </span>
          <span className="note-clip-meta">
            <span className="note-clip-title">{title}</span>
            <span className="note-clip-channel">
              {channel ? `${channel} · ` : ""}
              Click to load the video (nothing loads from YouTube until you click)
            </span>
          </span>
          <span className="sr-only">Play video</span>
        </button>
      )}
      <a className="note-clip-fallback" href={watchUrl} target="_blank" rel="noopener noreferrer">
        Watch on YouTube
      </a>
    </div>
  );
}
