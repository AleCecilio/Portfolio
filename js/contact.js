/* ══════════════════════════════════════════════════════════
   CONTATO — copiar e-mail / número de WhatsApp
   Usa a Clipboard API (HTTPS ou localhost) e cai para o método
   antigo (execCommand) quando ela não está disponível.
══════════════════════════════════════════════════════════ */
const CONTACT = {
  email: 'moreiraalessandro901@gmail.com',
  whatsapp: '+55 35 99811-2838',
};

async function copyText(text) {
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch (err) {
    const ta = document.createElement('textarea');
    ta.value = text;
    ta.setAttribute('readonly', '');
    ta.style.cssText = 'position:fixed;top:0;left:0;opacity:0;';
    document.body.appendChild(ta);
    ta.select();
    let ok = false;
    try { ok = document.execCommand('copy'); } catch (e) { ok = false; }
    ta.remove();
    return ok;
  }
}

async function copyContact(btn, kind) {
  const text = CONTACT[kind];
  if (!text) return;

  const label = btn.querySelector('.btn-label');
  if (label && !btn.dataset.label) btn.dataset.label = label.textContent;

  const ok = await copyText(text);
  if (label) label.textContent = ok ? 'Copiado!' : 'Não foi possível copiar';

  clearTimeout(btn._resetTimer);
  btn._resetTimer = setTimeout(() => {
    if (label) label.textContent = btn.dataset.label;
  }, 2000);
}
