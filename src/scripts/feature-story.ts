// Scroll-scrubbed feature story (desktop). Scroll progress through the pinned section maps to a
// float step index: each step holds, then the next screen slides up inside the device frame while
// the camera moves between chapter poses. Writes transforms only.
// BaseLayout sets .js-story before first paint (skipped for reduced motion); without it the CSS
// shows plain rows.

export interface Pose {
  ry: number;
  rx: number;
  // Ignored on the last step: it never holds before a following swap.
  zoom?: { x: number; y: number; scale: number };
}

const DESKTOP = "(min-width: 1000px)";
const HOLD = 0.5;
// Text flips past these swap points, so small scroll jitter around the midpoint doesn't flicker.
const FLIP_FORWARD = 0.6;
const FLIP_BACK = 0.4;
const OUTGOING_SHIFT = -20;
// Visuals trail the scroll with this time constant, so fast flicks still play as smooth transitions.
const DAMPING_MS = 240;
const SETTLED = 0.0005;

const clamp01 = (v: number) => Math.min(1, Math.max(0, v));
const ease = (v: number) => v * v * (3 - 2 * v);
const ramp = (v: number, start: number, length: number) => ease(clamp01((v - start) / length));
const lerp = (a: number, b: number, t: number) => a + (b - a) * t;

const indexed = (els: HTMLElement[]) => els.map((el) => ({ el, index: Number(el.dataset.index) }));

export function initFeatureStory(story: HTMLElement) {
  const root = document.documentElement;
  root.dataset.storyReady = "true";
  if (!root.classList.contains("js-story")) return;

  const poses: Pose[] = JSON.parse(story.dataset.poses ?? "[]");
  const device = story.querySelector<HTMLElement>("[data-device]");
  const pin = story.querySelector<HTMLElement>("[data-pin]");
  const screens = [...story.querySelectorAll<HTMLElement>("[data-screen]")];
  const callouts = indexed([...story.querySelectorAll<HTMLElement>("[data-callout]")]);
  const labelled = indexed([...story.querySelectorAll<HTMLElement>("[data-step], [data-step-dot]")]);
  const count = poses.length;
  if (!device || !pin || count < 2 || screens.length !== count) return;

  const desktop = window.matchMedia(DESKTOP);
  const screenTransforms: string[] = screens.map(() => "");
  let deviceTransform = "";
  let storyTop = 0;
  let stickyTop = 0;
  let track = 0;
  let visible = false;
  let active = -1;
  let frame = 0;
  let shown = -1;
  let lastTime = 0;

  const measure = () => {
    stickyTop = parseFloat(getComputedStyle(pin).top) || 0;
    storyTop = story.getBoundingClientRect().top + window.scrollY;
    track = story.offsetHeight - pin.offsetHeight;
  };

  const setActive = (next: number) => {
    if (next === active) return;
    active = next;
    for (const { el, index } of labelled) {
      el.dataset.state = index < active ? "past" : index === active ? "active" : "next";
    }
  };

  const setScreen = (i: number, transform: string) => {
    if (screenTransforms[i] === transform) return;
    screenTransforms[i] = transform;
    const el = screens[i];
    el.style.transform = transform;
    el.style.visibility = transform ? "visible" : "hidden";
  };

  const render = (time: number) => {
    frame = 0;
    if (!desktop.matches) return;

    const travelled = window.scrollY + stickyTop - storyTop;
    const target = track > 0 ? clamp01(travelled / track) * (count - 1) : 0;
    const dt = lastTime ? Math.min(time - lastTime, 64) : 0;
    lastTime = time;
    shown = shown < 0 ? target : shown + (target - shown) * (1 - Math.exp(-dt / DAMPING_MS));
    if (Math.abs(target - shown) < SETTLED) shown = target;
    else frame = requestAnimationFrame(render);
    if (shown === target) lastTime = 0;

    const position = shown;
    const step = Math.min(Math.floor(position), count - 2);
    const local = position - step;
    const swap = ramp(local, HOLD, 1 - HOLD);

    if (active < step || active > step + 1) setActive(swap < 0.5 ? step : step + 1);
    else if (active === step && swap > FLIP_FORWARD) setActive(step + 1);
    else if (active === step + 1 && swap < FLIP_BACK) setActive(step);

    screens.forEach((_, i) => {
      if (i === step) setScreen(i, `translateY(${(swap * OUTGOING_SHIFT).toFixed(2)}%)`);
      else if (i === step + 1 && swap > 0) setScreen(i, `translateY(${((1 - swap) * 100).toFixed(2)}%)`);
      else setScreen(i, "");
    });

    // Push in on the step's focus point while it holds, and out again before the swap.
    const zoom = poses[step].zoom;
    const push = zoom ? ramp(local, 0.04, 0.14) * (1 - ramp(local, 0.32, 0.14)) : 0;
    for (const { el, index } of callouts) el.toggleAttribute("data-shown", index === step && push > 0.6);

    const from = poses[step];
    const to = poses[step + 1];
    const flatten = 1 - push;
    const ry = lerp(from.ry, to.ry, swap) * flatten;
    const rx = lerp(from.rx, to.rx, swap) * flatten;
    const scale = zoom ? 1 + (zoom.scale - 1) * push : 1;
    const tx = zoom ? -(zoom.x - 0.5) * scale * 100 * push : 0;
    const ty = zoom ? -(zoom.y - 0.5) * scale * 100 * push : 0;
    const transform = `translate(${tx.toFixed(2)}%, ${ty.toFixed(2)}%) rotateY(${ry.toFixed(2)}deg) rotateX(${rx.toFixed(2)}deg) scale(${scale.toFixed(3)})`;
    if (transform !== deviceTransform) {
      deviceTransform = transform;
      device.style.transform = transform;
    }
  };

  const schedule = () => {
    if (!frame) frame = requestAnimationFrame(render);
  };

  const onScroll = () => {
    if (visible) schedule();
  };

  const remeasure = () => {
    measure();
    schedule();
  };

  measure();
  visible = true;
  render(performance.now());

  new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    remeasure();
  }).observe(story);
  new ResizeObserver(remeasure).observe(story);
  window.addEventListener("scroll", onScroll, { passive: true });
  window.addEventListener("resize", remeasure);
  desktop.addEventListener("change", remeasure);
}
