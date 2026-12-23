/**
 * The figures of /refund-policy, still to be confirmed by the client. Write each
 * as it should read ("30%", "14", "€500"); it then shows in every language. While
 * one is empty the page prints [PLACEHOLDER] in its place, says it is a draft and
 * stays out of search engines.
 */
export const REFUND_TERMS = {
  /* ── Hotel stays ── */
  /** Deposit that holds a stay: a share of the total, or an amount. */
  hotelDeposit: "",
  /** Days before arrival until which the whole deposit comes back. */
  hotelFree: "",
  /** Days before arrival until which part of it comes back. Smaller than `hotelFree`. */
  hotelPartial: "",
  /** That part, as a share of the deposit. */
  hotelShare: "",
  /** Days before arrival until which a change is free. */
  hotelChange: "",
  /** What a later change costs. */
  hotelChangeFee: "",

  /* ── Residences ── */
  /** The inquiry deposit, an amount. */
  residenceDeposit: "",
  /** Days a residence is held once it is paid. */
  residenceHold: "",
  /** Days after paying in which the whole deposit comes back. Smaller than `residenceHold`. */
  residenceFree: "",
  /** What is kept after that, while the hold lasts. */
  residenceFee: "",

  /* ── Both ── */
  /** Days in which a refund is paid out. */
  refundDays: "",
};

export const REFUND_CONFIRMED = Object.values(REFUND_TERMS).every(Boolean);
