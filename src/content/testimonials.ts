export interface TestimonialCard {
  id: string;
  theme: string;
  summary: string;
  // PLACEHOLDER: When real Google review quotes and reviewer consent are provided,
  // populate `quote`, `name`, and `event` below and the carousel will render them automatically.
  quote?: string;
  name?: string;
  event?: string;
}

export const testimonials: TestimonialCard[] = [
  {
    id: "album-quality",
    theme: "Premium album quality",
    summary:
      "Handcrafted in-house post-processing, true-to-life colour grading, and archival-grade print finishing built to last generations.",
    // PLACEHOLDER: add verified Google review quote, first name, and event type
  },
  {
    id: "responsive-team",
    theme: "Responsive, friendly team",
    summary:
      "Clear communication from the first WhatsApp enquiry to final delivery, led personally by Muralidharan and crew.",
    // PLACEHOLDER: add verified Google review quote, first name, and event type
  },
  {
    id: "stress-free-day",
    theme: "Stress-free shoot day",
    summary:
      "Calm direction and punctual coverage so couples, families, and teams can stay present while every key moment is framed.",
    // PLACEHOLDER: add verified Google review quote, first name, and event type
  },
];
