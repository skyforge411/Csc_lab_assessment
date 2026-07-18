// ==============================================
// CONTACT PAGE - Form Validation Logic
// ==============================================

const contactForm = document.getElementById('contactForm');
const successMessage = document.getElementById('successMessage');

// Grab each input and its matching error/group elements
const fields = {
  name: {
    input: document.getElementById('name'),
    group: document.getElementById('nameGroup')
  },
  email: {
    input: document.getElementById('email'),
    group: document.getElementById('emailGroup')
  },
  phone: {
    input: document.getElementById('phone'),
    group: document.getElementById('phoneGroup')
  },
  message: {
    input: document.getElementById('message'),
    group: document.getElementById('messageGroup')
  }
};

// Simple regex patterns used for validation
const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const phonePattern = /^[0-9]+$/;

// Marks a field as invalid (shows red border + error text)
function setError(field) {
  field.group.classList.add('error');
}

// Clears the invalid state on a field
function clearError(field) {
  field.group.classList.remove('error');
}

contactForm.addEventListener('submit', function (event) {
  event.preventDefault(); // stop the form from actually submitting/reloading the page

  let isValid = true;

  // --- Name: must not be empty ---
  if (fields.name.input.value.trim() === '') {
    setError(fields.name);
    isValid = false;
  } else {
    clearError(fields.name);
  }

  // --- Email: must not be empty AND must match a valid email pattern ---
  const emailValue = fields.email.input.value.trim();
  if (emailValue === '' || !emailPattern.test(emailValue)) {
    setError(fields.email);
    isValid = false;
  } else {
    clearError(fields.email);
  }

  // --- Phone: must not be empty AND must contain digits only ---
  const phoneValue = fields.phone.input.value.trim();
  if (phoneValue === '' || !phonePattern.test(phoneValue)) {
    setError(fields.phone);
    isValid = false;
  } else {
    clearError(fields.phone);
  }

  // --- Message: must not be empty ---
  if (fields.message.input.value.trim() === '') {
    setError(fields.message);
    isValid = false;
  } else {
    clearError(fields.message);
  }

  // If every field passed validation, show success and reset the form
  if (isValid) {
    successMessage.style.display = 'block';
    contactForm.reset();

    // Hide the success message again after a few seconds
    setTimeout(function () {
      successMessage.style.display = 'none';
    }, 4000);
  } else {
    successMessage.style.display = 'none';
  }
});