/// <reference types="astro/client" />

declare namespace App {
  interface Locals {
    /** Where on the site the page is, for the store links of the components inside it (src/config.ts, Campaign). */
    campaign?: string;
  }
}

declare module 'wawoff2' {
  /** Packs a TrueType or OpenType font as WOFF2. */
  export function compress(input: Uint8Array): Promise<Uint8Array>;
  /** Unpacks a WOFF2 font. */
  export function decompress(input: Uint8Array): Promise<Uint8Array>;
  const wawoff2: { compress: typeof compress; decompress: typeof decompress };
  export default wawoff2;
}
