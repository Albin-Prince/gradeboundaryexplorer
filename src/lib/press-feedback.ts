/**
 * Shared tactile press feedback for every button on the site.
 *
 * One delegated pointer/keyboard listener marks the pressed element with
 * `data-pressed="true"` on pointer down and swaps it for
 * `data-pressed-release="true"` on release. `src/styles.css` owns the visuals
 * (instant press, spring back, reduced-motion fallback), so no component needs
 * its own keyframes or state.
 */

const PRESSABLE = "button, [role='button'], .btn, .pressable";

let installed = false;
let pressed: HTMLElement | null = null;
let activePointer: number | null = null;
let keyboardPress = false;
const releaseTimers = new WeakMap<HTMLElement, number>();

function findPressable(target: EventTarget | null): HTMLElement | null {
  if (!(target instanceof Element)) return null;
  const found = target.closest(PRESSABLE);
  if (!(found instanceof HTMLElement)) return null;
  if (found.matches(":disabled, [aria-disabled='true'], [data-no-press]")) return null;
  return found;
}

function removeReleaseState(el: HTMLElement) {
  const timer = releaseTimers.get(el);
  if (timer !== undefined) {
    window.clearTimeout(timer);
    releaseTimers.delete(el);
  }
  el.removeAttribute("data-pressed-release");
}

function press(el: HTMLElement) {
  if (pressed && pressed !== el) release(false);
  removeReleaseState(el);
  pressed = el;
  el.setAttribute("data-pressed", "true");
}

function release(animate = true) {
  const el = pressed;
  if (!el) return;
  pressed = null;
  activePointer = null;
  keyboardPress = false;
  el.removeAttribute("data-pressed");
  if (!animate) return;
  removeReleaseState(el);
  el.setAttribute("data-pressed-release", "true");
  const finish = () => {
    el.removeEventListener("animationend", onAnimationEnd);
    removeReleaseState(el);
  };
  const onAnimationEnd = (event: AnimationEvent) => {
    if (event.target !== el) return;
    finish();
  };
  el.addEventListener("animationend", onAnimationEnd);
  // Fallback for reduced motion (no animation) or a detached element.
  releaseTimers.set(el, window.setTimeout(finish, 450));
}

function onPointerDown(event: PointerEvent) {
  if (event.pointerType === "mouse" && event.button !== 0) return;
  if (event.pointerType !== "mouse" && !event.isPrimary) return;
  const el = findPressable(event.target);
  if (!el) return;
  activePointer = event.pointerId;
  keyboardPress = false;
  press(el);
}

function onPointerUp(event: PointerEvent) {
  if (activePointer === null || event.pointerId !== activePointer) return;
  release(true);
}

function onPointerMove(event: PointerEvent) {
  if (!pressed || event.pointerId !== activePointer) return;
  const rect = pressed.getBoundingClientRect();
  const inside =
    event.clientX >= rect.left &&
    event.clientX <= rect.right &&
    event.clientY >= rect.top &&
    event.clientY <= rect.bottom;
  if (!inside) release(true);
}

function onPointerCancel(event: PointerEvent) {
  if (activePointer === null || event.pointerId === activePointer) release(true);
}

function onKeyDown(event: KeyboardEvent) {
  if (event.repeat) return;
  if (event.key !== " " && event.key !== "Enter") return;
  const el = findPressable(event.target);
  if (!el) return;
  // Links already activate on Enter; Space would scroll the page.
  if (el.tagName === "A") return;
  keyboardPress = true;
  press(el);
}

function onKeyUp(event: KeyboardEvent) {
  if (!keyboardPress) return;
  if (event.key !== " " && event.key !== "Enter") return;
  release(true);
}

function onWindowBlur() {
  release(true);
}

/** Install the single shared press listener. Safe to call more than once. */
export function installPressFeedback() {
  if (installed || typeof window === "undefined") return;
  installed = true;
  window.addEventListener("pointerdown", onPointerDown, { capture: true, passive: true });
  window.addEventListener("pointerup", onPointerUp, { capture: true, passive: true });
  window.addEventListener("pointercancel", onPointerCancel, { capture: true, passive: true });
  window.addEventListener("pointermove", onPointerMove, { capture: true, passive: true });
  window.addEventListener("keydown", onKeyDown, true);
  window.addEventListener("keyup", onKeyUp, true);
  window.addEventListener("blur", onWindowBlur);
}
