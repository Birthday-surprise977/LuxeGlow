export function validateCheckout(data) {
  const required = ['fullName', 'email', 'address1', 'city', 'postal', 'cardNumber', 'cardExpiry', 'cardCvc', 'paymentName'];
  for (const k of required) {
    if (!String(data[k] || '').trim()) {
      return { ok: false, message: `Please enter ${k}.` };
    }
  }
  const emailOk = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(String(data.email));
  if (!emailOk) return { ok: false, message: 'Enter a valid email address.' };

  const card = String(data.cardNumber).replace(/\s+/g, '');
  if (card.length < 12) return { ok: false, message: 'Card number looks too short.' };
  const expiry = String(data.cardExpiry).trim();
  if (!/^\d{2}\/\d{2,4}$/.test(expiry)) return { ok: false, message: 'Expiry must be in MM/YY format.' };

  const cvc = String(data.cardCvc).trim();
  if (!/^\d{3,4}$/.test(cvc)) return { ok: false, message: 'CVC must be 3–4 digits.' };

  return { ok: true };
}

