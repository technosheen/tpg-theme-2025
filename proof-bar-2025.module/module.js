(function() {
  'use strict';

  // Client logos data
  const clientLogos = [
    "Broadcom", "Island", "Seagate", "HID Global", "Hexagon ETQ", 
    "Threat Modeler", "LRN", "AuthID", "Carasoft", "TD Synnex",
    "Westcon", "Invictus Capital", "Taleo Capital", "Falfurrias Capital Partners"
  ];

  // Generate 60 logos for perfect grid alignment (LCM of 2,3,4,5,6)
  function generateLogos() {
    const extendedLogos = [];
    while (extendedLogos.length < 60) {
      extendedLogos.push(...clientLogos);
    }
    return extendedLogos.slice(0, 60);
  }

  // Create logo grid HTML
  function createLogoGrid(logos) {
    const grid = document.createElement('div');
    grid.className = 'logo-grid';
    
    logos.forEach((logo, index) => {
      const card = document.createElement('div');
      card.className = 'logo-card';
      card.setAttribute('data-testid', `text-client-logo-${index}`);
      
      const text = document.createElement('span');
      text.className = 'logo-text';
      text.textContent = logo;
      
      card.appendChild(text);
      grid.appendChild(card);
    });
    
    return grid;
  }

  // Initialize logo scroll
  function initLogoScroll() {
    const container = document.getElementById('logoScrollInner');
    if (!container) return;
    
    const logos = generateLogos();
    
    // Create 3 sets of logos for seamless looping
    for (let i = 0; i < 3; i++) {
      const grid = createLogoGrid(logos);
      container.appendChild(grid);
    }
  }

  // Intersection Observer for comparison section
  function initComparisonObserver() {
    const comparisonSection = document.getElementById('comparisonSection');
    const comparisonTable = document.getElementById('comparisonTable');
    
    if (!comparisonSection || !comparisonTable) return;
    
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          comparisonSection.classList.add('visible');
          comparisonTable.classList.add('visible');
        }
      });
    }, {
      threshold: 0.1,
      rootMargin: '-50px'
    });
    
    observer.observe(comparisonSection);
  }

  // Initialize when DOM is ready
  function init() {
    if (document.readyState === 'loading') {
      document.addEventListener('DOMContentLoaded', function() {
        initLogoScroll();
        initComparisonObserver();
      });
    } else {
      initLogoScroll();
      initComparisonObserver();
    }
  }

  init();
})();
