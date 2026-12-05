import { CONFIG } from "../config";
import { CTA } from "./CTA";

const Arrow = ({ items }) => (
  <ul className="arrows">{items.map((t, i) => <li key={i}>{t}</li>)}</ul>
);

export function Letter({ unlocked }) {
  return (
    <section className="cream">
      <article className="letter">
        <h2>ATTENTION: Anyone who's tired of scrolling past "make money online" posts and wondering why it never works for them…</h2>
        <p className="lead">Are you tired of watching other people post their results while you're still stuck at zero?</p>
        <p><strong>Discover the simple 7-day plan that takes you from "I don't know where to start" to your first affiliate commission, even if you've failed before.</strong></p>

        <p>Dear Friend, let's be honest for a second.</p>
        <p>You've watched the videos. You've saved the posts. Maybe you even paid for a course or two.</p>
        <p>And yet… <mark>you still haven't made any money online.</mark></p>
        <p>Every day it doesn't happen, the doubt gets louder. <em>"Maybe this thing isn't for me."</em> <em>"Maybe you need money to make money."</em> <em>"Maybe it doesn't work here."</em></p>
        <p>Here's the truth nobody told you: <strong>you were never the problem.</strong> You were given a pile of information with no order, no daily steps and nobody to check your work.</p>
        <p>But it doesn't have to stay this way.</p>

        <p className="label">Imagine if you could…</p>
        <Arrow items={[
          "Wake up knowing exactly what to do today, instead of guessing",
          "Stop jumping from one 'opportunity' to the next and finally stick to a plan",
          "Promote products people already want, without creating anything yourself",
          "Feel the excitement of seeing your first commission land",
        ]} />
        <CTA unlocked={unlocked} />

        <h3>Sound too good to be true? It's not magic. It's a plan.</h3>
        <p>Introducing the <strong>7 Days Result Bootcamp</strong>: a step-by-step, one-day-at-a-time program for beginners who want to stop dreaming and start doing affiliate marketing the right way.</p>
        <p>This isn't another "watch and forget" course. Each day has a clear task, and by day seven you'll know how the whole system fits together.</p>

        <p className="label">Here's what the free video shows you:</p>
        <Arrow items={[
          "The biggest mistake beginners make in their first week, and how to avoid it",
          "How affiliates earn without a product, a shop or a big audience",
          "Where your first buyers actually come from",
          "The 7-day roadmap, in the exact order to follow it",
        ]} />
        <CTA unlocked={unlocked} />

        <h3>Why you can't afford to keep waiting</h3>
        <p>Every week you spend "researching" is another week of the same results. The people getting ahead aren't smarter than you. <mark>They just started with a plan and kept going.</mark></p>

        <h3>Can you really afford another month of "I'll start soon"?</h3>
        <p>Most people will close this page and go back to scrolling. A month from now, nothing will have changed for them.</p>
        <p>But you don't have to be one of them.</p>

        <h3>Here's what to do next</h3>
        <p>Watch the free training above all the way through. At the key moment, a WhatsApp button will appear. Tap it, send me a message, and I'll personally show you how to get started.</p>
        <CTA unlocked={unlocked} />

        <p><strong>But a fair warning:</strong> <u className="warn">seven days from now will come either way.</u> You can be on day seven of the plan, or exactly where you are today. The sooner you message me, the sooner you start.</p>

        <p className="signoff">-- To your success --<br /><strong>{CONFIG.YOUR_NAME}</strong></p>
        <p><strong>P.S. Still on the fence?</strong> Watching the video costs you nothing. If it isn't for you, you've lost a few minutes. If it is, those minutes could change your next seven days.</p>
        <CTA unlocked={unlocked} />
      </article>
    </section>
  );
}
