// Sign-up for Ana's letters, answered on the page. It speaks to Kit only when
// someone signs up: nothing is loaded or sent on an ordinary visit.
// Any <form data-letters> whose action is a Kit form, followed by a
// [data-letters-note], works. Without scripts the form still posts to Kit.
// data-letters-done on the form gives it a thank-you of its own.
(() => {
  const KEY = '6LdkIV0UAAAAABtNVAAP99TC6f_18LiETnPK6ziX'; // Kit's public reCAPTCHA key
  const words = {
    en: {
      wrong: 'Enter an email address, like name@example.com.',
      sending: 'Sending…',
      done: 'Thank you. Please check the inbox, and the spam folder, for a confirmation email.',
      step: 'One more step: ', check: 'a quick check', after: ' to finish signing up.',
      failed: 'That didn’t go through. Check the address and try again.'
    },
    es: {
      wrong: 'Escribe un correo, como nombre@ejemplo.com.',
      sending: 'Enviando…',
      done: 'Gracias. Llegará un correo para confirmar, en inglés; mira también en la carpeta de spam.',
      step: 'Un paso más: ', check: 'una breve comprobación', after: ' para terminar.',
      failed: 'No se ha enviado. Revisa el correo y prueba otra vez.'
    }
  };
  const say = words[document.documentElement.lang.slice(0, 2)] || words.en;
  let captcha;
  const loadCaptcha = () => captcha || (captcha = new Promise((resolve, reject) => {
    const s = document.createElement('script');
    s.src = 'https://www.google.com/recaptcha/api.js?render=' + KEY;
    s.onload = () => grecaptcha.ready(resolve);
    s.onerror = reject;
    document.head.appendChild(s);
  }));

  document.querySelectorAll('form[data-letters]').forEach(form => {
    const email = form.querySelector('input[type=email]');
    const button = form.querySelector('button');
    const note = form.parentElement.querySelector('[data-letters-note]');
    const tell = text => { note.hidden = false; note.textContent = text; };
    form.noValidate = true;
    email.addEventListener('focus', () => loadCaptcha().catch(() => {}), { once: true });
    form.addEventListener('submit', async e => {
      e.preventDefault();
      if (!email.value.trim() || !email.checkValidity()) { tell(say.wrong); email.focus(); return; }
      button.disabled = true;
      tell(say.sending);
      const data = new FormData(form);
      try {
        await loadCaptcha();
        data.append('token', await grecaptcha.execute(KEY, { action: 'formsubmit' }));
      } catch { data.append('token', ''); }
      data.append('host', location.origin + location.pathname);
      data.append('ckjs_version', '6');
      try {
        const res = await fetch(form.action, { method: 'POST', body: data, headers: { Accept: 'application/json', 'X-CKJS-Version': '6' } });
        const reply = await res.json();
        if (reply.status === 'success') {
          form.hidden = true;
          tell(form.dataset.lettersDone || say.done);
        } else if (reply.status === 'quarantined' && /^https:\/\//.test(reply.url || '')) {
          tell(say.step);
          const a = document.createElement('a');
          a.href = reply.url; a.target = '_blank'; a.rel = 'noopener'; a.textContent = say.check;
          note.append(a, say.after);
        } else tell(say.failed);
      } catch { form.submit(); }
      finally { button.disabled = false; }
    });
  });
})();
