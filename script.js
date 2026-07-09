document.getElementById('year').textContent = new Date().getFullYear();

const forms = document.querySelectorAll('form.contact-form');
const accessKey = '649ed019-0472-4ab4-b426-15c9fbd928c9';

forms.forEach((form) => {
  const formMessage = form.querySelector('.form-message');
  const accessInput = form.querySelector('input[name="access_key"]');

  if (accessInput) {
    accessInput.value = accessKey;
  }

  form.addEventListener('submit', async function (event) {
    event.preventDefault();

    if (formMessage) {
      formMessage.textContent = 'Sending your message...';
    }

    const formData = new FormData(form);

    try {
      const response = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        body: formData,
      });

      const result = await response.json();

      if (result.success) {
        if (formMessage) {
          formMessage.textContent = 'Thanks! Your message was sent successfully.';
        }
        form.reset();
        if (accessInput) {
          accessInput.value = accessKey;
        }
      } else {
        if (formMessage) {
          formMessage.textContent = result.message || 'Sorry, something went wrong. Please try again.';
        }
      }
    } catch (error) {
      if (formMessage) {
        formMessage.textContent = 'Sorry, something went wrong. Please try again.';
      }
    }
  });
});
