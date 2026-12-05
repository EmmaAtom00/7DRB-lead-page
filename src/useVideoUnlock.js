import { useEffect, useRef, useState, useCallback } from "react";
import { CONFIG } from "./config";

const KEY = "7drb_" + CONFIG.VIDEO_ID;
const read = (k) => { try { return localStorage.getItem(k); } catch { return null; } };
const write = (k, v) => { try { localStorage.setItem(k, v); } catch { /* storage blocked */ } };

const readWatched = () => {
  const value = parseFloat(read(KEY + "_w"));
  return Number.isFinite(value) ? Math.max(0, value) : 0;
};

export const track = (name) => {
  try {
    (window.dataLayer = window.dataLayer || []).push({ event: name });
    if (window.fbq) window.fbq("trackCustom", name);
  } catch { /* no analytics */ }
};

// Loads the YouTube IFrame API once for the whole page
let apiPromise;
function loadYouTubeApi() {
  if (typeof window === "undefined") return Promise.reject(new Error("YouTube unavailable"));
  if (window.YT && window.YT.Player) return Promise.resolve(window.YT);
  if (!apiPromise) {
    apiPromise = new Promise((resolve, reject) => {
      const prev = window.onYouTubeIframeAPIReady;
      window.onYouTubeIframeAPIReady = () => {
        prev && prev();
        resolve(window.YT);
      };

      const existing = document.querySelector('script[src="https://www.youtube.com/iframe_api"]');
      const s = existing || document.createElement("script");
      if (!existing) {
        s.src = "https://www.youtube.com/iframe_api";
        document.body.appendChild(s);
      }

      s.addEventListener("error", () => {
        apiPromise = null;
        reject(new Error("Could not load YouTube"));
      }, { once: true });

      setTimeout(() => {
        if (!window.YT || !window.YT.Player) {
          apiPromise = null;
          reject(new Error("YouTube took too long to load"));
        }
      }, 15000);
    });
  }
  return apiPromise;
}

/**
 * Mounts a YouTube player into `containerRef` and tracks how much of the
 * video has genuinely been watched. Returns { watched, unlocked }.
 */
export function useVideoUnlock(containerRef) {
  const preview = typeof window !== "undefined" && window.location.hash === "#preview";
  const [watched, setWatched] = useState(() => {
    const saved = readWatched();
    return saved;
  });
  const [unlocked, setUnlocked] = useState(() => preview || read(KEY + "_ok") === "1" || readWatched() >= CONFIG.REVEAL_AT);
  const [isPlaying, setIsPlaying] = useState(false);
  const [duration, setDuration] = useState(0);
  const [currentTime, setCurrentTime] = useState(0);
  const watchedRef = useRef(watched);
  const playerInstanceRef = useRef(null);

  const togglePlayback = useCallback(() => {
    const player = playerInstanceRef.current;
    if (!player) return;
    try {
      if (isPlaying) player.pauseVideo();
      else player.playVideo();
    } catch { /* player unavailable */ }
  }, [isPlaying]);

  const seekTo = useCallback((seconds) => {
    const player = playerInstanceRef.current;
    if (!player) return;
    const safeTime = Math.max(0, Math.min(Number(seconds) || 0, watchedRef.current));
    try {
      player.seekTo(safeTime, true);
      if (!isPlaying) player.playVideo();
    } catch { /* seek unavailable */ }
  }, [isPlaying]);

  const rewind = useCallback((seconds = 30) => {
    const player = playerInstanceRef.current;
    if (!player) return;
    try {
      const current = player.getCurrentTime();
      seekTo(Math.max(0, current - seconds));
    } catch { /* player unavailable */ }
  }, [seekTo]);

  const unlock = useCallback(() => {
    setUnlocked((was) => {
      if (!was) {
        write(KEY + "_ok", "1");
        track("bootcamp_unlocked");
      }
      return true;
    });
  }, []);

  useEffect(() => {
    const onStorage = (event) => {
      if (!event.key) return;
      if (event.key === KEY + "_w") {
        const value = parseFloat(event.newValue);
        const next = Number.isFinite(value) ? Math.max(0, value) : 0;
        watchedRef.current = next;
        setWatched(next);
      }
      if (event.key === KEY + "_ok" && event.newValue === "1") {
        setUnlocked(true);
      }
    };
    window.addEventListener("storage", onStorage);
    return () => window.removeEventListener("storage", onStorage);
  }, []);

  useEffect(() => {
    let player, mount, timer = null, last = 0, lastWall = 0, cancelled = false;

    const stopTimer = () => {
      clearInterval(timer);
      timer = null;
    };

    const resetForwardSeek = (t) => {
      if (!CONFIG.BLOCK_SKIPPING || !player) return false;

      const allowed = watchedRef.current;
      if (t > allowed + 1.5) {
        try {
          player.seekTo(allowed, true);
          last = allowed;
          lastWall = Date.now();
          setCurrentTime(allowed);
          return true;
        } catch { /* seek unavailable */ }
      }
      return false;
    };

    const tick = () => {
      if (!player || !player.getCurrentTime) return;

      let t;
      try { t = player.getCurrentTime(); } catch { return; }
      if (!Number.isFinite(t) || t < 0) return;

      setCurrentTime(t);

      const now = Date.now();
      const wallDelta = lastWall ? (now - lastWall) / 1000 : 0;
      const videoDelta = t - last;

      resetForwardSeek(t);

      // Recalculate after reset because a blocked forward seek may change `last`.
      if (t !== last && t > watchedRef.current + 1.5) {
        last = t;
        lastWall = now;
        return;
      }

      last = t;
      lastWall = now;

      // Ignore jumps and browser-tab throttling. These are signs of seeking,
      // buffering, or time passing outside actual playback, not watch time.
      const looksLikePlayback = wallDelta > 0
        && wallDelta < 1.5
        && videoDelta > 0
        && videoDelta < 1.5
        && Math.abs(videoDelta - wallDelta) < 1.1;

      let w = watchedRef.current;
      if (CONFIG.BLOCK_SKIPPING) {
        // A seek ahead starts outside the already-watched range. Do not
        // credit it; credit only when playback is inside or just after that range.
        if (looksLikePlayback && last - videoDelta <= w + 1.5) {
          w = Math.max(w, t);
        }
      } else if (looksLikePlayback) {
        w = Math.max(w, t);
      }

      if (w !== watchedRef.current) {
        watchedRef.current = w;
        setWatched(w);
        write(KEY + "_w", String(w));
      }
      if (w >= CONFIG.REVEAL_AT) unlock();
    };

    loadYouTubeApi().then((YT) => {
      if (cancelled || !containerRef.current) return;
      // Fresh mount point for strict mode and React re-renders.
      mount = document.createElement("div");
      containerRef.current.appendChild(mount);

      try {
        player = new YT.Player(mount, {
          videoId: CONFIG.VIDEO_ID,
          host: "https://www.youtube-nocookie.com",
          playerVars: {
            rel: 0,
            modestbranding: 1,
            playsinline: 1,
            controls: 0,
            disablekb: 1,
            fs: 0,
            iv_load_policy: 3,
            cc_load_policy: 0,
            showinfo: 0,
            autoplay: 0,
            origin: window.location.origin,
          },
          events: {
            onReady: () => {
              playerInstanceRef.current = player;
              const saved = watchedRef.current;
              try {
                setDuration(player.getDuration() || 0);
                if (saved > 0) player.seekTo(saved, true);
              } catch { /* player metadata unavailable */ }
              if (saved >= CONFIG.REVEAL_AT) unlock();
            },
            onStateChange: (e) => {
              setIsPlaying(e.data === YT.PlayerState.PLAYING);
              if (e.data === YT.PlayerState.PLAYING) {
                try {
                  last = player.getCurrentTime();
                  resetForwardSeek(last);
                  lastWall = Date.now();
                } catch {
                  last = 0;
                  lastWall = Date.now();
                }
                if (!timer) timer = setInterval(tick, 250);
                track("video_play");
              } else {
                stopTimer();

                // Safety net for a video shorter than REVEAL_AT.
                if (e.data === YT.PlayerState.ENDED) {
                  let duration = 0;
                  try { duration = player.getDuration(); } catch { /* unavailable */ }
                  if (Number.isFinite(duration) && duration > 0 && watchedRef.current >= duration - 3) {
                    unlock();
                  }
                }
              }
            },
          },
        });
      } catch {
        // Leave the counter at its persisted value if player construction fails.
      }
    }).catch(() => {
      // YouTube is unavailable or blocked; do not fabricate watch progress.
    });

    return () => {
      cancelled = true;
      stopTimer();
      try { player && player.destroy(); } catch { /* already gone */ }
      if (containerRef.current) containerRef.current.innerHTML = "";
    };
  }, [containerRef, unlock]);

  return {
    watched,
    unlocked,
    duration,
    isPlaying,
    currentTime,
    togglePlayback,
    seekTo,
    rewind,
  };
}
