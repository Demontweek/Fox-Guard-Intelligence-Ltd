const menuButton = document.querySelector('.menu-toggle');
const nav = document.querySelector('.main-nav');

menuButton.addEventListener('click', () => {
  const isOpen = nav.classList.toggle('open');
  menuButton.setAttribute('aria-expanded', String(isOpen));
  menuButton.setAttribute('aria-label', isOpen ? 'Close navigation' : 'Open navigation');
});

nav.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => {
    nav.classList.remove('open');
    menuButton.setAttribute('aria-expanded', 'false');
    menuButton.setAttribute('aria-label', 'Open navigation');
  });
});

document.getElementById('year').textContent = new Date().getFullYear();

// Replace this placeholder with the official business inbox before publishing.
const BUSINESS_EMAIL = 'foxguardintelligenceltd@gmail.com';

document.getElementById('contact-form').addEventListener('submit', event => {
  event.preventDefault();
  const form = event.currentTarget;
  const status = document.getElementById('form-status');
  if (!form.reportValidity()) return;

  if (BUSINESS_EMAIL === 'YOUR-EMAIL@example.com') {
    status.textContent = 'Demo form: add your official business email in script.js before publishing.';
    status.style.color = '#ffcf83';
    return;
  }

  const data = new FormData(form);
  const subject = encodeURIComponent(`Website enquiry: ${data.get('topic')}`);
  const body = encodeURIComponent(
    `Name: ${data.get('name')}\nEmail: ${data.get('email')}\nService: ${data.get('topic')}\n\nMessage:\n${data.get('message')}`
  );
  window.location.href = `mailto:${BUSINESS_EMAIL}?subject=${subject}&body=${body}`;
  status.textContent = 'Your email app should open with the enquiry prepared. Review it and send when ready.';
  status.style.color = '#8ed7ff';
});
