import type { Box, Shot } from "./camera";

/**
 * Moves the whole page as if it were one picture. A transform on <body> would
 * make fixed elements jump, so while it lasts they are held where they were.
 */
export class Page {
  private pinned: { el: HTMLElement; style: string | null }[] = [];
  private saved: { body: string | null; root: string | null } | null = null;
  private origin = { x: 0, y: 0 };
  /** The whole document as it lies on screen before it moves. <body> alone leaves out its margins. */
  sheet: Box = { x: 0, y: 0, w: 0, h: 0 };
  private lens: { meta: HTMLMetaElement; content: string } | null = null;

  /** Phones zoom out to fit whatever is wider than the screen. In flight that would shift everything, so it waits. */
  async steady() {
    const meta = document.querySelector<HTMLMetaElement>("meta[name=viewport]");
    if (!meta || this.lens || /minimum-scale/.test(meta.content)) return;
    this.lens = { meta, content: meta.content };
    meta.content += ", minimum-scale=1";
    // Measuring only makes sense once the browser has laid the page out again.
    await new Promise<void>(done => requestAnimationFrame(() => requestAnimationFrame(() => done())));
  }

  hold() {
    const { body, documentElement: root } = document;
    if (this.saved) return;
    this.saved = { body: body.getAttribute("style"), root: root.getAttribute("style") };
    this.sheet = { x: -scrollX, y: -scrollY, w: Math.max(root.scrollWidth, root.clientWidth), h: Math.max(root.scrollHeight, root.clientHeight) };
    const scrollbar = innerWidth > root.clientWidth;
    const fixed = [...body.querySelectorAll<HTMLElement>("*")].filter(el => getComputedStyle(el).position === "fixed");
    const before = fixed.map(el => el.getBoundingClientRect());

    // Growing must not give the page scrollbars, nor take away the one it has.
    root.style.overflow = "hidden";
    if (scrollbar) root.style.scrollbarGutter = "stable";
    body.style.transition = body.style.animation = "none";
    body.style.transformOrigin = "0 0";
    body.style.willChange = "transform";
    body.style.transform = "translate(0,0)";

    const at = body.getBoundingClientRect();
    this.origin = { x: at.left, y: at.top };
    fixed.forEach((el, i) => {
      const was = before[i];
      if (!was.width || !was.height) return;
      this.pinned.push({ el, style: el.getAttribute("style") });
      Object.assign(el.style, { boxSizing: "border-box", width: `${was.width}px`, height: `${was.height}px`, maxWidth: "none", maxHeight: "none", transition: "none" });
      const now = el.getBoundingClientRect();
      const dx = was.left - now.left, dy = was.top - now.top;
      if (Math.abs(dx) > 0.5 || Math.abs(dy) > 0.5) {
        const [x = "0px", y = "0px"] = getComputedStyle(el).translate.replace("none", "0px 0px").split(" ");
        el.style.translate = `${parseFloat(x) + dx}px ${parseFloat(y) + dy}px`;
      }
    });
  }

  move({ scale, x, y }: Shot) {
    const { x: ox, y: oy } = this.origin;
    document.body.style.transform = `translate(${x + ox * scale - ox}px, ${y + oy * scale - oy}px) scale(${scale})`;
  }

  release() {
    if (!this.saved) return;
    const put = (el: HTMLElement, style: string | null) => (style === null ? el.removeAttribute("style") : el.setAttribute("style", style));
    for (const { el, style } of this.pinned) put(el, style);
    put(document.body, this.saved.body);
    put(document.documentElement, this.saved.root);
    if (this.lens) this.lens.meta.content = this.lens.content;
    this.lens = null;
    this.pinned = [];
    this.saved = null;
  }
}
