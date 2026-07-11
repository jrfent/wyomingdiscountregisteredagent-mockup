window.addEventListener("DOMContentLoaded", () => {
  if (window.lucide) {
    window.lucide.createIcons();
  }

  const form = document.querySelector(".lead-form");
  const response = document.querySelector(".form-response");

  if (form && response) {
    form.addEventListener("submit", (event) => {
      event.preventDefault();
      response.textContent = "Thanks. This mockup form is ready to connect to WDRA's lead handler.";
    });
  }
});
