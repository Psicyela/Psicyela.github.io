// Minimal JS: 2-step lead form and GA4 hooks
document.addEventListener('DOMContentLoaded', function() {
  const step2 = document.querySelector('#step2');
  const toggleStep2 = document.querySelector('#toggle-step2');
  if (toggleStep2 && step2) {
    toggleStep2.addEventListener('click', function(e){
      e.preventDefault();
      step2.hidden = !step2.hidden;
    });
  }
  const leadForm = document.querySelector('#lead-form');
  if (leadForm) {
    leadForm.addEventListener('submit', function(e){
      // Basic validation: at least email or phone
      const email = leadForm.querySelector('input[name=email]').value.trim();
      const phone = leadForm.querySelector('input[name=telefono]').value.trim();
      const consent = leadForm.querySelector('input[name=consent]').checked;
      if (!email && !phone) {
        e.preventDefault();
        alert('Proporcione al menos email o teléfono.');
        return;
      }
      if (!consent) {
        e.preventDefault();
        alert('Debe aceptar el consentimiento.');
        return;
      }
      // Fire GA4 recommended event
      if (typeof gtag === 'function') {
        gtag('event', 'form_submit', {'form_id': 'solicitar_servicio'});
      }
      // Redirect to gracias
      // In production, connect to a backend or service before redirecting
    });
  }
});
