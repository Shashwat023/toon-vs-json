import { encode } from "gpt-tokenizer";

export function getTokenStats(text) {
  return {
    characters: text.length,
    bytes: Buffer.byteLength(text, "utf-8"),
    approxTokens: encode(text).length
  };
}
