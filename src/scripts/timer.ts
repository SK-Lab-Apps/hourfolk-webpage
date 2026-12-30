/**
 * timer.ts — the focus timer in the browser (src/components/Timer.astro).
 *
 * It counts from the moment it will end, never by ticking: a tab in the
 * background is woken rarely, and a timer that counted its wake-ups would run
 * slow. Whenever it is asked, the time left is that moment minus now. The
 * ticks only say when to look; they come from a worker where there is one,
 * because a worker's clock is not slowed the way a hidden page's is.
 *
 * The time left is also in the tab's title. Space starts and pauses, R resets.
 * Nothing is stored and nothing is sent: the one thing fetched is the chime,
 * from this site, and only once the visitor has asked for sound.
 *
 * What a session would have earned in the app is read from the markup, where
 * the build put the app's own figures; this file knows none of the rule.
 */
type Phase = 'idle' | 'running' | 'paused' | 'done';

const MINUTE = 60_000;
const two = (n: number) => String(n).padStart(2, '0');

/** Time left as the app's timer writes it: "24:59", "9:05", "1:04:59". Rounds up. */
function clock(ms: number): string {
  const s = Math.max(0, Math.ceil(ms / 1000));
  const h = Math.floor(s / 3600);
  const m = Math.floor((s % 3600) / 60);
  return h > 0 ? `${h}:${two(m)}:${two(s % 60)}` : `${m}:${two(s % 60)}`;
}

/** "25 minutes", "1 hour 30 minutes". */
function inWords(minutes: number): string {
  const h = Math.floor(minutes / 60);
  const m = minutes % 60;
  const hours = h ? `${h} ${h === 1 ? 'hour' : 'hours'}` : '';
  const mins = m || !h ? `${m} ${m === 1 ? 'minute' : 'minutes'}` : '';
  return [hours, mins].filter(Boolean).join(' ');
}

function run(root: HTMLElement): void {
  const find = <T extends Element>(selector: string): T => {
    const found = root.querySelector<T>(selector);
    if (!found) throw new Error(`timer: ${selector} is missing from the page`);
    return found;
  };
  const time = find<HTMLElement>('[data-time]');
  const state = find<HTMLElement>('[data-state]');
  const says = find<HTMLElement>('[data-says]');
  const go = find<HTMLButtonElement>('[data-go]');
  const reset = find<HTMLButtonElement>('[data-reset]');
  const sound = find<HTMLButtonElement>('[data-sound]');
  const done = find<HTMLElement>('[data-done]');
  const again = find<HTMLButtonElement>('[data-again]');
  const lantern = find<SVGElement>('[data-lantern]');
  const radios = Array.from(root.querySelectorAll<HTMLInputElement>('input[name="length"]'));
  const other = root.querySelector<HTMLInputElement>('input[name="other"]');

  const pays = JSON.parse(root.dataset.pays ?? '{}') as Record<string, [number, number]>;
  const least = Number(root.dataset.min);
  const most = Number(root.dataset.max);
  /** As in the app: the lantern's light grows until this far into a session. */
  const fullAt = Number(root.dataset.fullAt) * MINUTE;
  const opensOn = Number(root.dataset.minutes);
  const pageTitle = document.title;
  const startLabel = go.getAttribute('aria-label') ?? '';
  const startText = go.textContent ?? '';

  let minutes = opensOn;
  let phase: Phase = 'idle';
  /** While running: the moment it ends. */
  let endAt = 0;
  /** While paused: what was left when it was. */
  let left = minutes * MINUTE;

  const total = () => minutes * MINUTE;
  const remaining = () => (phase === 'running' ? Math.max(0, endAt - Date.now()) : phase === 'paused' ? left : phase === 'done' ? 0 : total());

  // ── what is on the page ──────────────────────────────────────────────────────
  let shown = '';
  let lightShown = -1;
  function paint(): void {
    const ms = remaining();
    if (phase === 'running' && ms <= 0) {
      finish();
      return;
    }
    const text = clock(ms);
    if (text !== shown) {
      const cells = time.children;
      if (cells.length !== text.length) {
        time.replaceChildren(
          ...text.split('').map((cell) => {
            const span = document.createElement('span');
            span.className = cell === ':' ? 'colon' : 'digit';
            span.setAttribute('aria-hidden', 'true');
            span.textContent = cell;
            return span;
          }),
        );
      } else {
        for (let i = 0; i < text.length; i++) if (cells[i]!.textContent !== text[i]) cells[i]!.textContent = text[i]!;
      }
      // For a screen reader that is asked: whole minutes, so the name does not change every second.
      const minutesLeft = Math.ceil(ms / MINUTE);
      time.setAttribute('aria-label', phase === 'done' ? 'No time left' : `${inWords(minutesLeft)} left`);
      shown = text;
      document.title = phase === 'running' ? `${text} · ${pageTitle}` : phase === 'paused' ? `Paused ${text} · ${pageTitle}` : phase === 'done' ? `Done · ${pageTitle}` : pageTitle;
    }
    const light = phase === 'idle' ? 0 : Math.min(1, (total() - ms) / fullAt);
    if (Math.abs(light - lightShown) >= 0.004) {
      lantern.style.setProperty('--light', light.toFixed(3));
      lightShown = light;
    }
  }

  function show(next: Phase): void {
    phase = next;
    root.dataset.phase = next;
    lantern.classList.toggle('is-lit', next !== 'idle');
    lantern.classList.toggle('is-flickering', next === 'running');
    go.hidden = next === 'done';
    reset.hidden = next === 'idle';
    go.textContent = next === 'running' ? 'Pause' : next === 'paused' ? 'Resume' : startText;
    if (next === 'idle') go.setAttribute('aria-label', startLabel);
    else go.removeAttribute('aria-label');
    state.textContent = next === 'running' ? 'The lantern is lit' : next === 'paused' ? 'Paused' : next === 'done' ? 'Done' : inWords(minutes);
    done.hidden = next !== 'done';
    // The length cannot be changed under a running timer.
    for (const input of [...radios, ...(other ? [other] : [])]) input.disabled = next === 'running' || next === 'paused';
    shown = '';
    paint();
  }

  // ── the ticks ────────────────────────────────────────────────────────────────
  let worker: Worker | null = null;
  let interval: ReturnType<typeof setInterval> | undefined;
  try {
    worker = new Worker(new URL('./timer-tick.ts', import.meta.url), { type: 'module' });
    worker.onmessage = paint;
    worker.onerror = () => {
      worker = null;
    };
  } catch {
    worker = null;
  }
  function tick(on: boolean): void {
    worker?.postMessage(on);
    // Kept beside the worker: if the worker never starts, this still looks four times a second.
    clearInterval(interval);
    interval = on ? setInterval(paint, 250) : undefined;
  }
  document.addEventListener('visibilitychange', paint);

  // ── the chime: off until asked for, and rung by the audio clock, which a hidden page does not slow ──
  let audio: AudioContext | null = null;
  let chime: AudioBuffer | null = null;
  let waiting: AudioBufferSourceNode | null = null;
  let wantsSound = false;

  function ring(when = 0): AudioBufferSourceNode | null {
    if (!audio || !chime) return null;
    const source = audio.createBufferSource();
    const gain = audio.createGain();
    gain.gain.value = 0.7;
    source.buffer = chime;
    source.connect(gain).connect(audio.destination);
    source.start(when);
    return source;
  }
  function unschedule(): void {
    try {
      waiting?.stop();
    } catch {
      // it had already rung
    }
    waiting = null;
  }
  /** Sets the chime for the moment the timer ends, or takes it back. */
  function schedule(): void {
    unschedule();
    if (wantsSound && phase === 'running' && audio) waiting = ring(audio.currentTime + remaining() / 1000);
  }
  async function turnSound(on: boolean): Promise<void> {
    wantsSound = on;
    sound.setAttribute('aria-pressed', String(on));
    sound.textContent = `Sound at the end: ${on ? 'on' : 'off'}`;
    if (!on) {
      unschedule();
      return;
    }
    try {
      audio ??= new AudioContext();
      await audio.resume();
      if (!chime) chime = await audio.decodeAudioData(await (await fetch(root.dataset.chime ?? '/sounds/chime.wav')).arrayBuffer());
      // Once, now, so the visitor hears what it will be and how loud.
      if (wantsSound) ring();
      schedule();
    } catch {
      wantsSound = false;
      sound.setAttribute('aria-pressed', 'false');
      sound.textContent = 'Sound at the end: not available';
    }
  }

  // ── what a visitor can do ────────────────────────────────────────────────────
  function begin(): void {
    endAt = Date.now() + (phase === 'paused' ? left : total());
    show('running');
    tick(true);
    schedule();
    says.textContent = `${inWords(Math.ceil(remaining() / MINUTE))} left. The lantern is lit.`;
  }
  function pause(): void {
    left = remaining();
    show('paused');
    tick(false);
    unschedule();
    says.textContent = 'Paused.';
  }
  function finish(): void {
    tick(false);
    const earned = pays[String(minutes)];
    if (earned) {
      find<HTMLElement>('[data-done-length]').textContent = inWords(minutes);
      find<HTMLElement>('[data-done-least]').textContent = earned[0].toLocaleString('en-US');
      find<HTMLElement>('[data-done-most]').textContent = earned[1].toLocaleString('en-US');
    }
    show('done');
    // If the browser put the sound to sleep while the page was hidden, wake it: the chime rings on waking.
    if (wantsSound && audio && audio.state !== 'running') void audio.resume();
    waiting = null;
    says.textContent = `${inWords(minutes)} done. The lantern burned to the end.`;
  }
  function clear(): void {
    tick(false);
    unschedule();
    left = total();
    show('idle');
    says.textContent = 'Reset.';
  }
  function toggle(): void {
    if (phase === 'running') pause();
    else if (phase === 'done') {
      clear();
      begin();
    } else begin();
  }

  /** A new length, if it is one a session can be. Only while nothing is running. */
  function choose(value: number, from: 'chip' | 'box' | 'address'): boolean {
    if (!Number.isInteger(value) || value < least || value > most || !(String(value) in pays)) return false;
    if (phase === 'running' || phase === 'paused') return false;
    minutes = value;
    left = total();
    for (const radio of radios) radio.checked = Number(radio.value) === value;
    if (other && from !== 'box') other.value = radios.some((radio) => radio.checked) ? '' : String(value);
    root.setAttribute('aria-label', `${inWords(value)} focus timer`);
    // Kept in the address, so that a bookmark keeps the length without anything being stored.
    if (from !== 'address') history.replaceState(null, '', value === opensOn ? location.pathname : `${location.pathname}?m=${value}`);
    show('idle');
    return true;
  }

  go.addEventListener('click', toggle);
  reset.addEventListener('click', clear);
  again.addEventListener('click', () => {
    clear();
    begin();
    go.focus();
  });
  sound.addEventListener('click', () => void turnSound(!wantsSound));
  for (const radio of radios) radio.addEventListener('change', () => choose(Number(radio.value), 'chip'));
  if (other) {
    const take = () => {
      if (other.value === '') return;
      const ok = choose(Number(other.value), 'box');
      other.setAttribute('aria-invalid', String(!ok));
    };
    other.addEventListener('change', take);
    other.addEventListener('keydown', (event) => {
      if (event.key === 'Enter') take();
    });
  }

  document.addEventListener('keydown', (event) => {
    if (event.defaultPrevented || event.altKey || event.ctrlKey || event.metaKey) return;
    // A key pressed on a button, a link or a field belongs to it.
    const on = event.target instanceof Element ? event.target.closest('button, a, input, select, textarea, summary, [contenteditable="true"]') : null;
    if (on) return;
    if (event.key === ' ' || event.code === 'Space') {
      event.preventDefault();
      toggle();
    } else if ((event.key === 'r' || event.key === 'R') && !event.shiftKey && phase !== 'idle') {
      clear();
    }
  });

  if (radios.length) {
    const asked = Number(new URLSearchParams(location.search).get('m'));
    if (asked) choose(asked, 'address');
  }
  show('idle');
}

const root = document.querySelector<HTMLElement>('[data-timer]');
if (root) run(root);
