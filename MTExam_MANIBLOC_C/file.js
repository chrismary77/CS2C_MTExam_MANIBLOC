// Handle Contact Form Submit
document.addEventListener("DOMContentLoaded", () => {
  const form = document.querySelector(".contact-form form");

  if (form) {
    form.addEventListener("submit", (e) => {
      e.preventDefault(); // prevent reload
      alert("Thank you for contacting us! We will reply soon.");
      form.reset(); // clear fields
    });
  }
});

// Open Google Map in new tab (optional button use)
function openMap() {
  window.open(
    "https://maps.app.goo.gl/a8z7yeD1xoB5cgsd9",
    "_blank"
  );
}
