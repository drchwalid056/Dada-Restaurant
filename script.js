const navToggle = document.querySelector('.nav-toggle');
const navMenu = document.querySelector('.nav-menu');
const navLinks = document.querySelectorAll('.nav-menu a');
const reservationForm = document.getElementById('reservationForm');
const formMessage = document.getElementById('formMessage');
const yearEl = document.getElementById('year');

if (yearEl) {
  yearEl.textContent = new Date().getFullYear();
}

if (navToggle && navMenu) {
  navToggle.addEventListener('click', () => {
    const isOpen = navMenu.classList.toggle('open');
    navToggle.setAttribute('aria-expanded', String(isOpen));
  });

  navLinks.forEach((link) => {
    link.addEventListener('click', () => {
      navMenu.classList.remove('open');
      navToggle.setAttribute('aria-expanded', 'false');
    });
  });
}

function isValidPhone(phone) {
  const normalized = phone.replace(/[\s()-]/g, '');
  return /^\+?\d{8,15}$/.test(normalized);
}

if (reservationForm) {
  reservationForm.addEventListener('submit', (event) => {
    event.preventDefault();

    const name = document.getElementById('name').value.trim();
    const phone = document.getElementById('phone').value.trim();
    const date = document.getElementById('date').value;
    const time = document.getElementById('time').value;
    const guests = document.getElementById('guests').value;

    formMessage.textContent = '';
    formMessage.className = 'form-message';

    if (!name || !phone || !date || !time || !guests) {
      formMessage.textContent = 'Please fill in all required fields.';
      formMessage.classList.add('error');
      return;
    }

    if (!isValidPhone(phone)) {
      formMessage.textContent = 'Please enter a valid phone number.';
      formMessage.classList.add('error');
      return;
    }

    formMessage.textContent = `Thanks, ${name}! Your table request for ${guests} guest(s) on ${date} at ${time} has been received.`;
    formMessage.classList.add('success');

    reservationForm.reset();
  });
}
