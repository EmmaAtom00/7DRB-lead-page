import { CONFIG } from "../config";
import { CTA } from "./CTA";

const fmt = (s) => {
  s = Math.max(0, Math.ceil(s));
  return Math.floor(s / 60) + ":" + String(s % 60).padStart(2, "0");
};

export function VideoHero({
  playerRef,
  watched,
  unlocked,
  duration,
  isPlaying,
  currentTime,
  togglePlayback,
  seekTo,
  rewind,
}) {
  const p = Math.min(1, watched / CONFIG.REVEAL_AT);
  const left = CONFIG.REVEAL_AT - watched;

  return (
    <header className="hero">
      <div className="wrap">
        <p className="eyebrow">The free training for beginners who are tired of trying everything and getting nothing…</p>
        <h1>
          Watch this free training and discover the simple <span className="hl">7-day plan</span> to
          earn your first affiliate commission, even if you're starting from zero!
        </h1>
        <p className="hero-sub">
          No product to create. No big following. No tech skills. Just a clear plan, one day at a time.
        </p>

        <div
          className="player"
          id="video"
          onContextMenu={(event) => event.preventDefault()}
        >
          <div className="player-mount" ref={playerRef} />
        </div>

        <div className="custom-player" aria-label="Video playback controls">
          <button type="button" className="player-control" onClick={rewind} aria-label="Rewind 30 seconds">
            ↶ 30
          </button>
          <button type="button" className="player-control player-play" onClick={togglePlayback} aria-label={isPlaying ? "Pause video" : "Play video"}>
            {isPlaying ? "Ⅱ Pause" : "▶ Play"}
          </button>
          <input
            className="player-seek"
            type="range"
            min="0"
            max={Math.max(0, watched)}
            step="0.25"
            value={Math.min(currentTime, watched)}
            onChange={(event) => seekTo(Number(event.target.value))}
            aria-label="Seek within watched portion"
          />
          <span className="player-time">
            {fmt(Math.max(0, currentTime))} / {fmt(duration)}
          </span>
        </div>

        <div className="note">
          <strong>NOTE:</strong> Your invite to the <strong>7 Days Result Bootcamp</strong> appears right
          under this video at the key moment. <span className="red">Skipping ahead won't unlock it.</span> Turn
          your sound on and watch closely.
        </div>

        <div className="unlock" aria-live="polite">
          {unlocked ? (
            <div className="unlocked pop">
              <h2 className="unlocked-title">YOU MADE IT! YOUR SPOT IS READY.</h2>
              <p>Tap below and send me a quick message on WhatsApp. I'll show you exactly how to join the Bootcamp.</p>
              <CTA unlocked big label="CHAT WITH ME ON WHATSAPP NOW" sub="I answer every message myself · No spam, no pressure" />
            </div>
          ) : (
            <div className="locked">
              <div className="lock-row">
                <span>🔒 Bootcamp invite unlocks in</span>
                <b>{fmt(left)}</b>
              </div>
              <div className="meter">
                {Array.from({ length: 7 }, (_, i) => (
                  <div className="seg" key={i}>
                    <i style={{ width: Math.max(0, Math.min(1, p * 7 - i)) * 100 + "%" }} />
                    <span>Day {i + 1}</span>
                  </div>
                ))}
              </div>
              <p className="lock-hint">{watched > 0 ? "Keep watching. You're getting closer." : "Press play to start unlocking."}</p>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}
