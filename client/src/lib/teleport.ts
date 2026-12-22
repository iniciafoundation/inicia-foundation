/** «Teleport to the next step»: after a choice, the next control appears instantly under the pointer.
 *  Mark the control with data-jump: "submit" (the form's send button), "next" (the block after its
 *  fieldset/block) or "#id". Only the page moves; nothing is ever clicked or sent for the visitor. */
const CONTROL = "button, input:not([type=hidden]):not([tabindex='-1']), select, textarea, a[href]";

function findTarget(origin: HTMLElement, jump: string): HTMLElement | null {
  if (jump === "submit") return origin.closest("form")?.querySelector<HTMLElement>("[type=submit]") ?? null;
  const block = jump.startsWith("#") ? document.querySelector<HTMLElement>(jump)
    : (origin.closest("fieldset, [data-jump-block]")?.nextElementSibling as HTMLElement | null | undefined) ?? null;
  if (!block) return null;
  return block.matches(CONTROL) ? block : block.querySelector<HTMLElement>(CONTROL) ?? block;
}

export function initTeleport() {
  let pointer = { y: 0, at: -Infinity };
  let guard: { el: HTMLElement; until: number } | undefined;

  document.addEventListener("pointerdown", event => { pointer = { y: event.clientY, at: performance.now() }; }, true);
  // A double tap must not press the button that has just arrived under the finger.
  document.addEventListener("click", event => {
    if (guard && performance.now() < guard.until && guard.el.contains(event.target as Node)) { event.preventDefault(); event.stopPropagation(); }
  }, true);

  document.addEventListener("click", event => {
    const origin = (event.target as Element).closest?.<HTMLElement>("[data-jump]");
    // Keyboard users keep their own position.
    if (!origin || performance.now() - pointer.at > 2000) return;
    if (origin instanceof HTMLInputElement && origin.type === "checkbox" && !origin.checked) return;
    const y = pointer.y;
    setTimeout(() => {
      const target = findTarget(origin, origin.dataset.jump!);
      if (!target) return;
      const box = target.getBoundingClientRect();
      const distance = box.top + box.height / 2 - y;
      if (distance < 24) return; // already there, or above: never jump backwards
      window.scrollBy({ top: distance, behavior: "instant" });
      guard = { el: target, until: performance.now() + 400 };
    }, 30);
  });
}
