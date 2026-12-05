import { useEffect, useRef, useState } from "react";
import { useVideoUnlock } from "./useVideoUnlock";
import { VideoHero } from "./components/VideoHero";
import { Letter } from "./components/Letter";
import { Inside, Scenarios, Testimonials, FAQ, MessageFrom, Footer } from "./components/Sections";
import { CTA } from "./components/CTA";

export default function App() {
  const playerRef = useRef(null);
  const { watched, unlocked, duration, isPlaying, currentTime, togglePlayback, seekTo, rewind } = useVideoUnlock(playerRef);

  // Mobile sticky bar: only after unlock, and only once the video area is off screen
  const [showSticky, setShowSticky] = useState(false);
  useEffect(() => {
    const el = document.querySelector(".unlock");
    if (!el) return;
    const io = new IntersectionObserver(([e]) =>
      setShowSticky(!e.isIntersecting && e.boundingClientRect.top < 0)
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <>
      <div className="topbar">WAIT! WATCH THIS VIDEO BEFORE YOU DO ANYTHING ELSE</div>
      <VideoHero
        playerRef={playerRef}
        watched={watched}
        unlocked={unlocked}
        duration={duration}
        isPlaying={isPlaying}
        togglePlayback={togglePlayback}
        seekTo={seekTo}
        rewind={rewind}
        currentTime={currentTime}
      />
      <Letter unlocked={unlocked} />
      <Inside unlocked={unlocked} />
      <Scenarios unlocked={unlocked} />
      <Testimonials />
      <FAQ />
      <MessageFrom unlocked={unlocked} />
      <Footer />
      <div className={"sticky" + (unlocked && showSticky ? " show" : "")}>
        <CTA unlocked label="CHAT WITH ME ON WHATSAPP" sub=" " />
      </div>
    </>
  );
}
