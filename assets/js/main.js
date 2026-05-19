function setActiveLink() {
  const path = location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.nav-links a').forEach(a => {
    if (a.getAttribute('href') === path) a.classList.add('active');
  });
}

function setupNavToggle() {
  const btn = document.querySelector('.nav-toggle');
  const list = document.querySelector('.nav-links');
  if (!btn || !list) return;
  btn.addEventListener('click', () => {
    const open = list.classList.toggle('show');
    btn.setAttribute('aria-expanded', open ? 'true' : 'false');
  });
}

function validateForm(e) {
  const form = e.target;
  const email = form.querySelector('input[type="email"]');
  if (email && !email.value.includes('@')) {
    alert('Please enter a valid email.');
    e.preventDefault();
    return false;
  }
  return true;
}

document.addEventListener('DOMContentLoaded', () => {
  setActiveLink();
  setupNavToggle();
});
