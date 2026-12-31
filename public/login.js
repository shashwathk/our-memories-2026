const form = document.querySelector('#login-form');
const phone = document.querySelector('#site-phone');
const submit = document.querySelector('#login-submit');
const message = document.querySelector('#login-message');

form.addEventListener('submit', async event => {
  event.preventDefault();
  message.textContent = '';
  submit.disabled = true;
  submit.querySelector('span').textContent = '…';
  try {
    const response = await fetch('/api/login', {
      method: 'POST',
      credentials: 'same-origin',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ phone: phone.value }),
    });
    if (!response.ok) {
      message.textContent = response.status === 401 ? 'That number isn’t on the guest list. Try again.' : 'The keepsake is unavailable right now. Please try again in a moment.';
      phone.select();
      return;
    }
    phone.value = '';
    window.location.replace('/');
  } catch {
    message.textContent = 'Couldn’t reach the keepsake. Check your connection and try again.';
  } finally {
    submit.disabled = false;
    submit.querySelector('span').textContent = '→';
  }
});
