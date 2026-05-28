document.addEventListener("DOMContentLoaded", function () {
  var appointmentForm = document.getElementById("appointmentForm");
  var formAlert = document.getElementById("formAlert");

  if (appointmentForm && formAlert) {
    appointmentForm.addEventListener("submit", function (event) {
      event.preventDefault();
      formAlert.textContent = "Solicitud enviada. Te contactaremos pronto para confirmar tu cita.";
      formAlert.classList.add("is-visible");
      appointmentForm.reset();
    });
  }
});
