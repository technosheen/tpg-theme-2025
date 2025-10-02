(function() {
  'use strict';

  let currentViewIndex = 0;
  let cycleTimeout = null;

  // View configuration with delays
  const viewSequence = [
    { id: 'view-overview', delay: 3000 },
    { id: 'view-disposition', delay: 3500 },
    { id: 'view-pipeline', delay: 3500 },
    { id: 'view-performance', delay: 3500 }
  ];

  // Animate elements when view becomes active
  function animateViewElements(viewId) {
    const view = document.getElementById(viewId);
    if (!view) return;

    // Animate metric cards
    const metricCards = view.querySelectorAll('.metric-card');
    metricCards.forEach((card, index) => {
      const delay = parseFloat(card.getAttribute('data-delay') || 0);
      setTimeout(() => {
        card.classList.add('animate-in');
      }, delay * 1000);
    });

    // Animate funnel bars (Overview view)
    const funnelItems = view.querySelectorAll('.funnel-item');
    funnelItems.forEach((item, index) => {
      const delay = parseFloat(item.getAttribute('data-delay') || 0);
      setTimeout(() => {
        item.classList.add('animate-in');
        const bar = item.querySelector('.funnel-bar');
        if (bar) {
          const width = bar.getAttribute('data-width');
          bar.style.width = width + '%';
          bar.classList.add('animated');
        }
      }, delay * 1000);
    });

    // Animate opportunity items (Overview view)
    const oppItems = view.querySelectorAll('.opportunity-item');
    oppItems.forEach((item, index) => {
      const delay = parseFloat(item.getAttribute('data-delay') || 0);
      setTimeout(() => {
        item.classList.add('animate-in');
      }, delay * 1000);
    });

    // Animate pie chart (Disposition view)
    const pieChart = view.querySelector('.pie-chart');
    if (pieChart) {
      setTimeout(() => {
        pieChart.classList.add('animate-in');
      }, 100);
    }

    // Animate quality items (Disposition view)
    const qualityItems = view.querySelectorAll('.quality-item');
    qualityItems.forEach((item, index) => {
      const delay = parseFloat(item.getAttribute('data-delay') || 0);
      setTimeout(() => {
        item.classList.add('animate-in');
        const progressFill = item.querySelector('.progress-fill');
        if (progressFill) {
          const width = progressFill.getAttribute('data-width');
          progressFill.style.width = width + '%';
          progressFill.classList.add('animated');
        }
      }, (0.3 + delay) * 1000);
    });

    // Animate conversion bars (Pipeline view)
    const conversionItems = view.querySelectorAll('.conversion-item');
    conversionItems.forEach((item, index) => {
      setTimeout(() => {
        const fill = item.querySelector('.conversion-fill');
        if (fill) {
          const width = fill.getAttribute('data-width');
          fill.style.width = width + '%';
          fill.classList.add('animated');
        }
      }, (0.2 + index * 0.1) * 1000);
    });

    // Animate team bars (Performance view)
    const teamItems = view.querySelectorAll('.team-item');
    teamItems.forEach((item, index) => {
      setTimeout(() => {
        const fill = item.querySelector('.team-fill');
        if (fill) {
          const width = fill.getAttribute('data-width');
          fill.style.width = width + '%';
          fill.classList.add('animated');
        }
      }, (0.2 + index * 0.1) * 1000);
    });
  }

  // Reset animations for a view
  function resetViewAnimations(viewId) {
    const view = document.getElementById(viewId);
    if (!view) return;

    // Reset metric cards
    view.querySelectorAll('.metric-card').forEach(card => {
      card.classList.remove('animate-in');
    });

    // Reset funnel items
    view.querySelectorAll('.funnel-item').forEach(item => {
      item.classList.remove('animate-in');
      const bar = item.querySelector('.funnel-bar');
      if (bar) {
        bar.style.width = '0';
        bar.classList.remove('animated');
      }
    });

    // Reset opportunity items
    view.querySelectorAll('.opportunity-item').forEach(item => {
      item.classList.remove('animate-in');
    });

    // Reset pie chart
    const pieChart = view.querySelector('.pie-chart');
    if (pieChart) {
      pieChart.classList.remove('animate-in');
    }

    // Reset quality items
    view.querySelectorAll('.quality-item').forEach(item => {
      item.classList.remove('animate-in');
      const progressFill = item.querySelector('.progress-fill');
      if (progressFill) {
        progressFill.style.width = '0';
        progressFill.classList.remove('animated');
      }
    });

    // Reset conversion bars
    view.querySelectorAll('.conversion-fill').forEach(fill => {
      fill.style.width = '0';
      fill.classList.remove('animated');
    });

    // Reset team bars
    view.querySelectorAll('.team-fill').forEach(fill => {
      fill.style.width = '0';
      fill.classList.remove('animated');
    });
  }

  // Switch to a specific view
  function switchToView(index) {
    // Remove active class from all views
    viewSequence.forEach((view, i) => {
      const element = document.getElementById(view.id);
      if (element) {
        element.classList.remove('active');
        if (i !== index) {
          resetViewAnimations(view.id);
        }
      }
    });

    // Add active class to current view
    const currentView = viewSequence[index];
    const currentElement = document.getElementById(currentView.id);
    if (currentElement) {
      currentElement.classList.add('active');
      
      // Animate elements in the view
      setTimeout(() => {
        animateViewElements(currentView.id);
      }, 100);
    }
  }

  // Cycle through views
  function cycleViews() {
    switchToView(currentViewIndex);

    const currentView = viewSequence[currentViewIndex];
    cycleTimeout = setTimeout(() => {
      currentViewIndex = (currentViewIndex + 1) % viewSequence.length;
      cycleViews();
    }, currentView.delay);
  }

  // Initialize the dashboard cycling
  function init() {
    if (document.readyState === 'loading') {
      document.addEventListener('DOMContentLoaded', function() {
        cycleViews();
      });
    } else {
      cycleViews();
    }
  }

  // Clean up on page unload
  window.addEventListener('beforeunload', function() {
    if (cycleTimeout) {
      clearTimeout(cycleTimeout);
    }
  });

  init();
})();
