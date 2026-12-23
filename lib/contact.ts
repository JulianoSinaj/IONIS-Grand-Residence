/**
 * Choices on the contact form, shared by the form and the route that checks it.
 * The team always receives these English words; visitors read `form.interests`.
 */
export const INTERESTS = ["Residence", "Hotel suite", "Investment", "Something else"] as const;
export type Interest = (typeof INTERESTS)[number];

export const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
/** The number after the prefix: 4 to 15 digits, however they are spaced. */
export const PHONE = /^(?=(?:\D*\d){4,15}\D*$)[\d\s().-]+$/;
