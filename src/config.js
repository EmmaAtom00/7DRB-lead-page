// =====================================================================
//  EDIT THIS FILE to change the video, timing, WhatsApp number or name.
// =====================================================================

export const CONFIG = {
  // From https://youtu.be/qkDon1bKk1c
  VIDEO_ID: "qkDon1bKk1c",

  // Seconds of the video people must actually watch before the WhatsApp
  // button appears. 300 = 5:00. Set it to the moment you make your offer.
  REVEAL_AT: 4300,

  // true = dragging the video forward does NOT count. They must watch.
  BLOCK_SKIPPING: true,

  // 08024016645 in international format (Nigeria +234, leading 0 dropped)
  WHATSAPP_NUMBER: "2348024016645",

  // Pre-filled message when they tap the button
  WHATSAPP_MESSAGE:
    "Hi! I just watched your free training and I'm ready to join the 7 Days Result Bootcamp. How do I get started?",

  // Shown in the letter sign-off and the "Message from" section
  YOUR_NAME: "Iniubong Jeremiah",

  // Optional: path to your photo, e.g. "/me.jpg" (put the file in /public).
  // Leave empty to show your initials instead.
  YOUR_PHOTO: `${import.meta.env.BASE_URL}Jerrymind.jpg`,

  // Real testimonials only. Leave empty and the section stays hidden.
  // Example: { name: "Ada", text: "I followed day 1 to 7 and..." }
  TESTIMONIALS: [],
};

export const WHATSAPP_URL =
  "https://wa.me/" +
  CONFIG.WHATSAPP_NUMBER.replace(/\D/g, "") +
  "?text=" +
  encodeURIComponent(CONFIG.WHATSAPP_MESSAGE);
