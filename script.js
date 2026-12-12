'use strict';

// Mobile navigation: keyboard and screen-reader friendly.
const menuButton = document.querySelector('.menu-toggle');
const navLinks = document.querySelector('#nav-links');

if (menuButton && navLinks) {
  menuButton.addEventListener('click', () => {
    const isOpen = menuButton.getAttribute('aria-expanded') === 'true';
    menuButton.setAttribute('aria-expanded', String(!isOpen));
    navLinks.classList.toggle('open', !isOpen);
  });

  navLinks.addEventListener('click', (event) => {
    if (event.target.closest('a')) {
      menuButton.setAttribute('aria-expanded', 'false');
      navLinks.classList.remove('open');
    }
  });
}

// Keep the footer year current.
document.querySelectorAll('.current-year').forEach((element) => {
  element.textContent = new Date().getFullYear();
});

// The contact form prepares an email in the visitor's default mail app.
// Change this address to your real email before publishing.
const contactForm = document.querySelector('#contact-form');
if (contactForm) {
  contactForm.addEventListener('submit', (event) => {
    event.preventDefault();
    if (!contactForm.reportValidity()) return;

    const formData = new FormData(contactForm);
    const recipient = 'your.email@example.com'; // TODO: replace with your email
    const subject = encodeURIComponent(String(formData.get('subject')));
    const body = encodeURIComponent(
      `Name: ${formData.get('name')}\nEmail: ${formData.get('email')}\n\n${formData.get('message')}`
    );
    const status = document.querySelector('#form-status');
    status.textContent = 'Opening your email app. If it does not open, check that a default email app is configured.';
    window.location.href = `mailto:${recipient}?subject=${subject}&body=${body}`;
  });
}
