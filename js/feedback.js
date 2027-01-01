// "Tell us": one form on the start page, and the same form behind a link on every lesson page.
// It sends the note, the choice and the page's name. It never sends what someone wrote in a lesson.
import { button, el, inMr } from './ui.js';

export const MOST = 2000; // letters in one note; server/worker.js keeps the same limit
export const KINDS = [['stuck', 'I got stuck'], ['mistake', 'I found a mistake'], ['idea', 'I have an idea'], ['liked', 'I liked something']];
let count = 0;

export function feedbackForm(page) {
  const id = `tell-${++count}`, form = el('form', 'tell'), choice = el('fieldset', 'tell__kinds'), row = el('div'), label = el('label', 'tell__label'), area = el('textarea'), trap = el('input', 'unseen'), go = el('button', 'button', 'Send'), said = el('p', 'tell__said');
  choice.append(el('legend', '', 'What is it about?'), row);
  KINDS.forEach(([value, text], i) => { const l = el('label'), r = el('input'); r.type = 'radio'; r.name = 'kind'; r.value = value; r.checked = i === 0; l.append(r, el('span', '', text)); row.append(l); });
  label.htmlFor = id; label.append('Your note, ', inMr('span', '', 'मराठीत किंवा इंग्रजीत'));
  area.id = id; area.name = 'note'; area.maxLength = MOST; area.rows = 4; form.noValidate = true;
  trap.name = 'website'; trap.tabIndex = -1; trap.autocomplete = 'off'; trap.setAttribute('aria-hidden', 'true');
  said.setAttribute('role', 'status');
  form.append(choice, label, area, trap, el('p', 'tell__small', 'Only the makers of Arthaat can read it. It’s saved with the name of this page and nothing about you, so we can’t write back. Please leave out phone numbers and private details.'), go, said);
  form.onsubmit = async (event) => {
    event.preventDefault();
    if (!area.value.trim()) { said.textContent = 'Write a line or two first, and then press Send.'; area.focus(); return; }
    go.disabled = true; said.textContent = 'Sending…';
    let ok = false;
    try {
      const r = await fetch('/api/feedback', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ kind: new FormData(form).get('kind'), note: area.value, page: page(), website: trap.value }) });
      ok = r.ok && (await r.json()).ok === true;
    } catch { /* offline: said below */ }
    go.disabled = false;
    if (ok) { area.value = ''; said.replaceChildren(inMr('b', '', 'धन्यवाद!'), ' Your note has reached us.'); } else said.textContent = 'That didn’t go through. Your note is still here, so please try again in a minute.';
  };
  return form;
}

export function feedbackLink(page) {
  const foot = el('p', 'tell-link'), box = el('dialog', 'tell-box'), top = el('div', 'tell-box__top'), title = el('h2', '', 'Tell us about this page'), where = el('p', 'tell-box__where');
  title.id = 'tell-title'; box.setAttribute('aria-labelledby', title.id);
  top.append(title, button('Close', 'link', () => box.close()));
  box.append(top, where, feedbackForm(page));
  box.onclick = (event) => { if (event.target === box) box.close(); };
  foot.append('Something unclear on this page? ', button('Tell us', 'link', () => { box.querySelector('.tell__said').textContent = ''; where.textContent = page(); box.showModal(); }), box);
  return foot;
}
