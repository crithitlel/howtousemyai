// Shared by every V3 page. Only the surface under a fine pointer is updated.
const surfaces = [
  ".v2-cell", ".v2-duel", ".v2-primary", ".v2-secitem", "a.v2-panel",
  ".tcard", ".v2-cta", ".lab-primary", ".lab-paths button", ".v2-ctabtn",
  ".dossier-launch", ".match-search button", ".v2-submit"
].join(",");

export function installHighlights() {
  const enabled = matchMedia("(hover:hover) and (pointer:fine) and (prefers-reduced-motion:no-preference)");
  let active: HTMLElement | null = null;
  let frame = 0, x = 0, y = 0;

  function clear() {
    if (frame) cancelAnimationFrame(frame);
    frame = 0;
    if (!active) return;
    active.removeAttribute("data-lit");
    for (const key of ["--mx", "--my", "--pull-x", "--pull-y"]) active.style.removeProperty(key);
    active = null;
  }

  function paint() {
    frame = 0;
    if (!active) return;
    const box = active.getBoundingClientRect();
    const u = x - box.left, v = y - box.top;
    if (u < 0 || v < 0 || u > box.width || v > box.height) return clear();
    active.style.setProperty("--mx", u.toFixed(1)+"px");
    active.style.setProperty("--my", v.toFixed(1)+"px");
    if (active.matches(".v2-cta,.lab-primary")) {
      // Keep the click target stationary and draw only the arrow toward the pointer.
      active.style.setProperty("--pull-x", ((u/box.width-.5)*6).toFixed(1)+"px");
      active.style.setProperty("--pull-y", ((v/box.height-.5)*5).toFixed(1)+"px");
    }
    active.dataset.lit = "";
  }

  function move(e: PointerEvent) {
    if (!enabled.matches || e.pointerType === "touch") return;
    const hit = e.target instanceof Element ? e.target.closest<HTMLElement>(surfaces) : null;
    if (hit !== active) clear();
    active = hit;
    x = e.clientX;
    y = e.clientY;
    if (hit && !frame) frame = requestAnimationFrame(paint);
  }
  document.addEventListener("pointermove", move, {passive:true});
  document.addEventListener("pointerleave", clear);
  window.addEventListener("scroll", clear, {passive:true});
  window.addEventListener("blur", clear);
  enabled.addEventListener("change", clear);
  return () => {
    clear();
    document.removeEventListener("pointermove", move);
    document.removeEventListener("pointerleave", clear);
    window.removeEventListener("scroll", clear);
    window.removeEventListener("blur", clear);
    enabled.removeEventListener("change", clear);
  };
}
