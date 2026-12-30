/** Small text helpers shared by pages, components and checks. */

export function wordCount(text: string): number {
  return text
    .replace(/<[^>]+>/g, ' ')
    .split(/\s+/)
    .filter((w) => /[A-Za-z0-9]/.test(w)).length;
}

export function readingMinutes(words: number): number {
  return Math.max(1, Math.round(words / 230));
}

const MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];

/** "December 30, 2026" from a Date or ISO date string (UTC date parts, so builds in any zone agree). */
export function formatDate(d: Date | string): string {
  const date = typeof d === 'string' ? new Date(d) : d;
  return `${MONTHS[date.getUTCMonth()]} ${date.getUTCDate()}, ${date.getUTCFullYear()}`;
}

/** 1535 as "1,535". */
export const formatNumber = (n: number): string => n.toLocaleString('en-US');

/** A length in words: "25 minutes", "1 hour", "1 hour 30 minutes", "2 hours". */
export function lengthInWords(minutes: number): string {
  if (minutes < 60) return `${minutes} ${minutes === 1 ? 'minute' : 'minutes'}`;
  const hours = Math.floor(minutes / 60);
  const rest = minutes % 60;
  const h = `${hours} ${hours === 1 ? 'hour' : 'hours'}`;
  return rest ? `${h} ${rest} ${rest === 1 ? 'minute' : 'minutes'}` : h;
}

/**
 * Time left as the app's own timer writes it: "24:59", "9:05", "1:04:59". It rounds up, so a timer shows
 * its whole length as it starts and reaches 0:00 only when it is really over.
 */
export function clock(totalSeconds: number): string {
  const s = Math.max(0, Math.ceil(totalSeconds));
  const h = Math.floor(s / 3600);
  const m = Math.floor((s % 3600) / 60);
  const sec = s % 60;
  const two = (n: number) => String(n).padStart(2, '0');
  return h > 0 ? `${h}:${two(m)}:${two(sec)}` : `${m}:${two(sec)}`;
}

/** 0.15 as "15%". */
export const percent = (fraction: number): string => `${Math.round(fraction * 100)}%`;

/** Escape text for HTML attributes and content. */
export function escapeHtml(s: string): string {
  return s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
}

/**
 * A tiny inline markup for strings kept as data: escapes HTML, then allows
 * [text](/path-or-https-url), *emphasis* and **strong**. Nothing else.
 */
export function inlineMarkup(s: string): string {
  let out = escapeHtml(s);
  out = out.replace(/\[([^\]]+)\]\((\/[^\s)]*|https:\/\/[^\s)]+|mailto:[^\s)]+)\)/g, (_m, text, href) => {
    const external = href.startsWith('https');
    return `<a href="${href}"${external ? ' rel="noopener"' : ''}>${text}</a>`;
  });
  out = out.replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>');
  out = out.replace(/\*([^*]+)\*/g, '<em>$1</em>');
  return out;
}

/** The same string with its markup taken off, for structured data and descriptions. */
export function plainText(s: string): string {
  return s
    .replace(/\[([^\]]+)\]\([^)]+\)/g, '$1')
    .replace(/\*\*([^*]+)\*\*/g, '$1')
    .replace(/\*([^*]+)\*/g, '$1')
    .replace(/<[^>]+>/g, '');
}
