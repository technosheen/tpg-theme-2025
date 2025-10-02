(function() {
  'use strict';

  // Accordion functionality
  function initAccordion() {
    const trigger = document.getElementById('accordionTrigger');
    const content = document.getElementById('accordionContent');
    const chevron = document.getElementById('accordionChevron');
    const costCards = document.querySelectorAll('.cost-card');
    
    if (!trigger || !content || !chevron) return;
    
    let isOpen = false;
    
    trigger.addEventListener('click', function() {
      isOpen = !isOpen;
      
      if (isOpen) {
        content.classList.add('open');
        chevron.classList.add('rotated');
        
        // Animate cost cards when opened
        costCards.forEach((card, index) => {
          setTimeout(() => {
            card.style.transition = `opacity 0.3s ease ${index * 0.05}s, transform 0.3s ease ${index * 0.05}s`;
            card.classList.add('visible');
          }, 100);
        });
      } else {
        content.classList.remove('open');
        chevron.classList.remove('rotated');
        
        // Reset cost cards
        costCards.forEach(card => {
          card.classList.remove('visible');
        });
      }
    });
  }

  // Intersection Observer for scroll animations
  function initScrollAnimations() {
    const elements = [
      { id: 'sectionHeader', delay: 0 },
      { id: 'costSummary', delay: 200 },
      { id: 'accordionWrapper', delay: 400 },
      { id: 'solutionCard', delay: 600 }
    ];
    
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          setTimeout(() => {
            entry.target.classList.add('visible');
            
            // Trigger cost bar animations if it's the cost summary
            if (entry.target.id === 'costSummary') {
              const visibleBar = document.getElementById('visibleBar');
              const hiddenBar = document.getElementById('hiddenBar');
              const ratioPill = document.getElementById('ratioPill');
              
              if (visibleBar) visibleBar.classList.add('slide-in');
              if (hiddenBar) hiddenBar.classList.add('slide-in');
              if (ratioPill) {
                setTimeout(() => {
                  ratioPill.classList.add('visible');
                }, 500);
              }
            }
          }, entry.target.dataset.delay || 0);
          
          observer.unobserve(entry.target);
        }
      });
    }, {
      threshold: 0.1,
      rootMargin: '-50px'
    });
    
    elements.forEach(item => {
      const element = document.getElementById(item.id);
      if (element) {
        element.dataset.delay = item.delay;
        observer.observe(element);
      }
    });
  }

  // Initialize when DOM is ready
  function init() {
    if (document.readyState === 'loading') {
      document.addEventListener('DOMContentLoaded', function() {
        initAccordion();
        initScrollAnimations();
      });
    } else {
      initAccordion();
      initScrollAnimations();
    }
  }

  init();
})();
