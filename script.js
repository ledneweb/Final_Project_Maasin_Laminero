const signInTab = document.querySelector("#signin-tab");
const signUpTab = document.querySelector("#signup-tab");
const title = document.querySelector("#page-title");
const intro = document.querySelector("#intro-text");
const nameField = document.querySelector("#name-field");
const confirmField = document.querySelector("#confirm-field");
const termsRow = document.querySelector("#terms-row");
const forgotButton = document.querySelector("#forgot-button");
const passwordInput = document.querySelector("#password");
const confirmInput = document.querySelector("#confirm-password");
const fullNameInput = document.querySelector("#full-name");
const submitButton = document.querySelector("#submit-button");
const form = document.querySelector("#auth-form");
const message = document.querySelector("#form-message");
const togglePassword = document.querySelector("#toggle-password");

let currentMode = "signin";

function showMessage(text, isError = false) {
  message.textContent = text;
  message.classList.toggle("error", isError);
}

function setMode(mode) {
  currentMode = mode;
  const isSignUp = mode === "signup";

  signInTab.classList.toggle("active", !isSignUp);
  signUpTab.classList.toggle("active", isSignUp);
  signInTab.setAttribute("aria-selected", String(!isSignUp));
  signUpTab.setAttribute("aria-selected", String(isSignUp));

  title.textContent = isSignUp ? "Create your account" : "Welcome back";
  intro.textContent = isSignUp
    ? "Create an account to manage your reservations and food orders."
    : "Access your reservations, food orders, and profile settings.";

  nameField.hidden = !isSignUp;
  confirmField.hidden = !isSignUp;
  termsRow.hidden = !isSignUp;
  forgotButton.hidden = isSignUp;

  fullNameInput.required = isSignUp;
  confirmInput.required = isSignUp;
  document.querySelector("#terms").required = isSignUp;
  passwordInput.autocomplete = isSignUp ? "new-password" : "current-password";
  submitButton.textContent = isSignUp ? "Create Account" : "Sign In";
  document.title = `${isSignUp ? "Create Account" : "Sign In"} | FINE DINE`;
  showMessage("");
}

signInTab.addEventListener("click", () => setMode("signin"));
signUpTab.addEventListener("click", () => setMode("signup"));

togglePassword.addEventListener("click", () => {
  const isHidden = passwordInput.type === "password";
  passwordInput.type = isHidden ? "text" : "password";
  togglePassword.setAttribute("aria-label", isHidden ? "Hide password" : "Show password");
});

form.addEventListener("submit", (event) => {
  event.preventDefault();
  showMessage("");

  if (!form.checkValidity()) {
    form.reportValidity();
    return;
  }

  if (currentMode === "signup") {
    if (passwordInput.value !== confirmInput.value) {
      showMessage("The passwords do not match. Please check and try again.", true);
      confirmInput.focus();
      return;
    }

    showMessage("Your form is valid. Account creation needs to be connected to an authentication service.");
  } else {
    showMessage("Your form is valid. Sign-in needs to be connected to an authentication service.");
  }
});

forgotButton.addEventListener("click", () => {
  const email = document.querySelector("#email").value.trim();

  if (!email) {
    showMessage("Enter your email address first to request a password reset.", true);
    document.querySelector("#email").focus();
    return;
  }

  showMessage("Password recovery is not connected yet. A reset service will be needed.");
});

document.querySelectorAll(".social-button").forEach((button) => {
  button.addEventListener("click", () => {
    showMessage(`${button.dataset.provider} sign-in needs provider configuration.`);
  });
});

document.querySelector(".settings-button").addEventListener("click", () => {
  showMessage("Settings can be added when the account features are connected.");
});


// Landing-page navigation (only runs when the landing page elements exist).
const menuToggle = document.querySelector("#menu-toggle");
const mainNav = document.querySelector("#main-nav");
if (menuToggle && mainNav) {
  menuToggle.addEventListener("click", () => {
    const isOpen = mainNav.classList.toggle("open");
    menuToggle.setAttribute("aria-expanded", String(isOpen));
    menuToggle.setAttribute("aria-label", isOpen ? "Close navigation" : "Open navigation");
  });

  mainNav.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      mainNav.classList.remove("open");
      menuToggle.setAttribute("aria-expanded", "false");
    });
  });
}

const year = document.querySelector("#year");
if (year) year.textContent = new Date().getFullYear();
