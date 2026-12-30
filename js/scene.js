// A small stage for animated, interactive drawings. A book defines a scene as
//   { title: {en, fr}, setup(s) { ... } }
// and draws with the helpers below, in a 360 x 240 space that scales to any screen.
//   s.box(x, y, w, h, text, class)  a labelled box; returns { el, x, y, say(text), cls(name, on) }
//   s.line(a, b)                    a wire between two boxes
//   await s.fly(a, b, text, ms)     a parcel that travels from one box to another
//   await s.wait(ms)
//   s.say({en, fr})                 the caption under the stage
//   s.button({en, fr}, fn)          a control; disabled while its own animation runs
class SceneGone extends Error {}
function scene(el, def) {
  el.className = 'scene';
  el.innerHTML = `<svg viewBox="0 0 360 240" role="img" aria-label="${esc(tr(def.title))}"><g></g><g></g></svg>
    <p class="caption" aria-live="polite"></p><div class="controls"></div>`;
  const NS = 'http://www.w3.org/2000/svg';
  const [wires, things] = el.querySelectorAll('g');
  const alive = () => { if (!el.isConnected) throw new SceneGone(); };
  const make = (parent, tag, attrs) => {
    const n = document.createElementNS(NS, tag);
    for (const k in attrs) n.setAttribute(k, attrs[k]);
    return parent.appendChild(n);
  };
  const s = {
    box(x, y, w, h, text, cls = '') {
      const g = make(things, 'g', { class: `box ${cls}` });
      make(g, 'rect', { x, y, width: w, height: h, rx: 6 });
      const label = make(g, 'text', { x: x + w / 2, y: y + h / 2 });
      const say = v => {
        const lines = String(tr(v)).split('\n');
        label.replaceChildren();
        lines.forEach((ln, i) => {
          const sp = make(label, 'tspan', { x: x + w / 2, dy: i ? 15 : -(lines.length - 1) * 7.5 });
          sp.textContent = ln;
        });
      };
      say(text);
      return { el: g, x: x + w / 2, y: y + h / 2, say, cls: (c, on) => g.classList.toggle(c, on) };
    },
    line: (a, b) => make(wires, 'line', { x1: a.x, y1: a.y, x2: b.x, y2: b.y }),
    async fly(a, b, text, ms = 900) {
      alive();
      const p = s.box(-30, -12, 60, 24, text, 'parcel');
      const at = o => `translate(${o.x}px,${o.y}px)`;
      p.el.style.transform = at(a);
      const anim = p.el.animate([{ transform: at(a) }, { transform: at(b) }],
        { duration: calm() ? 1 : ms, easing: 'ease-in-out', fill: 'forwards' });
      await anim.finished.catch(() => {});
      p.el.remove();
      alive();
    },
    async wait(ms) { await new Promise(r => setTimeout(r, calm() ? 0 : ms)); alive(); },
    say(v) { el.querySelector('.caption').innerHTML = rich(tr(v)); },
    button(v, fn) {
      const b = el.querySelector('.controls').appendChild(document.createElement('button'));
      b.type = 'button';
      b.textContent = tr(v);
      b.onclick = async () => {
        b.disabled = true;
        // Leaving the page mid-animation just stops it
        try { await fn(); } catch (e) { if (!(e instanceof SceneGone)) throw e; } finally { b.disabled = false; }
      };
      return b;
    },
  };
  def.setup(s);
}
