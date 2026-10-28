/**
 * Celebrations. The big moments (a first launch, a milestone passed, a big win) get a
 * short confetti burst from the card; the others a quiet shine (`ShineOnce`). Never twice for the same moment on a
 * device, and nothing at all with Reduce Motion.
 */

const COLORS = ["--apple-pink", "--apple-orange", "--apple-yellow", "--apple-green", "--apple-blue", "--apple-purple"];
const DURATION = 1200;

/** A burst of confetti from an element, about 1.2 s, then gone. */
export function confetti(from: Element) {
  if (typeof window === "undefined" || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  const rect = from.getBoundingClientRect();
  const canvas = document.createElement("canvas");
  const ratio = Math.min(window.devicePixelRatio || 1, 2);
  canvas.width = window.innerWidth * ratio;
  canvas.height = window.innerHeight * ratio;
  canvas.setAttribute("aria-hidden", "true");
  Object.assign(canvas.style, { position: "fixed", inset: "0", width: "100vw", height: "100vh", pointerEvents: "none", zIndex: "300" });
  document.body.append(canvas);
  const context = canvas.getContext("2d");
  if (!context) return canvas.remove();
  context.scale(ratio, ratio);
  const styles = getComputedStyle(document.documentElement);
  const colors = COLORS.map((name) => styles.getPropertyValue(name).trim()).filter(Boolean);
  const pieces = Array.from({ length: 70 }, () => {
    const angle = -Math.PI / 2 + (Math.random() - 0.5) * Math.PI * 0.9;
    const speed = 6 + Math.random() * 7;
    return {
      x: rect.left + rect.width / 2 + (Math.random() - 0.5) * rect.width * 0.5,
      y: rect.top + rect.height * 0.35,
      vx: Math.cos(angle) * speed,
      vy: Math.sin(angle) * speed,
      size: 5 + Math.random() * 5,
      spin: (Math.random() - 0.5) * 0.4,
      turn: Math.random() * Math.PI,
      color: colors[Math.floor(Math.random() * colors.length)] ?? "rgb(255 45 85)",
      round: Math.random() < 0.3,
    };
  });
  const start = performance.now();
  let last = start;
  const frame = (now: number) => {
    // Steps in 60 fps units, so a 120 Hz screen doesn't throw twice as fast.
    const step = Math.min(3, (now - last) / (1000 / 60));
    last = now;
    const progress = (now - start) / DURATION;
    context.clearRect(0, 0, window.innerWidth, window.innerHeight);
    context.globalAlpha = Math.max(0, 1 - Math.max(0, progress - 0.6) / 0.4);
    for (const piece of pieces) {
      piece.vy += 0.32 * step;
      piece.vx *= 0.985 ** step;
      piece.vy *= 0.985 ** step;
      piece.x += piece.vx * step;
      piece.y += piece.vy * step;
      piece.turn += piece.spin * step;
      context.save();
      context.translate(piece.x, piece.y);
      context.rotate(piece.turn);
      context.fillStyle = piece.color;
      if (piece.round) {
        context.beginPath();
        context.arc(0, 0, piece.size / 2.4, 0, Math.PI * 2);
        context.fill();
      } else {
        context.fillRect(-piece.size / 2, -piece.size / 4, piece.size, piece.size / 2);
      }
      context.restore();
    }
    if (progress < 1) requestAnimationFrame(frame);
    else canvas.remove();
  };
  requestAnimationFrame(frame);
}

/** True the first time `key` is asked on this device (a milestone, a first), so a celebration is never repeated. */
export function firstCelebration(key: string): boolean {
  try {
    const name = `alive:celebrated:${key}`;
    if (localStorage.getItem(name)) return false;
    localStorage.setItem(name, "1");
    return true;
  } catch {
    return false;
  }
}

/** The card around what was just pressed (a switch), for a celebration that starts from it. */
export function pressedCard(): Element | null {
  const pressed = typeof document === "undefined" ? null : document.activeElement;
  return pressed instanceof Element ? (pressed.closest("li, .surface-card, section") ?? pressed) : null;
}

