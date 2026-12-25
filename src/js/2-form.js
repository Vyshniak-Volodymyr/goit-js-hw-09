let formState = {
  email: '',
  message: '',
};

const storageKey = 'feedback-form-state';
const form = document.querySelector('.feedback-form');

try {
  const saved = JSON.parse(localStorage.getItem(storageKey));

  for (const name of Object.keys(formState)) {
    const value = saved?.[name];
    formState[name] = typeof value === 'string' ? value.trim() : '';
    form.elements[name].value = formState[name];
  }
} catch (error) {
  console.warn('Could not restore feedback form', error);
}

form.addEventListener('input', event => {
  const { name, value } = event.target;
  formState[name] = value.trim();
  localStorage.setItem(storageKey, JSON.stringify(formState));
});

form.addEventListener('submit', event => {
  event.preventDefault();

  const email = form.elements.email.value.trim();
  const message = form.elements.message.value.trim();

  if (!email || !message) {
    alert('Fill please all fields');
    return;
  }

  formState.email = email;
  formState.message = message;
  console.log(formState);
  localStorage.removeItem(storageKey);
  form.reset();
  formState = { email: '', message: '' };
});
