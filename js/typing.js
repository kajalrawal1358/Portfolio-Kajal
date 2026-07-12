/* ==========================================================================
   TYPING.JS — hero role typing animation
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
  const el = document.getElementById('typing-target');
  if (!el) return;

  const roles = [
    'Frontend Developer',
    'AI & CS Undergraduate',
    'Problem Solver',
    'Building with Gemini API'
  ];

  let roleIndex = 0, charIndex = 0, deleting = false;

  const tick = () => {
    const current = roles[roleIndex];
    if (!deleting) {
      charIndex++;
      el.textContent = current.slice(0, charIndex);
      if (charIndex === current.length) {
        deleting = true;
        setTimeout(tick, 1600);
        return;
      }
    } else {
      charIndex--;
      el.textContent = current.slice(0, charIndex);
      if (charIndex === 0) {
        deleting = false;
        roleIndex = (roleIndex + 1) % roles.length;
      }
    }
    setTimeout(tick, deleting ? 35 : 65);
  };

  tick();
});
