(() => {
  // Pre-select flavour from ?flavour= query parameter on the event orders form.
  const flavourSelect = document.querySelector('[name="preferred_flavour"]');
  const requestedFlavour = new URLSearchParams(window.location.search).get('flavour');
  if (flavourSelect && requestedFlavour) {
    const option = Array.from(flavourSelect.options).find(
      (item) => item.value.toLowerCase() === requestedFlavour.toLowerCase()
    );
    if (option) flavourSelect.value = option.value;
  }

  // Phone number validation: must start with 08 and be 11 to 13 digits long.
  const phonePattern = /^08\d{9,11}$/;
  const phoneErrorMessage = 'Enter 11 to 13 digits, starting with 08.';

  document.querySelectorAll('input[type="tel"]').forEach((input) => {
    input.pattern = '08[0-9]{9,11}';
    input.minLength = 11;
    input.maxLength = 13;
    input.inputMode = 'numeric';
    input.title = phoneErrorMessage;

    input.addEventListener('input', () => {
      input.setCustomValidity('');
      const value = input.value.trim();
      if (value && !phonePattern.test(value)) {
        input.setCustomValidity(phoneErrorMessage);
      }
    });

    input.addEventListener('invalid', () => {
      if (input.validity.valueMissing) {
        input.setCustomValidity('Please enter a phone number.');
      } else {
        input.setCustomValidity(phoneErrorMessage);
      }
    });
  });

  // News category filter buttons.
  const filterButtons = document.querySelectorAll('[data-filter]');
  const storyCards = document.querySelectorAll('[data-category]');
  if (filterButtons.length && storyCards.length) {
    filterButtons.forEach((button) => {
      button.addEventListener('click', () => {
        const selected = button.dataset.filter;
        filterButtons.forEach((item) => {
          const active = item === button;
          item.setAttribute('aria-pressed', String(active));
          item.classList.toggle('bg-forest', active);
          item.classList.toggle('text-white', active);
          item.classList.toggle('border-forest', active);
          item.classList.toggle('bg-white', !active);
          item.classList.toggle('text-ink', !active);
        });
        storyCards.forEach((card) => {
          card.hidden = selected !== 'all' && card.dataset.category !== selected;
        });
      });
    });
  }
})();
