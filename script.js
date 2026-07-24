const menuToggle = document.querySelector('.menu-toggle');
const mainNav = document.querySelector('.main-nav');

menuToggle.addEventListener('click', () => {
  const isOpen = mainNav.classList.toggle('open');
  menuToggle.setAttribute('aria-expanded', String(isOpen));
});

document.querySelectorAll('.main-nav a').forEach(link => {
  link.addEventListener('click', () => {
    mainNav.classList.remove('open');
    menuToggle.setAttribute('aria-expanded', 'false');
  });
});

document.getElementById('year').textContent = new Date().getFullYear();

const quoteForm = document.getElementById('quoteForm');
const formStatus = document.getElementById('formStatus');

quoteForm.addEventListener('submit', (event) => {
  event.preventDefault();

  const fields = {
    name: document.getElementById('name').value.trim(),
    company: document.getElementById('company').value.trim(),
    email: document.getElementById('email').value.trim(),
    phone: document.getElementById('phone').value.trim(),
    pickup: document.getElementById('pickup').value.trim(),
    delivery: document.getElementById('delivery').value.trim(),
    pickupDate: document.getElementById('pickupDate').value,
    weight: document.getElementById('weight').value.trim(),
    details: document.getElementById('details').value.trim()
  };

  const subject = encodeURIComponent(`Freight Quote Request: ${fields.pickup} to ${fields.delivery}`);
  const body = encodeURIComponent(
`RGT LLC Freight Quote Request

Name: ${fields.name}
Company: ${fields.company || 'N/A'}
Email: ${fields.email}
Phone: ${fields.phone || 'N/A'}

Pickup: ${fields.pickup}
Delivery: ${fields.delivery}
Pickup Date: ${fields.pickupDate || 'Flexible / Not provided'}
Approximate Weight: ${fields.weight || 'Not provided'}

Freight Details:
${fields.details}
`
  );

  formStatus.textContent = 'Opening your email app...';
  window.location.href = `mailto:leaston.rgt@gmail.com?subject=${subject}&body=${body}`;
});
