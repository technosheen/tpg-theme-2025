// Process Animation Controller
(function() {
  const animation = document.getElementById('processAnimation');
  if (!animation) return;
  
  const steps = animation.querySelectorAll('.animation-step');
  let currentStep = 0;
  const stepDurations = [3500, 3800, 3500]; // Duration for each step in ms
  
  function showStep(index) {
    steps.forEach((step, i) => {
      if (i === index) {
        step.classList.add('active');
      } else {
        step.classList.remove('active');
      }
    });
  }
  
  function nextStep() {
    currentStep = (currentStep + 1) % steps.length;
    showStep(currentStep);
    setTimeout(nextStep, stepDurations[currentStep]);
  }
  
  // Start animation
  showStep(0);
  setTimeout(nextStep, stepDurations[0]);
})();
