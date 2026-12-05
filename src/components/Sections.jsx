import { CONFIG } from "../config";
import { CTA } from "./CTA";

/* ---------- 3 cards: inside the training ---------- */
export function Inside({ unlocked }) {
  const items = [
    ["🎯", "The beginner mistake that keeps most people at zero, and the simple fix."],
    ["🗺️", "The 7-day roadmap, laid out day by day so you never wonder what's next."],
    ["💬", "Direct access to me on WhatsApp to ask questions and get started."],
  ];
  return (
    <section className="dark center">
      <div className="wrap">
        <p className="kicker">AND</p>
        <h2 className="h-xl">HERE'S WHAT YOU GET<br /><span className="thin">INSIDE THE FREE TRAINING</span></h2>
        <div className="cards3">
          {items.map(([ico, t]) => (
            <div className="card3" key={t}><span className="ico">{ico}</span><p>{t}</p></div>
          ))}
        </div>
        <CTA unlocked={unlocked} />
      </div>
    </section>
  );
}

/* ---------- Worst case / best case + requirements (white cards on black) ---------- */
const Check = ({ items }) => <ul className="checks">{items.map((t) => <li key={t}>{t}</li>)}</ul>;

export function Scenarios({ unlocked }) {
  return (
    <section className="black">
      <div className="paper">
        <h2 className="h-poppins">HOW IT WORKS</h2>
        <Check items={[
          <><mark>Watch the free training</mark> on this page from start to finish.</>,
          <><mark>Tap the WhatsApp button</mark> when it appears under the video.</>,
          <><mark>Follow the 7-day plan</mark> one day at a time, with me guiding you.</>,
        ]} />
        <div className="divider" />
        <h2 className="h-poppins">WHAT YOU NEED</h2>
        <Check items={[
          "A smartphone or laptop with internet.",
          "Focused time every day for seven days.",
          "The willingness to follow the steps, even when it feels new.",
        ]} />
        <div className="divider" />
        <div className="banner red">WORST CASE SCENARIO:</div>
        <p>You watch a free video and walk away understanding affiliate marketing better than you did this morning. That's it. You've lost nothing.</p>
        <div className="divider" />
        <div className="banner green">BEST CASE SCENARIO:</div>
        <p><mark>You follow the plan, take action every day</mark>, and finally start building the online income you've been chasing.</p>
        <CTA unlocked={unlocked} label="YES! I'M READY TO START" />
      </div>

      <div className="paper">
        <h2 className="h-poppins"><span className="hl-y">IS THIS FOR YOU?</span></h2>
        <div className="fit">
          <div>
            <h3 className="fit-yes">✅ Perfect for you if…</h3>
            <Check items={[
              "You're a complete beginner, or you tried and got stuck",
              "You want a clear plan instead of more random tips",
              "You're ready to take action, not just watch",
            ]} />
          </div>
          <div>
            <h3 className="fit-no">❌ Not for you if…</h3>
            <ul className="crosses">
              <li>You want "free money" without doing any work</li>
              <li>You're looking for a get-rich-quick scheme</li>
              <li>You won't follow the steps once you have them</li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---------- Testimonials (hidden until real ones are added in config.js) ---------- */
export function Testimonials() {
  if (!CONFIG.TESTIMONIALS.length) return null;
  return (
    <section className="dark center">
      <div className="wrap">
        <p className="kicker">TESTIMONIALS</p>
        <h2 className="h-xl">HERE'S WHAT PEOPLE SAY ABOUT THE BOOTCAMP…</h2>
        <div className="quotes">
          {CONFIG.TESTIMONIALS.map((t, i) => (
            <figure className="quote" key={i}>
              <blockquote>"{t.text}"</blockquote>
              <figcaption>– {t.name}</figcaption>
              <div className="stars">★★★★★</div>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------- FAQ ---------- */
export function FAQ() {
  const qa = [
    ["Is the video really free?", "Yes. Watch the whole thing. You don't need to pay or sign up for anything to see it."],
    ["Do I need experience?", "No. The training is made for beginners. If you can use WhatsApp and browse on your phone, you can follow it."],
    ["Why can't I see the WhatsApp button yet?", "It unlocks once you've watched the key part of the training. I want to speak with people who've seen the plan, so we start on the same page."],
    ["What happens when I message you?", "I'll reply personally, answer your questions and explain how to join the 7 Days Result Bootcamp. If it's not right for you, no pressure."],
  ];
  return (
    <section className="cream">
      <div className="wrap narrow">
        <h2 className="h-xl dark-ink center">QUESTIONS YOU MIGHT HAVE</h2>
        {qa.map(([q, a]) => (
          <details className="faq" key={q}><summary>{q}</summary><p>{a}</p></details>
        ))}
      </div>
    </section>
  );
}

/* ---------- Message from the coach ---------- */
export function MessageFrom({ unlocked }) {
  const initials = CONFIG.YOUR_NAME.split(/\s+/).map((w) => w[0]).join("").slice(0, 2).toUpperCase();
  return (
    <section className="dark center">
      <div className="wrap narrow">
        {CONFIG.YOUR_PHOTO
          ? <img className="avatar" src={CONFIG.YOUR_PHOTO} alt={CONFIG.YOUR_NAME} />
          : <div className="avatar initials" aria-hidden="true">{initials}</div>}
        <h2 className="h-xl">A Message From {CONFIG.YOUR_NAME}</h2>
        <p className="msg">A week from now, you'll wish you had started today. Watch the training, tap the button when it appears, and let's get your first result together.</p>
        <CTA unlocked={unlocked} big />
      </div>
    </section>
  );
}

/* ---------- Footer ---------- */
export function Footer() {
  return (
    <footer className="footer">
      <p>Copyright {new Date().getFullYear()} · 7 Days Result Bootcamp</p>
      <p>NOT FACEBOOK: This site is not a part of the Facebook website or Meta Platforms, Inc. and is not endorsed by Facebook, YouTube or WhatsApp in any way.</p>
      <p><strong>EARNINGS DISCLAIMER:</strong> Results are not typical and vary from person to person, depending on effort, skill, experience and circumstances. Nothing on this page or in the training is a promise or guarantee of income. Affiliate marketing is a business and requires consistent work.</p>
    </footer>
  );
}
