// Executive Dashboard Controller
(function() {
  const dashboard = document.getElementById('executiveDashboard');
  if (!dashboard) return;
  
  const views = dashboard.querySelectorAll('.dashboard-view');
  const viewSequence = ['overview', 'disposition', 'pipeline', 'performance'];
  let currentViewIndex = 0;
  
  // Check if auto-cycle is enabled (from HubL variable)
  const autoCycle = true; // This will be replaced by {{ module.auto_cycle }} in HubSpot
  const cycleSpeed = 3500; // This will be replaced by {{ module.cycle_speed * 1000 }} in HubSpot
  
  function showView(viewName) {
    views.forEach(view => {
      if (view.dataset.view === viewName) {
        view.classList.add('active');
        
        // Reset and trigger animations
        const animatedElements = view.querySelectorAll(
          '.metric-card, .opportunity-item, .quality-item, .funnel-fill, ' +
          '.quality-fill, .conversion-fill, .team-fill, .pie-chart'
        );
        
        animatedElements.forEach(el => {
          el.style.animation = 'none';
          el.offsetHeight; // Trigger reflow
          el.style.animation = null;
        });
      } else {
        view.classList.remove('active');
      }
    });
  }
  
  function nextView() {
    currentViewIndex = (currentViewIndex + 1) % viewSequence.length;
    showView(viewSequence[currentViewIndex]);
  }
  
  // Initialize with first view
  showView(viewSequence[0]);
  
  // Auto-cycle if enabled
  if (autoCycle) {
    setInterval(nextView, cycleSpeed);
  }
})();
