const form = document.querySelector(".form");
const input = form.querySelector("input");
const errorMsg = form.querySelector(".error-message");

const emailRegex = /^[\w\-.]+@([\w-]+\.)+[\w-]{2,}$/;

function setError(message) {
  form.classList.add("is-error");
  input.setAttribute("aria-invalid", "true");
  errorMsg.textContent = message;
  input.focus();
}

function clearError() {
  form.classList.remove("is-error");
  input.setAttribute("aria-invalid", "false");
  errorMsg.textContent = "";
}

form.addEventListener("submit", (e) => {
  e.preventDefault();

  const emailValue = input.value.trim();

  if (!emailValue) {
    setError("Email cannot be empty");
  } else if (!emailRegex.test(emailValue)) {
    setError("Please provide a valid email");
  } else {
    clearError();
    form.reset();
  }
});

input.addEventListener("input", () => {
  if (form.classList.contains("is-error")) {
    clearError();
  }
});