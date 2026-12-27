export const topics = {
  brochure: ["Download brochure", "Open the project brochure"],
  plots: ["Live plots", "Check current plot availability"],
  location: ["Project location", "Open the project location in Google Maps"],
  visit: ["Schedule a site visit", "Your visit request is saved. Our team will call to agree on a date."],
  callback: ["Request a callback", "Your callback request is saved."],
  loan: ["Bank loan", "Up to 70% loan available, subject to lender approval."],
} as const;
export type Topic = keyof typeof topics;
