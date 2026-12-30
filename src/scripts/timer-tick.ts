/**
 * timer-tick.ts — a worker that says "look now" four times a second while the
 * timer runs. It keeps no time itself: the page works the time left out from
 * the clock each time it is told to look (src/scripts/timer.ts). It exists
 * because a browser slows a hidden page's own clock far more than a worker's,
 * and the tab's title should still be right when someone glances at it.
 */
let interval: ReturnType<typeof setInterval> | undefined;

self.onmessage = (event: MessageEvent<boolean>) => {
  clearInterval(interval);
  interval = event.data ? setInterval(() => self.postMessage(0), 250) : undefined;
};
