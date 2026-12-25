const OPENING_QUOTE = /^[“"‘'«]/;

/** Class that hangs an opening quote mark into the margin. */
export function hangQuoteClass(text: string): string {
  return OPENING_QUOTE.test(text.trim()) ? "hang-quote" : "";
}
