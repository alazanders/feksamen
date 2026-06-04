// newsletter form validation on all pages
document.addEventListener("DOMContentLoaded", () => {
  const forms = document.querySelectorAll(".newsletter-form");

  forms.forEach((form) => {
    form.addEventListener("submit", (event) => {
      event.preventDefault();
      validateNewsletterForm(form);
    });
  });
});

function validateNewsletterForm(form) {
  const firstNameInput = form.querySelector('input[name="firstName"]');
  const emailInput = form.querySelector('input[name="email"]');
  const firstNameError = firstNameInput
    ?.closest(".form-field")
    ?.querySelector(".form-error");
  const emailError = emailInput
    ?.closest(".form-field")
    ?.querySelector(".form-error");
  const successMessage = form.querySelector(".form-success");

  let isValid = true;

  // reset errors
  if (firstNameError) firstNameError.textContent = "";
  if (emailError) emailError.textContent = "";
  if (successMessage) {
    successMessage.hidden = true;
    successMessage.textContent = "";
  }

  const firstName = firstNameInput?.value.trim() ?? "";
  const email = emailInput?.value.trim() ?? "";

  if (!firstName) {
    if (firstNameError) firstNameError.textContent = "Please enter your first name.";
    firstNameInput?.setAttribute("aria-invalid", "true");
    isValid = false;
  } else {
    firstNameInput?.removeAttribute("aria-invalid");
  }

  if (!email) {
    if (emailError) emailError.textContent = "Please enter your e-mail adress.";
    emailInput?.setAttribute("aria-invalid", "true");
    isValid = false;
  } else if (!isValidEmail(email)) {
    if (emailError) emailError.textContent = "Please enter a valid e-mail adress.";
    emailInput?.setAttribute("aria-invalid", "true");
    isValid = false;
  } else {
    emailInput?.removeAttribute("aria-invalid");
  }

  if (!isValid) return;

  // show success 
  if (successMessage) {
    successMessage.textContent = `Thanks ${firstName}! You are signed up for our newsletter.`;
    successMessage.hidden = false;
  }

  form.reset();
}

function isValidEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}
