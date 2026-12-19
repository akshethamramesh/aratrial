const { onRequest } = require('firebase-functions/v2/https');
const { defineSecret } = require('firebase-functions/params');

const RESEND_API_KEY = defineSecret('RESEND_API_KEY');
const BUSINESS_EMAIL = defineSecret('BUSINESS_EMAIL');
const VERIFIED_SENDER = defineSecret('VERIFIED_SENDER');

exports.sendEnquiry = onRequest({
  region: 'asia-south1',
  cors: ['http://127.0.0.1:5500', 'http://localhost:5500', 'https://araprinters.web.app', 'https://araprinters.firebaseapp.com'],
  secrets: [RESEND_API_KEY, BUSINESS_EMAIL, VERIFIED_SENDER],
  maxInstances: 5
}, async (req, res) => {
  if (req.method !== 'POST') return res.status(405).json({ message: 'Method not allowed.' });
  const { name, email, phone, product, quantity = '', location = '', message, website = '' } = req.body || {};
  if (website) return res.status(200).json({ ok: true });
  if (![name, email, phone, product, message].every(value => typeof value === 'string' && value.trim())) {
    return res.status(400).json({ message: 'Please complete all required fields.' });
  }
  if (name.length > 80 || email.length > 120 || phone.length > 20 || product.length > 80 || message.length > 1500) {
    return res.status(400).json({ message: 'One or more fields are too long.' });
  }
  const safeEmail = email.trim();
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(safeEmail)) return res.status(400).json({ message: 'Please enter a valid email address.' });

  const text = [
    'New ARA PRINTERS website enquiry', '',
    `Name: ${name.trim()}`, `Email: ${safeEmail}`, `Phone: ${phone.trim()}`,
    `Product: ${product.trim()}`, `Approx. quantity: ${String(quantity).slice(0, 40)}`,
    `Location: ${String(location).slice(0, 100)}`, '', 'Requirement:', message.trim()
  ].join('\n');

  try {
    const mailResponse = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: { Authorization: `Bearer ${RESEND_API_KEY.value()}`, 'Content-Type': 'application/json' },
      body: JSON.stringify({
        from: VERIFIED_SENDER.value(),
        to: [BUSINESS_EMAIL.value()],
        reply_to: safeEmail,
        subject: `New website enquiry: ${product.trim()}`,
        text
      })
    });
    if (!mailResponse.ok) {
      const detail = await mailResponse.text();
      console.error('Resend rejected email:', detail);
      return res.status(502).json({ message: 'Email service could not send the enquiry. Please try again later.' });
    }
    return res.status(200).json({ ok: true });
  } catch (error) {
    console.error('Enquiry email error:', error);
    return res.status(500).json({ message: 'Server error. Please try again later.' });
  }
});
