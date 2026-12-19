const menuButton = document.querySelector('.menu-toggle');
const navigation = document.querySelector('.main-nav');
if (menuButton && navigation) {
  menuButton.addEventListener('click', () => {
    const isOpen = navigation.classList.toggle('open');
    menuButton.setAttribute('aria-expanded', String(isOpen));
    menuButton.textContent = isOpen ? '×' : '☰';
  });
}
document.querySelectorAll('[data-year]').forEach((el) => el.textContent = new Date().getFullYear());

// Prefill the product field when a visitor clicks an enquiry link on the Products page.
const productSelect = document.querySelector('#productSelect');
if (productSelect) {
  const requestedProduct = new URLSearchParams(window.location.search).get('product');
  if (requestedProduct) {
    const matchingOption = [...productSelect.options].find(option => option.text.toLowerCase() === requestedProduct.toLowerCase());
    if (matchingOption) productSelect.value = matchingOption.value;
  }
}

// Email delivery is connected after Firebase + Resend setup. Set the deployed function URL here.
const ENQUIRY_API_URL = 'ADD_YOUR_FIREBASE_FUNCTION_URL_HERE';
const enquiryForm = document.querySelector('#enquiryForm');
if (enquiryForm) {
  enquiryForm.addEventListener('submit', async (event) => {
    event.preventDefault();
    const status = document.querySelector('#formStatus');
    const submitButton = enquiryForm.querySelector('button[type="submit"]');
    const formData = Object.fromEntries(new FormData(enquiryForm).entries());
    if (formData.website) return; // Quietly ignore bots that fill the hidden field.
    if (ENQUIRY_API_URL.startsWith('ADD_')) {
      status.textContent = 'The website design is ready. Email delivery will start after we connect Firebase and the business email service.';
      return;
    }
    submitButton.disabled = true;
    submitButton.textContent = 'Sending...';
    status.textContent = 'Sending your enquiry...';
    try {
      const response = await fetch(ENQUIRY_API_URL, {
        method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(formData)
      });
      const result = await response.json().catch(() => ({}));
      if (!response.ok) throw new Error(result.message || 'Unable to send your enquiry. Please try again.');
      enquiryForm.reset();
      status.textContent = 'Thank you! Your enquiry has been sent to ARA PRINTERS.';
    } catch (error) {
      status.textContent = error.message || 'Something went wrong. Please try again later.';
    } finally {
      submitButton.disabled = false;
      submitButton.innerHTML = 'Send enquiry <span>↗</span>';
    }
  });
}
