/**
 * Portico for plain HTML: one script in <head>, two attributes.
 *
 *   data-portico="stars"   this element is a door and shows that world. If it is
 *                          a link, or sits inside one, following it flies through.
 *   data-through="#door"   this link flies through another element.
 */
import { open, resume, travel, worlds } from "./index";

void resume();

const setUp = (root: ParentNode) => {
  for (const el of root.querySelectorAll("[data-portico]")) {
    if (el.hasAttribute("data-portico-on")) continue;
    el.setAttribute("data-portico-on", "");
    open(el, el.getAttribute("data-portico") || "stars");
  }
};
const start = () => {
  setUp(document);
  new MutationObserver(changes => { if (changes.some(c => c.addedNodes.length)) setUp(document); }).observe(document.body, { childList: true, subtree: true });
};
document.readyState === "loading" ? document.addEventListener("DOMContentLoaded", start) : start();

const find = (event: Event) => {
  const link = (event.target as Element | null)?.closest?.<HTMLAnchorElement>("a[href]");
  if (!link) return null;
  const through = link.dataset.through;
  const door = through ? document.querySelector(through) : link.matches("[data-portico]") ? link : link.querySelector("[data-portico]") ?? link.closest("[data-portico]");
  return through !== undefined || door ? { link, door } : null;
};

addEventListener("click", event => {
  const found = find(event);
  if (!found || event.defaultPrevented || event.button || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
  const { link, door } = found;
  if ((link.target && link.target !== "_self") || link.hasAttribute("download") || new URL(link.href).origin !== location.origin) return;
  event.preventDefault();
  void travel({ door, world: link.dataset.world || door?.getAttribute("data-portico") || undefined, to: link.href });
});

// The next page starts loading as soon as someone shows interest in its door.
const asked = new Set<string>();
const prefetch = (event: Event) => {
  const href = find(event)?.link.href;
  if (!href || asked.has(href) || new URL(href).origin !== location.origin) return;
  asked.add(href);
  document.head.append(Object.assign(document.createElement("link"), { rel: "prefetch", href }));
};
for (const kind of ["pointerover", "touchstart", "focusin"]) addEventListener(kind, prefetch, { passive: true });

export { open, resume, travel, worlds };
