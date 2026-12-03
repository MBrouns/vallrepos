// The contact form posts to the URL in data-endpoint (for example a Formspree form).
// Until that URL is set, the form says that nothing was sent.
document.querySelectorAll('form[data-endpoint]').forEach((form) => {
  const help = form.querySelector('[aria-live]');
  const button = form.querySelector('button[type="submit"]');
  const say = (text, state) => { help.textContent = text; help.dataset.state = state || ''; };

  form.addEventListener('submit', (event) => {
    event.preventDefault();
    let firstBad = null;
    form.querySelectorAll('input, textarea').forEach((field) => {
      const ok = field.checkValidity();
      field.toggleAttribute('aria-invalid', !ok);
      if (ok) field.removeAttribute('aria-describedby');
      else { field.setAttribute('aria-describedby', help.id); firstBad = firstBad || field; }
    });
    if (firstBad) {
      say(firstBad.type === 'email' ? 'Dat e-mailadres lijkt onvolledig. Schrijf het als naam@voorbeeld.nl.' : 'Vul alle velden in.', 'error');
      firstBad.focus();
      return;
    }
    if (!form.dataset.endpoint) { say('Er is niets verzonden: dit formulier is nog niet gekoppeld.', 'error'); return; }

    button.setAttribute('aria-busy', 'true');
    button.disabled = true;
    fetch(form.dataset.endpoint, { method: 'POST', body: new FormData(form), headers: { Accept: 'application/json' } })
      .then((response) => {
        if (!response.ok) throw new Error(String(response.status));
        form.reset();
        say('Uw bericht is verzonden. We nemen contact met u op.');
      })
      .catch(() => say('Dat is niet gelukt. Probeer het over een minuut opnieuw.', 'error'))
      .finally(() => { button.removeAttribute('aria-busy'); button.disabled = false; });
  });
});
