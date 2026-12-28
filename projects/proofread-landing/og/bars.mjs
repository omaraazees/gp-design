// Runs in the browser: every line of text under `root` becomes a bar in its own color, so one picture works in every language.
export const bars = (root, layer = document.body) => {
  const walk = document.createTreeWalker(root, NodeFilter.SHOW_TEXT), found = [];
  while (walk.nextNode()) {
    const el = walk.currentNode.parentElement, style = getComputedStyle(el);
    if (!walk.currentNode.data.trim() || style.visibility === "hidden" || el.closest("script, style, .sr-only, [hidden]")) continue;
    const range = document.createRange(); range.selectNodeContents(walk.currentNode);
    const [r, g, b] = style.color.match(/[\d.]+/g).map(Number), strong = +style.fontWeight >= 600 || Math.max(r, g, b) - Math.min(r, g, b) > 90 || r + g + b > 700;
    for (const q of range.getClientRects()) if (q.width > 3 && q.height > 3) found.push([q, el.closest("[data-e], .mk") ? "rgb(226 60 60)" : style.color, el.closest("[data-e], .mk") ? 0.75 : strong ? 0.8 : q.height > 28 ? 0.6 : 0.3]);
  }
  root.querySelectorAll("*").forEach((el) => { el.style.setProperty("-webkit-text-fill-color", "transparent"); el.style.textDecorationColor = "transparent"; });
  for (const [q, color, opacity] of found) {
    const bar = document.createElement("i"), h = Math.min(q.height * 0.46, 18);
    bar.style.cssText = `position:absolute;z-index:9;left:${q.left + 1}px;top:${q.top + (q.height - h) / 2}px;width:${q.width - 2}px;height:${h}px;border-radius:${Math.min(h / 2, 5)}px;background:${color};opacity:${opacity}`;
    layer.append(bar);
  }
};
