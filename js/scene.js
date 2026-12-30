// A small stage for animated, interactive drawings. A book defines a scene as
//   { title: {en, fr}, setup(s) { ... } }
// and draws with the helpers below, in a 360 x 240 space that scales to any screen.
// Every text can be a string or {en, fr}; "\n" starts a new line.
//
//   s.box(x, y, w, h, text, class)   a labelled box
//   s.db(x, y, w, h, text, class)    a database (cylinder)
//   s.user(x, y, text, class)        a person, about 40 wide and 50 high, name underneath
//   s.text(x, y, text, class)        a loose label, centred on x, y
//   s.bar(x, base, w, h, text)       a chart bar standing on "base", with set(height, text)
//     All return a thing: { x, y (its centre), say(text), cls(name, on), move(x, y, ms), remove() }
//     Useful classes: on (accent colour), good (green edge), bad (red edge), off (faded)
//   s.line(a, b)                     a wire between two things; returns the SVG line
//   await s.fly(a, b, text, ms)      a parcel that travels from one thing to another
//   await s.wait(ms)
//   s.say({en, fr})                  the caption under the stage
//   s.button({en, fr}, fn)           a control, disabled while its own animation runs
//   s.range({en, fr}, min, max, value, fn)   a slider; calls fn(value) now and on change
//   s.steps([{ say, run }])          a story told one tap at a time; run may be async
class SceneGone extends Error {}
function scene(el, def) {
  el.className = 'scene';
  el.innerHTML = `<svg viewBox="0 0 360 240" role="img" aria-label="${esc(tr(def.title))}"><g></g><g></g></svg>
    <p class="caption" aria-live="polite"></p><div class="controls"></div>`;
  const NS = 'http://www.w3.org/2000/svg';
  const [wires, things] = el.querySelectorAll('g');
  const controls = el.querySelector('.controls');
  const alive = () => { if (!things.isConnected) throw new SceneGone(); };
  const make = (parent, tag, attrs) => {
    const n = document.createElementNS(NS, tag);
    for (const k in attrs) n.setAttribute(k, attrs[k]);
    return parent.appendChild(n);
  };
  const thing = (g, x, y, tx, ty) => {
    const label = make(g, 'text', { x: tx, y: ty });
    let dx = 0, dy = 0;
    const o = {
      el: g, x, y,
      say(v) {
        const lines = String(tr(v)).split('\n');
        label.replaceChildren();
        lines.forEach((ln, i) => {
          make(label, 'tspan', { x: tx, dy: i ? 15 : -(lines.length - 1) * 7.5 }).textContent = ln;
        });
        return o;
      },
      cls(c, on = true) { g.classList.toggle(c, on); return o; },
      async move(nx, ny, ms = 700) {
        alive();
        const from = `translate(${dx}px,${dy}px)`;
        dx += nx - o.x; dy += ny - o.y; o.x = nx; o.y = ny;
        const to = `translate(${dx}px,${dy}px)`;
        g.style.transform = to;
        await g.animate([{ transform: from }, { transform: to }], { duration: calm() ? 1 : ms, easing: 'ease-in-out' }).finished.catch(() => {});
        alive();
      },
      remove() { g.remove(); },
    };
    return o;
  };
  const group = cls => make(things, 'g', { class: `box ${cls}` });
  // Leaving the page mid-animation just stops it
  const quietly = async fn => { try { await fn(); } catch (e) { if (!(e instanceof SceneGone)) throw e; } };
  const s = {
    box(x, y, w, h, text = '', cls = '') {
      const g = group(cls);
      make(g, 'rect', { x, y, width: w, height: h, rx: 6 });
      return thing(g, x + w / 2, y + h / 2, x + w / 2, y + h / 2).say(text);
    },
    db(x, y, w, h, text = '', cls = '') {
      const g = group(cls), r = Math.min(9, h / 5), a = w / 2;
      make(g, 'path', { d: `M${x} ${y + r}a${a} ${r} 0 0 1 ${w} 0v${h - 2 * r}a${a} ${r} 0 0 1 ${-w} 0z` });
      make(g, 'path', { class: 'rim', d: `M${x} ${y + r}a${a} ${r} 0 0 0 ${w} 0` });
      return thing(g, x + a, y + h / 2, x + a, y + h / 2 + r / 2 + 2).say(text);
    },
    user(x, y, text = '', cls = '') {
      const g = group('user ' + cls);
      make(g, 'path', { d: `M${x} ${y + 34}c0 -22 34 -22 34 0z` });
      make(g, 'circle', { cx: x + 17, cy: y + 9, r: 8 });
      return thing(g, x + 17, y + 18, x + 17, y + 44).say(text);
    },
    text: (x, y, text, cls = '') => thing(group('plain ' + cls), x, y, x, y).say(text),
    bar(x, base, w, h, text = '', cls = '') {
      const g = group('bar ' + cls);
      const r = make(g, 'rect', { x, y: base - h, width: w, height: h });
      const o = thing(g, x + w / 2, base, x + w / 2, base + 12).say(text);
      o.set = (nh, v) => { r.setAttribute('y', base - nh); r.setAttribute('height', Math.max(0, nh)); if (v !== undefined) o.say(v); return o; };
      return o;
    },
    line: (a, b) => make(wires, 'line', { x1: a.x, y1: a.y, x2: b.x, y2: b.y }),
    async fly(a, b, text = '', ms = 900) {
      alive();
      const w = Math.max(24, String(tr(text)).length * 7 + 16);
      const p = s.box(a.x - w / 2, a.y - 12, w, 24, text, 'parcel');
      await p.move(b.x, b.y, ms);
      p.remove();
    },
    async wait(ms) { await new Promise(r => setTimeout(r, calm() ? 0 : ms)); alive(); },
    say(v) { el.querySelector('.caption').innerHTML = rich(tr(v)); },
    button(v, fn) {
      const b = controls.appendChild(document.createElement('button'));
      b.type = 'button';
      b.textContent = tr(v);
      b.onclick = async () => { b.disabled = true; try { await quietly(fn); } finally { b.disabled = false; } };
      return b;
    },
    range(v, min, max, value, fn) {
      const l = controls.appendChild(document.createElement('label'));
      l.innerHTML = `${esc(tr(v))} <input type="range" min="${min}" max="${max}" value="${value}">`;
      const i = l.querySelector('input');
      i.oninput = () => fn(+i.value);
      fn(value);
      return i;
    },
    steps(list) {
      let n = 0;
      const show = async () => { s.say(list[n].say); if (list[n].run) await list[n].run(); };
      const count = document.createElement('span');
      const b = s.button(UI.step[L()], async () => {
        if (++n === list.length) return scene(el, def);
        label();
        await show();
      });
      const label = () => {
        count.textContent = `${n + 1} / ${list.length}`;
        b.textContent = t(n === list.length - 1 ? 'restart' : 'step');
      };
      controls.append(count);
      label();
      b.disabled = true;
      quietly(show).finally(() => { b.disabled = false; });
    },
  };
  def.setup(s);
}
