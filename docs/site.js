'use strict';
const one = selector => document.querySelector(selector);
const all = selector => [...document.querySelectorAll(selector)];
const icon = id => '<svg class="icon" aria-hidden="true"><use href="#i-' + id + '"/></svg>';

function highlight(node, text) {
  node.replaceChildren();
  const tokens = /(<\/?[\w-]+|\/?>)|([\w-]+)(?==)|("[^"]*")/g;
  let index = 0;
  for (const token of text.matchAll(tokens)) {
    const span = document.createElement('span');
    span.className = token[1] ? 'tag' : token[2] ? 'attr' : 'val';
    span.textContent = token[0];
    node.append(text.slice(index, token.index), span);
    index = token.index + token[0].length;
  }
  node.append(text.slice(index));
}

for (const sample of all('.source')) {
  const panel = document.createElement('div');
  panel.className = 'snippet';
  panel.innerHTML = '<pre><code></code></pre>';
  panel.querySelector('code').textContent = sample.innerHTML.replace(/^ {8}/gm, '').trim();
  sample.after(panel);
}

async function copyCode(node, button) {
  const select = () => {
    const range = document.createRange();
    range.selectNodeContents(node);
    const selection = getSelection();
    selection.removeAllRanges();
    selection.addRange(range);
  };
  let copied = false;
  try {
    await navigator.clipboard.writeText(node.textContent);
    copied = true;
  } catch {
    select();
    try { copied = document.execCommand('copy'); } catch {}
    if (copied) getSelection().removeAllRanges();
  }
  const message = copied ? 'Скопировано' : 'Выделено для копирования';
  one('#status').textContent = message;
  button.innerHTML = icon(copied ? 'check' : 'copy') + message;
  clearTimeout(button.resetTimer);
  button.resetTimer = setTimeout(() => {
    button.innerHTML = icon('copy') + 'Копировать';
    one('#status').textContent = '';
  }, 2000);
}

for (const panel of all('.snippet')) {
  const code = panel.querySelector('code');
  highlight(code, code.textContent);
  const head = document.createElement('div');
  head.className = 'snippet-head';
  head.innerHTML = icon('code') + 'HTML<button class="copy" type="button">' + icon('copy') + 'Копировать</button>';
  head.querySelector('button').onclick = event => copyCode(code, event.currentTarget);
  panel.prepend(head);
}

function setMode(mode) {
  const dark = mode === 'dark';
  document.documentElement.dataset.theme = mode;
  for (const button of all('[data-mode]')) button.setAttribute('aria-pressed', button.dataset.mode === mode);
  const label = dark ? 'Включить светлую тему' : 'Включить тёмную тему';
  one('.theme-btn').setAttribute('aria-label', label);
  one('.theme-btn').title = label;
  highlight(one('#theme-code'), '<html lang="ru" data-theme="' + mode + '">');
  try { localStorage.setItem('items-theme', mode); } catch {}
}
let mode;
try { mode = localStorage.getItem('items-theme'); } catch {}
setMode(mode === 'dark' ? 'dark' : 'light');
one('.theme-btn').onclick = () => setMode(document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark');
for (const button of all('[data-mode]')) button.onclick = () => setMode(button.dataset.mode);

function renderGrid() {
  const scale = Number(one('#scale').value);
  const count = Number(one('#count').value);
  const gap = Number(one('#gap').value);
  const wide = scale === 16;
  const grid = document.createElement('div');
  grid.className = (wide ? 'grid grid-16' : 'grid') + ' gap-' + gap;
  for (let i = 0; i < count; i++) {
    const col = document.createElement('div');
    col.className = (wide ? 'col-16-md-' : 'col-md-') + (Math.floor(scale/count) + Number(i < scale % count));
    col.textContent = 'Блок ' + (i + 1);
    grid.append('\n  ', col);
  }
  grid.append('\n');
  one('#grid-demo').replaceChildren(grid);
  highlight(one('#grid-code'), grid.outerHTML);
}
for (const select of all('#grid select')) select.onchange = renderGrid;
renderGrid();

const contents = one('#contents');
const mobile = matchMedia('(max-width: 900px)');
function syncMenu() { contents.open = !mobile.matches; }
mobile.addEventListener('change', syncMenu);
syncMenu();
contents.addEventListener('click', event => {
  if (mobile.matches && event.target.closest('a')) contents.open = false;
});
const links = all('.side a');
const sections = links.map(a => one(a.hash));
let current;
function syncSection() {
  const bottom = scrollY + innerHeight >= document.documentElement.scrollHeight - 3;
  const threshold = one('.top').offsetHeight + 60;
  const active = bottom ? links.at(-1) : links[sections.findLastIndex(section => section.getBoundingClientRect().top <= threshold)] || links[0];
  if (current === active) return;
  current?.removeAttribute('aria-current');
  current = active;
  current.setAttribute('aria-current','location');
  for (const tab of all('.tabs a')) {
    if ((tab.hash === '#templates') === (active.hash === '#templates')) tab.setAttribute('aria-current','page');
    else tab.removeAttribute('aria-current');
  }
  if (!mobile.matches) {
    const side = one('.side');
    const rect = active.getBoundingClientRect();
    if (rect.top < side.getBoundingClientRect().top || rect.bottom > innerHeight)
      side.scrollTop = active.offsetTop - side.clientHeight / 2;
  }
}
addEventListener('scroll', syncSection, {passive:true});
addEventListener('resize', syncSection);
syncSection();
