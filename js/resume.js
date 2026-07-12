/* ==========================================================================
   RESUME.JS — detect resume PDF availability and load preview
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
  const frame = document.getElementById('resume-frame-wrap');
  const iframe = document.getElementById('resume-iframe');
  const resumePath = 'resume/Kajal_Rawal_Resume.pdf';

  if (!frame || !iframe) return;

  fetch(resumePath, { method: 'HEAD' })
    .then(res => {
      if (res.ok) {
        iframe.src = resumePath;
        frame.classList.add('loaded');
      }
    })
    .catch(() => { /* stays on placeholder state */ });
});
