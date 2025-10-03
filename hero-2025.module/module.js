(function() {
  'use strict';

  // Animation data embedded directly (simplified Lottie JSON)
  const animations = [
    // Animation 1: AI Dialer with pulsing hub
    {
      v: "5.7.4",
      fr: 30,
      ip: 0,
      op: 120,
      w: 400,
      h: 300,
      nm: "AI Dialer",
      ddd: 0,
      assets: [],
      layers: [
        {
          ddd: 0,
          ind: 1,
          ty: 4,
          nm: "AI Hub",
          sr: 1,
          ks: {
            o: { a: 0, k: 100 },
            r: { a: 0, k: 0 },
            p: { a: 0, k: [200, 150, 0] },
            a: { a: 0, k: [0, 0, 0] },
            s: { 
              a: 1,
              k: [
                { t: 0, s: [100, 100, 100], e: [110, 110, 100] },
                { t: 30, s: [110, 110, 100], e: [100, 100, 100] },
                { t: 60, s: [100, 100, 100], e: [110, 110, 100] },
                { t: 90, s: [110, 110, 100], e: [100, 100, 100] },
                { t: 120, s: [100, 100, 100] }
              ]
            }
          },
          ao: 0,
          shapes: [
            {
              ty: "gr",
              it: [
                {
                  ty: "el",
                  p: { a: 0, k: [0, 0] },
                  s: { a: 0, k: [80, 80] }
                },
                {
                  ty: "fl",
                  c: { a: 0, k: [0.976, 0.592, 0.329, 1] },
                  o: { a: 0, k: 100 }
                }
              ],
              nm: "Circle"
            }
          ],
          ip: 0,
          op: 120,
          st: 0
        },
        {
          ddd: 0,
          ind: 2,
          ty: 4,
          nm: "Pulse",
          sr: 1,
          ks: {
            o: { 
              a: 1,
              k: [
                { t: 0, s: [100], e: [0] },
                { t: 60, s: [0], e: [100] },
                { t: 120, s: [100] }
              ]
            },
            p: { a: 0, k: [200, 150, 0] },
            s: { 
              a: 1,
              k: [
                { t: 0, s: [100, 100, 100], e: [150, 150, 100] },
                { t: 60, s: [150, 150, 100], e: [100, 100, 100] },
                { t: 120, s: [100, 100, 100] }
              ]
            }
          },
          ao: 0,
          shapes: [
            {
              ty: "gr",
              it: [
                {
                  ty: "el",
                  p: { a: 0, k: [0, 0] },
                  s: { a: 0, k: [90, 90] }
                },
                {
                  ty: "st",
                  c: { a: 0, k: [0.976, 0.592, 0.329, 0.6] },
                  o: { a: 0, k: 100 },
                  w: { a: 0, k: 3 }
                }
              ]
            }
          ],
          ip: 0,
          op: 120,
          st: 0
        }
      ],
      markers: []
    },
    // Animation 2: Conversation bubbles
    {
      v: "5.7.4",
      fr: 30,
      ip: 0,
      op: 90,
      w: 400,
      h: 300,
      nm: "Conversation",
      ddd: 0,
      assets: [],
      layers: [
        {
          ddd: 0,
          ind: 1,
          ty: 4,
          nm: "Message 1",
          sr: 1,
          ks: {
            o: { 
              a: 1,
              k: [
                { t: 0, s: [0], e: [100] },
                { t: 10, s: [100] }
              ]
            },
            p: { 
              a: 1,
              k: [
                { t: 0, s: [350, 80, 0], e: [300, 80, 0] },
                { t: 10, s: [300, 80, 0] }
              ]
            },
            s: { a: 0, k: [100, 100, 100] }
          },
          ao: 0,
          shapes: [
            {
              ty: "gr",
              it: [
                {
                  ty: "rc",
                  p: { a: 0, k: [0, 0] },
                  s: { a: 0, k: [180, 40] },
                  r: { a: 0, k: 12 }
                },
                {
                  ty: "fl",
                  c: { a: 0, k: [0.863, 0.988, 0.914, 1] },
                  o: { a: 0, k: 100 }
                }
              ]
            }
          ],
          ip: 0,
          op: 90,
          st: 0
        },
        {
          ddd: 0,
          ind: 2,
          ty: 4,
          nm: "Message 2",
          sr: 1,
          ks: {
            o: { 
              a: 1,
              k: [
                { t: 0, s: [0] },
                { t: 30, s: [0], e: [100] },
                { t: 40, s: [100] }
              ]
            },
            p: { 
              a: 1,
              k: [
                { t: 0, s: [50, 150, 0] },
                { t: 30, s: [50, 150, 0], e: [100, 150, 0] },
                { t: 40, s: [100, 150, 0] }
              ]
            },
            s: { a: 0, k: [100, 100, 100] }
          },
          ao: 0,
          shapes: [
            {
              ty: "gr",
              it: [
                {
                  ty: "rc",
                  p: { a: 0, k: [0, 0] },
                  s: { a: 0, k: [180, 40] },
                  r: { a: 0, k: 12 }
                },
                {
                  ty: "fl",
                  c: { a: 0, k: [0.859, 0.918, 0.996, 1] },
                  o: { a: 0, k: 100 }
                }
              ]
            }
          ],
          ip: 0,
          op: 90,
          st: 0
        },
        {
          ddd: 0,
          ind: 3,
          ty: 4,
          nm: "Message 3",
          sr: 1,
          ks: {
            o: { 
              a: 1,
              k: [
                { t: 0, s: [0] },
                { t: 60, s: [0], e: [100] },
                { t: 70, s: [100] }
              ]
            },
            p: { 
              a: 1,
              k: [
                { t: 0, s: [350, 220, 0] },
                { t: 60, s: [350, 220, 0], e: [300, 220, 0] },
                { t: 70, s: [300, 220, 0] }
              ]
            },
            s: { a: 0, k: [100, 100, 100] }
          },
          ao: 0,
          shapes: [
            {
              ty: "gr",
              it: [
                {
                  ty: "rc",
                  p: { a: 0, k: [0, 0] },
                  s: { a: 0, k: [160, 40] },
                  r: { a: 0, k: 12 }
                },
                {
                  ty: "fl",
                  c: { a: 0, k: [0.863, 0.988, 0.914, 1] },
                  o: { a: 0, k: 100 }
                }
              ]
            }
          ],
          ip: 0,
          op: 90,
          st: 0
        }
      ],
      markers: []
    },
    // Animation 3: Calendar booking
    {
      v: "5.7.4",
      fr: 30,
      ip: 0,
      op: 90,
      w: 320,
      h: 320,
      nm: "Calendar",
      ddd: 0,
      assets: [],
      layers: [
        {
          ddd: 0,
          ind: 1,
          ty: 4,
          nm: "Base",
          sr: 1,
          ks: {
            o: { a: 0, k: 100 },
            p: { a: 0, k: [160, 160, 0] },
            s: { a: 0, k: [100, 100, 100] }
          },
          ao: 0,
          shapes: [
            {
              ty: "gr",
              it: [
                {
                  ty: "rc",
                  p: { a: 0, k: [0, 0] },
                  s: { a: 0, k: [260, 260] },
                  r: { a: 0, k: 12 }
                },
                {
                  ty: "st",
                  c: { a: 0, k: [0.898, 0.906, 0.922, 1] },
                  o: { a: 0, k: 100 },
                  w: { a: 0, k: 2 }
                },
                {
                  ty: "fl",
                  c: { a: 0, k: [1, 1, 1, 1] },
                  o: { a: 0, k: 100 }
                }
              ]
            }
          ],
          ip: 0,
          op: 90,
          st: 0
        },
        {
          ddd: 0,
          ind: 2,
          ty: 4,
          nm: "Highlight",
          sr: 1,
          ks: {
            o: { 
              a: 1,
              k: [
                { t: 0, s: [0] },
                { t: 40, s: [0], e: [100] },
                { t: 55, s: [100] }
              ]
            },
            p: { a: 0, k: [160, 140, 0] },
            s: { 
              a: 1,
              k: [
                { t: 0, s: [95, 95, 100] },
                { t: 40, s: [95, 95, 100], e: [100, 100, 100] },
                { t: 50, s: [100, 100, 100] }
              ]
            }
          },
          ao: 0,
          shapes: [
            {
              ty: "gr",
              it: [
                {
                  ty: "rc",
                  p: { a: 0, k: [0, 0] },
                  s: { a: 0, k: [200, 28] },
                  r: { a: 0, k: 6 }
                },
                {
                  ty: "fl",
                  c: { a: 0, k: [0.976, 0.451, 0.086, 1] },
                  o: { a: 0, k: 100 }
                }
              ]
            }
          ],
          ip: 0,
          op: 90,
          st: 0
        },
        {
          ddd: 0,
          ind: 3,
          ty: 4,
          nm: "Check",
          sr: 1,
          ks: {
            o: { 
              a: 1,
              k: [
                { t: 0, s: [0] },
                { t: 65, s: [0], e: [100] },
                { t: 75, s: [100] }
              ]
            },
            r: { 
              a: 1,
              k: [
                { t: 65, s: [-180], e: [0] },
                { t: 75, s: [0] }
              ]
            },
            p: { a: 0, k: [280, 50, 0] },
            s: { 
              a: 1,
              k: [
                { t: 65, s: [0, 0, 100], e: [130, 130, 100] },
                { t: 70, s: [130, 130, 100], e: [100, 100, 100] },
                { t: 75, s: [100, 100, 100] }
              ]
            }
          },
          ao: 0,
          shapes: [
            {
              ty: "gr",
              it: [
                {
                  ty: "el",
                  p: { a: 0, k: [0, 0] },
                  s: { a: 0, k: [32, 32] }
                },
                {
                  ty: "fl",
                  c: { a: 0, k: [0.133, 0.773, 0.365, 1] },
                  o: { a: 0, k: 100 }
                }
              ]
            }
          ],
          ip: 0,
          op: 90,
          st: 0
        }
      ],
      markers: []
    },
    // Animation 4: CRM Opportunity (green success state)
    {
      v: "5.7.4",
      fr: 30,
      ip: 0,
      op: 120,
      w: 420,
      h: 320,
      nm: "CRM",
      ddd: 0,
      assets: [],
      layers: [
        {
          ddd: 0,
          ind: 1,
          ty: 4,
          nm: "Card",
          sr: 1,
          ks: {
            o: { a: 0, k: 100 },
            p: { a: 0, k: [210, 160, 0] },
            s: { a: 0, k: [100, 100, 100] }
          },
          ao: 0,
          shapes: [
            {
              ty: "gr",
              it: [
                {
                  ty: "rc",
                  p: { a: 0, k: [0, 0] },
                  s: { a: 0, k: [380, 260] },
                  r: { a: 0, k: 12 }
                },
                {
                  ty: "st",
                  c: { a: 0, k: [0.133, 0.773, 0.365, 1] },
                  o: { a: 0, k: 100 },
                  w: { a: 0, k: 3 }
                },
                {
                  ty: "fl",
                  c: { a: 0, k: [1, 1, 1, 1] },
                  o: { a: 0, k: 100 }
                }
              ]
            }
          ],
          ip: 0,
          op: 120,
          st: 0
        },
        {
          ddd: 0,
          ind: 2,
          ty: 4,
          nm: "Badge",
          sr: 1,
          ks: {
            o: { 
              a: 1,
              k: [
                { t: 0, s: [0] },
                { t: 40, s: [0], e: [100] },
                { t: 50, s: [100] }
              ]
            },
            r: { 
              a: 1,
              k: [
                { t: 40, s: [-180], e: [10] },
                { t: 50, s: [10], e: [-10] },
                { t: 60, s: [-10], e: [0] },
                { t: 70, s: [0] }
              ]
            },
            p: { a: 0, k: [380, 50, 0] },
            s: { 
              a: 1,
              k: [
                { t: 40, s: [0, 0, 100], e: [130, 130, 100] },
                { t: 50, s: [130, 130, 100], e: [110, 110, 100] },
                { t: 60, s: [110, 110, 100], e: [100, 100, 100] },
                { t: 70, s: [100, 100, 100] }
              ]
            }
          },
          ao: 0,
          shapes: [
            {
              ty: "gr",
              it: [
                {
                  ty: "rc",
                  p: { a: 0, k: [0, 0] },
                  s: { a: 0, k: [48, 48] },
                  r: { a: 0, k: 8 }
                },
                {
                  ty: "fl",
                  c: { a: 0, k: [0.133, 0.773, 0.365, 1] },
                  o: { a: 0, k: 100 }
                }
              ]
            }
          ],
          ip: 0,
          op: 120,
          st: 0
        }
      ],
      markers: []
    },
    // Animation 5: Pipeline chart with bars growing
    {
      v: "5.7.4",
      fr: 30,
      ip: 0,
      op: 150,
      w: 400,
      h: 280,
      nm: "Pipeline",
      ddd: 0,
      assets: [],
      layers: [
        {
          ddd: 0,
          ind: 1,
          ty: 4,
          nm: "Bar1 Target",
          sr: 1,
          ks: {
            o: { a: 0, k: 100 },
            p: { a: 0, k: [100, 180, 0] },
            s: { 
              a: 1,
              k: [
                { t: 0, s: [100, 0, 100], e: [100, 80, 100] },
                { t: 30, s: [100, 80, 100] }
              ]
            }
          },
          ao: 0,
          shapes: [
            {
              ty: "gr",
              it: [
                {
                  ty: "rc",
                  p: { a: 0, k: [0, 0] },
                  s: { a: 0, k: [32, 80] },
                  r: { a: 0, k: 4 }
                },
                {
                  ty: "fl",
                  c: { a: 0, k: [0.976, 0.451, 0.086, 1] },
                  o: { a: 0, k: 100 }
                }
              ]
            }
          ],
          ip: 0,
          op: 150,
          st: 0
        },
        {
          ddd: 0,
          ind: 2,
          ty: 4,
          nm: "Bar1 Actual",
          sr: 1,
          ks: {
            o: { a: 0, k: 100 },
            p: { a: 0, k: [140, 180, 0] },
            s: { 
              a: 1,
              k: [
                { t: 10, s: [100, 0, 100], e: [100, 95, 100] },
                { t: 40, s: [100, 95, 100] }
              ]
            }
          },
          ao: 0,
          shapes: [
            {
              ty: "gr",
              it: [
                {
                  ty: "rc",
                  p: { a: 0, k: [0, 0] },
                  s: { a: 0, k: [32, 95] },
                  r: { a: 0, k: 4 }
                },
                {
                  ty: "fl",
                  c: { a: 0, k: [0.133, 0.773, 0.365, 1] },
                  o: { a: 0, k: 100 }
                }
              ]
            }
          ],
          ip: 0,
          op: 150,
          st: 0
        },
        {
          ddd: 0,
          ind: 3,
          ty: 4,
          nm: "Bar2 Target",
          sr: 1,
          ks: {
            o: { a: 0, k: 100 },
            p: { a: 0, k: [200, 180, 0] },
            s: { 
              a: 1,
              k: [
                { t: 20, s: [100, 0, 100], e: [100, 90, 100] },
                { t: 50, s: [100, 90, 100] }
              ]
            }
          },
          ao: 0,
          shapes: [
            {
              ty: "gr",
              it: [
                {
                  ty: "rc",
                  p: { a: 0, k: [0, 0] },
                  s: { a: 0, k: [32, 90] },
                  r: { a: 0, k: 4 }
                },
                {
                  ty: "fl",
                  c: { a: 0, k: [0.976, 0.451, 0.086, 1] },
                  o: { a: 0, k: 100 }
                }
              ]
            }
          ],
          ip: 0,
          op: 150,
          st: 0
        },
        {
          ddd: 0,
          ind: 4,
          ty: 4,
          nm: "Bar2 Actual",
          sr: 1,
          ks: {
            o: { a: 0, k: 100 },
            p: { a: 0, k: [240, 180, 0] },
            s: { 
              a: 1,
              k: [
                { t: 30, s: [100, 0, 100], e: [100, 110, 100] },
                { t: 60, s: [100, 110, 100] }
              ]
            }
          },
          ao: 0,
          shapes: [
            {
              ty: "gr",
              it: [
                {
                  ty: "rc",
                  p: { a: 0, k: [0, 0] },
                  s: { a: 0, k: [32, 110] },
                  r: { a: 0, k: 4 }
                },
                {
                  ty: "fl",
                  c: { a: 0, k: [0.133, 0.773, 0.365, 1] },
                  o: { a: 0, k: 100 }
                }
              ]
            }
          ],
          ip: 0,
          op: 150,
          st: 0
        },
        {
          ddd: 0,
          ind: 5,
          ty: 4,
          nm: "Bar3 Target",
          sr: 1,
          ks: {
            o: { a: 0, k: 100 },
            p: { a: 0, k: [300, 180, 0] },
            s: { 
              a: 1,
              k: [
                { t: 40, s: [100, 0, 100], e: [100, 100, 100] },
                { t: 70, s: [100, 100, 100] }
              ]
            }
          },
          ao: 0,
          shapes: [
            {
              ty: "gr",
              it: [
                {
                  ty: "rc",
                  p: { a: 0, k: [0, 0] },
                  s: { a: 0, k: [32, 100] },
                  r: { a: 0, k: 4 }
                },
                {
                  ty: "fl",
                  c: { a: 0, k: [0.976, 0.451, 0.086, 1] },
                  o: { a: 0, k: 100 }
                }
              ]
            }
          ],
          ip: 0,
          op: 150,
          st: 0
        },
        {
          ddd: 0,
          ind: 6,
          ty: 4,
          nm: "Bar3 Actual",
          sr: 1,
          ks: {
            o: { a: 0, k: 100 },
            p: { a: 0, k: [340, 180, 0] },
            s: { 
              a: 1,
              k: [
                { t: 50, s: [100, 0, 100], e: [100, 130, 100] },
                { t: 90, s: [100, 130, 100] }
              ]
            }
          },
          ao: 0,
          shapes: [
            {
              ty: "gr",
              it: [
                {
                  ty: "rc",
                  p: { a: 0, k: [0, 0] },
                  s: { a: 0, k: [32, 130] },
                  r: { a: 0, k: 4 }
                },
                {
                  ty: "fl",
                  c: { a: 0, k: [0.133, 0.773, 0.365, 1] },
                  o: { a: 0, k: 100 }
                }
              ]
            }
          ],
          ip: 0,
          op: 150,
          st: 0
        }
      ],
      markers: []
    }
  ];

  let currentAnimation = null;
  let currentIndex = 0;
  let cycleInterval = null;

  function loadAnimation(index) {
    const container = document.getElementById('heroLottieAnimation');
    if (!container) return;

    // Destroy previous animation
    if (currentAnimation) {
      currentAnimation.destroy();
    }

    // Load new animation
    currentAnimation = lottie.loadAnimation({
      container: container,
      renderer: 'svg',
      loop: true,
      autoplay: true,
      animationData: animations[index]
    });

    // Update indicators
    updateIndicators(index);
  }

  function updateIndicators(activeIndex) {
    const indicators = document.querySelectorAll('.indicator');
    indicators.forEach((indicator, i) => {
      if (i === activeIndex) {
        indicator.classList.add('active');
      } else {
        indicator.classList.remove('active');
      }
    });
  }

  function cycleAnimations() {
    currentIndex = (currentIndex + 1) % animations.length;
    loadAnimation(currentIndex);
  }

  function init() {
    if (!window.lottie) {
      console.error('Lottie library not loaded');
      return;
    }

    // Load first animation
    loadAnimation(0);

    // Setup indicator click handlers
    const indicators = document.querySelectorAll('.indicator');
    indicators.forEach((indicator, index) => {
      indicator.addEventListener('click', function() {
        clearInterval(cycleInterval);
        currentIndex = index;
        loadAnimation(index);
        // Restart cycling after manual selection
        cycleInterval = setInterval(cycleAnimations, 4000);
      });
    });

    // Start auto-cycling
    cycleInterval = setInterval(cycleAnimations, 4000);
  }

  // Initialize when DOM is ready
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }

  // Cleanup on page unload
  window.addEventListener('beforeunload', function() {
    if (cycleInterval) {
      clearInterval(cycleInterval);
    }
    if (currentAnimation) {
      currentAnimation.destroy();
    }
  });
})();
