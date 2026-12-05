import { WHATSAPP_URL } from "../config";
import { track } from "../useVideoUnlock";

export const WhatsAppIcon = () => (
  <svg viewBox="0 0 32 32" aria-hidden="true" className="wa-ico">
    <path fill="currentColor" d="M16 3a13 13 0 0 0-11.1 19.7L3 29l6.5-1.7A13 13 0 1 0 16 3Zm0 23.6c-2 0-4-.6-5.7-1.6l-.4-.2-3.8 1 1-3.7-.3-.4A10.6 10.6 0 1 1 16 26.6Zm5.8-7.9c-.3-.2-1.9-.9-2.2-1s-.5-.2-.7.2-.8 1-1 1.2-.4.2-.7 0a8.7 8.7 0 0 1-4.3-3.8c-.3-.6.3-.5.9-1.7.1-.2 0-.4 0-.5l-1-2.4c-.3-.6-.5-.5-.7-.5h-.6a1.2 1.2 0 0 0-.9.4 3.6 3.6 0 0 0-1.1 2.7 6.3 6.3 0 0 0 1.3 3.3 14.4 14.4 0 0 0 5.5 4.9c2 .9 2.8.9 3.9.8a3.3 3.3 0 0 0 2.1-1.5 2.7 2.7 0 0 0 .2-1.5c-.1-.2-.3-.3-.6-.4Z" />
  </svg>
);

const scrollToVideo = (e) => {
  e.preventDefault();
  document.getElementById("video")?.scrollIntoView({ behavior: "smooth", block: "center" });
};

/**
 * Before unlock: orange button that scrolls back to the video.
 * After unlock: green WhatsApp button.
 */
export function CTA({ unlocked, label = "YES! I WANT MY SPOT IN THE BOOTCAMP", sub, big }) {
  if (unlocked) {
    return (
      <div className="cta-wrap">
        <a className={"btn btn-wa" + (big ? " btn-big" : "")} href={WHATSAPP_URL}
           target="_blank" rel="noopener noreferrer" onClick={() => track("whatsapp_click")}>
          <WhatsAppIcon /> {label}
        </a>
        <p className="btn-sub">{sub || "Opens WhatsApp · I reply personally"}</p>
      </div>
    );
  }
  return (
    <div className="cta-wrap">
      <a className={"btn btn-orange" + (big ? " btn-big" : "")} href="#video" onClick={scrollToVideo}>
        ▶ WATCH THE VIDEO TO UNLOCK YOUR SPOT
      </a>
      <p className="btn-sub">The WhatsApp button appears at the key moment in the video</p>
    </div>
  );
}
