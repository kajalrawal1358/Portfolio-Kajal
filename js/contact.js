/* ==========================================================================
   CONTACT.JS — client-side validation + Formspree submission
   ========================================================================== */

/*
  SETUP NOTE (remove this comment once configured):
  This form posts to Formspree (https://formspree.io) — a free service that
  forwards form submissions to your email without needing a backend server.
  1. Create a free account at formspree.io
  2. Create a new form, copy its endpoint (looks like https://formspree.io/f/xxxxxxx)
  3. Replace FORM_ENDPOINT below with that URL.
  Until then, the form will validate correctly but submission will fail —
  that's expected and will resolve once the endpoint is set.
*/
const FORM_ENDPOINT = 'https://formspree.io/f/YOUR_FORM_ID';

document.addEventListener('DOMContentLoaded', () => {
  const form = document.getElementById('contact-form');
  if (!form) return;

  const status = document.getElementById('form-status');

  const fields = {
    name: { el: document.getElementById('field-name'), validate: v => v.trim().length >= 2, msg: 'Please enter your name.' },
    email: { el: document.getElementById('field-email'), validate: v => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v), msg: 'Please enter a valid email.' },
    subject: { el: document.getElementById('field-subject'), validate: v => v.trim().length >= 3, msg: 'Please enter a subject.' },
    message: { el: document.getElementById('field-message'), validate: v => v.trim().length >= 10, msg: 'Message should be at least 10 characters.' }
  };

  const showError = (key, show) => {
    fields[key].el.closest('.form-group').classList.toggle('invalid', show);
  };

  Object.keys(fields).forEach(key => {
    fields[key].el.addEventListener('input', () => {
      if (fields[key].validate(fields[key].el.value)) showError(key, false);
    });
  });

  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    let valid = true;
    Object.keys(fields).forEach(key => {
      const ok = fields[key].validate(fields[key].el.value);
      showError(key, !ok);
      if (!ok) valid = false;
    });
    if (!valid) return;

    const submitBtn = form.querySelector('button[type="submit"]');
    submitBtn.disabled = true;
    submitBtn.innerHTML = '<i class="bi bi-arrow-repeat"></i> Sending...';

    try {
      const res = await fetch(FORM_ENDPOINT, {
        method: 'POST',
        headers: { 'Accept': 'application/json' },
        body: new FormData(form)
      });
      if (res.ok) {
        status.textContent = "Message sent — I'll get back to you soon.";
        status.className = 'form-status show success';
        form.reset();
      } else {
        throw new Error('Submission failed');
      }
    } catch (err) {
      status.textContent = 'Could not send message right now. Please email me directly at kajalrawal1358@gmail.com.';
      status.className = 'form-status show error';
    } finally {
      submitBtn.disabled = false;
      submitBtn.innerHTML = '<i class="bi bi-send"></i> Send Message';
    }
  });
});
