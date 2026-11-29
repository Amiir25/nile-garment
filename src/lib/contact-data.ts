/**
 * ⚠️ SAMPLE DATA – hours, Telegram link and FAQ answers are INVENTED for design review.
 * Phone and email come from siteConfig (src/lib/constants.ts). Replace all placeholders before launch.
 */
export const contactInfo = {
  address: "Addis Ababa, around Atena Tera",
  /** Used for the map embed and the "Open in Google Maps" link */
  mapQuery: "Atena Tera, Addis Ababa, Ethiopia",
  // The ?text= part pre-fills the first message, so the owner knows what the chat is about.
  whatsappUrl: "https://wa.me/251944081246?text=Hello%2C%20I%27d%20like%20to%20ask%20about%20wholesale%20garments.",
  telegramUrl: "https://t.me/amir_sadik",
  hours: [
    { days: "Monday – Friday", time: "8:30 AM – 5:30 PM" },
    { days: "Saturday", time: "8:30 AM – 1:00 PM" },
    { days: "Sunday", time: "Closed" },
  ],
};

export const faqs = [
  {
    question: "What is your minimum order?",
    answer: "Our minimum wholesale order is 100 pieces per style and color. Socks start at 200 pieces.",
  },
  {
    question: "Can I get samples before ordering?",
    answer: "Yes. Samples of standard styles usually take 5–7 days. Contact us with the products you want to check.",
  },
  {
    question: "How long does an order take?",
    answer: "Typically 2–3 weeks after sample approval. Larger orders are confirmed with you in the quote.",
  },
  {
    question: "Do you deliver outside Addis Ababa?",
    answer: "We deliver within Addis Ababa and can arrange transport to other regions. Ask us for details.",
  },
];
