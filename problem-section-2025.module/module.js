(function() {
  'use strict';

  // Dashboard animation data (4 views)
  const dashboardAnimations = [
    // View 1: Executive Overview - Metrics and funnel
    {
      v: "5.7.4",
      fr: 30,
      ip: 0,
      op: 150,
      w: 600,
      h: 450,
      nm: "Executive Overview",
      ddd: 0,
      assets: [],
      layers: [
        // Metric Card 1
        {
          ddd: 0,
          ind: 1,
          ty: 4,
          nm: "Metric 1",
          sr: 1,
          ks: {
            o: { 
              a: 1,
              k: [
                { t: 0, s: [0], e: [100] },
                { t: 15, s: [100] }
              ]
            },
            p: { 
              a: 1,
              k: [
                { t: 0, s: [100, -20, 0], e: [100, 60, 0] },
                { t: 15, s: [100, 60, 0] }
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
                  s: { a: 0, k: [120, 60] },
                  r: { a: 0, k: 6 }
                },
                {
                  ty: "fl",
                  c: { a: 0, k: [0.117, 0.161, 0.231, 1] },
                  o: { a: 0, k: 100 }
                },
                {
                  ty: "st",
                  c: { a: 0, k: [0.2, 0.254, 0.333, 1] },
                  o: { a: 0, k: 100 },
                  w: { a: 0, k: 1 }
                }
              ]
            }
          ],
          ip: 0,
          op: 150,
          st: 0
        },
        // Metric Card 2
        {
          ddd: 0,
          ind: 2,
          ty: 4,
          nm: "Metric 2",
          sr: 1,
          ks: {
            o: { 
              a: 1,
              k: [
                { t: 0, s: [0] },
                { t: 5, s: [0], e: [100] },
                { t: 20, s: [100] }
              ]
            },
            p: { 
              a: 1,
              k: [
                { t: 0, s: [240, -20, 0] },
                { t: 5, s: [240, -20, 0], e: [240, 60, 0] },
                { t: 20, s: [240, 60, 0] }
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
                  s: { a: 0, k: [120, 60] },
                  r: { a: 0, k: 6 }
                },
                {
                  ty: "fl",
                  c: { a: 0, k: [0.117, 0.161, 0.231, 1] },
                  o: { a: 0, k: 100 }
                },
                {
                  ty: "st",
                  c: { a: 0, k: [0.2, 0.254, 0.333, 1] },
                  o: { a: 0, k: 100 },
                  w: { a: 0, k: 1 }
                }
              ]
            }
          ],
          ip: 0,
          op: 150,
          st: 0
        },
        // Funnel Bar 1
        {
          ddd: 0,
          ind: 3,
          ty: 4,
          nm: "Funnel 1",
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
            p: { a: 0, k: [170, 200, 0] },
            s: { 
              a: 1,
              k: [
                { t: 30, s: [0, 100, 100], e: [100, 100, 100] },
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
                  s: { a: 0, k: [200, 18] },
                  r: { a: 0, k: 3 }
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
        // Funnel Bar 2
        {
          ddd: 0,
          ind: 4,
          ty: 4,
          nm: "Funnel 2",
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
            p: { a: 0, k: [170, 235, 0] },
            s: { 
              a: 1,
              k: [
                { t: 40, s: [0, 100, 100], e: [85, 100, 100] },
                { t: 60, s: [85, 100, 100] }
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
                  s: { a: 0, k: [200, 18] },
                  r: { a: 0, k: 3 }
                },
                {
                  ty: "fl",
                  c: { a: 0, k: [0.373, 0.576, 0.922, 1] },
                  o: { a: 0, k: 100 }
                }
              ]
            }
          ],
          ip: 0,
          op: 150,
          st: 0
        },
        // Funnel Bar 3
        {
          ddd: 0,
          ind: 5,
          ty: 4,
          nm: "Funnel 3",
          sr: 1,
          ks: {
            o: { 
              a: 1,
              k: [
                { t: 0, s: [0] },
                { t: 50, s: [0], e: [100] },
                { t: 60, s: [100] }
              ]
            },
            p: { a: 0, k: [170, 270, 0] },
            s: { 
              a: 1,
              k: [
                { t: 50, s: [0, 100, 100], e: [70, 100, 100] },
                { t: 70, s: [70, 100, 100] }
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
                  s: { a: 0, k: [200, 18] },
                  r: { a: 0, k: 3 }
                },
                {
                  ty: "fl",
                  c: { a: 0, k: [0.51, 0.333, 0.922, 1] },
                  o: { a: 0, k: 100 }
                }
              ]
            }
          ],
          ip: 0,
          op: 150,
          st: 0
        },
        // Funnel Bar 4
        {
          ddd: 0,
          ind: 6,
          ty: 4,
          nm: "Funnel 4",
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
            p: { a: 0, k: [170, 305, 0] },
            s: { 
              a: 1,
              k: [
                { t: 60, s: [0, 100, 100], e: [55, 100, 100] },
                { t: 80, s: [55, 100, 100] }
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
                  s: { a: 0, k: [200, 18] },
                  r: { a: 0, k: 3 }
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
        }
      ],
      markers: []
    },
    // View 2: Lead Disposition - Pie chart
    {
      v: "5.7.4",
      fr: 30,
      ip: 0,
      op: 120,
      w: 600,
      h: 450,
      nm: "Lead Disposition",
      ddd: 0,
      assets: [],
      layers: [
        // Pie Segment 1 (Green - 48%)
        {
          ddd: 0,
          ind: 1,
          ty: 4,
          nm: "Segment 1",
          sr: 1,
          ks: {
            o: { 
              a: 1,
              k: [
                { t: 0, s: [0], e: [100] },
                { t: 20, s: [100] }
              ]
            },
            r: { 
              a: 1,
              k: [
                { t: 0, s: [0], e: [173] },
                { t: 40, s: [173] }
              ]
            },
            p: { a: 0, k: [300, 180, 0] },
            s: { 
              a: 1,
              k: [
                { t: 0, s: [0, 0, 100], e: [100, 100, 100] },
                { t: 20, s: [100, 100, 100] }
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
                  s: { a: 0, k: [120, 120] }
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
        },
        // Pie Segment 2 (Blue - 32%)
        {
          ddd: 0,
          ind: 2,
          ty: 4,
          nm: "Segment 2",
          sr: 1,
          ks: {
            o: { 
              a: 1,
              k: [
                { t: 0, s: [0] },
                { t: 25, s: [0], e: [100] },
                { t: 35, s: [100] }
              ]
            },
            r: { 
              a: 1,
              k: [
                { t: 25, s: [173], e: [288] },
                { t: 50, s: [288] }
              ]
            },
            p: { a: 0, k: [300, 180, 0] },
            s: { 
              a: 1,
              k: [
                { t: 25, s: [0, 0, 100], e: [100, 100, 100] },
                { t: 35, s: [100, 100, 100] }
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
                  s: { a: 0, k: [120, 120] }
                },
                {
                  ty: "fl",
                  c: { a: 0, k: [0.373, 0.576, 0.922, 1] },
                  o: { a: 0, k: 100 }
                }
              ]
            }
          ],
          ip: 0,
          op: 120,
          st: 0
        },
        // Progress Bar 1
        {
          ddd: 0,
          ind: 3,
          ty: 4,
          nm: "Progress 1",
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
            p: { a: 0, k: [470, 150, 0] },
            s: { 
              a: 1,
              k: [
                { t: 60, s: [0, 100, 100], e: [94, 100, 100] },
                { t: 85, s: [94, 100, 100] }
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
                  s: { a: 0, k: [140, 8] },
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
          op: 120,
          st: 0
        },
        // Progress Bar 2
        {
          ddd: 0,
          ind: 4,
          ty: 4,
          nm: "Progress 2",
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
            p: { a: 0, k: [470, 190, 0] },
            s: { 
              a: 1,
              k: [
                { t: 65, s: [0, 100, 100], e: [87, 100, 100] },
                { t: 90, s: [87, 100, 100] }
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
                  s: { a: 0, k: [140, 8] },
                  r: { a: 0, k: 4 }
                },
                {
                  ty: "fl",
                  c: { a: 0, k: [0.373, 0.576, 0.922, 1] },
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
    // View 3: Pipeline Health - Conversion bars
    {
      v: "5.7.4",
      fr: 30,
      ip: 0,
      op: 150,
      w: 600,
      h: 450,
      nm: "Pipeline Health",
      ddd: 0,
      assets: [],
      layers: [
        // Conversion Bar 1
        {
          ddd: 0,
          ind: 1,
          ty: 4,
          nm: "Conv 1",
          sr: 1,
          ks: {
            o: { 
              a: 1,
              k: [
                { t: 0, s: [0] },
                { t: 20, s: [0], e: [100] },
                { t: 30, s: [100] }
              ]
            },
            p: { a: 0, k: [300, 120, 0] },
            s: { 
              a: 1,
              k: [
                { t: 20, s: [0, 100, 100], e: [72, 100, 100] },
                { t: 50, s: [72, 100, 100] }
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
                  s: { a: 0, k: [400, 22] },
                  r: { a: 0, k: 4 }
                },
                {
                  ty: "fl",
                  c: { a: 0, k: [0.373, 0.576, 0.922, 1] },
                  o: { a: 0, k: 100 }
                }
              ]
            }
          ],
          ip: 0,
          op: 150,
          st: 0
        },
        // Conversion Bar 2
        {
          ddd: 0,
          ind: 2,
          ty: 4,
          nm: "Conv 2",
          sr: 1,
          ks: {
            o: { 
              a: 1,
              k: [
                { t: 0, s: [0] },
                { t: 35, s: [0], e: [100] },
                { t: 45, s: [100] }
              ]
            },
            p: { a: 0, k: [300, 180, 0] },
            s: { 
              a: 1,
              k: [
                { t: 35, s: [0, 100, 100], e: [58, 100, 100] },
                { t: 65, s: [58, 100, 100] }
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
                  s: { a: 0, k: [400, 22] },
                  r: { a: 0, k: 4 }
                },
                {
                  ty: "fl",
                  c: { a: 0, k: [0.51, 0.333, 0.922, 1] },
                  o: { a: 0, k: 100 }
                }
              ]
            }
          ],
          ip: 0,
          op: 150,
          st: 0
        },
        // Conversion Bar 3
        {
          ddd: 0,
          ind: 3,
          ty: 4,
          nm: "Conv 3",
          sr: 1,
          ks: {
            o: { 
              a: 1,
              k: [
                { t: 0, s: [0] },
                { t: 50, s: [0], e: [100] },
                { t: 60, s: [100] }
              ]
            },
            p: { a: 0, k: [300, 240, 0] },
            s: { 
              a: 1,
              k: [
                { t: 50, s: [0, 100, 100], e: [68, 100, 100] },
                { t: 80, s: [68, 100, 100] }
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
                  s: { a: 0, k: [400, 22] },
                  r: { a: 0, k: 4 }
                },
                {
                  ty: "fl",
                  c: { a: 0, k: [0.298, 0.447, 0.69, 1] },
                  o: { a: 0, k: 100 }
                }
              ]
            }
          ],
          ip: 0,
          op: 150,
          st: 0
        },
        // Conversion Bar 4
        {
          ddd: 0,
          ind: 4,
          ty: 4,
          nm: "Conv 4",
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
            p: { a: 0, k: [300, 300, 0] },
            s: { 
              a: 1,
              k: [
                { t: 65, s: [0, 100, 100], e: [54, 100, 100] },
                { t: 95, s: [54, 100, 100] }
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
                  s: { a: 0, k: [400, 22] },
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
    },
    // View 4: Performance Summary - Team bars
    {
      v: "5.7.4",
      fr: 30,
      ip: 0,
      op: 150,
      w: 600,
      h: 450,
      nm: "Performance",
      ddd: 0,
      assets: [],
      layers: [
        // Team Bar 1 (Enterprise - 106%)
        {
          ddd: 0,
          ind: 1,
          ty: 4,
          nm: "Team 1",
          sr: 1,
          ks: {
            o: { 
              a: 1,
              k: [
                { t: 0, s: [0] },
                { t: 20, s: [0], e: [100] },
                { t: 30, s: [100] }
              ]
            },
            p: { a: 0, k: [300, 120, 0] },
            s: { 
              a: 1,
              k: [
                { t: 20, s: [0, 100, 100], e: [100, 100, 100] },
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
                  s: { a: 0, k: [450, 24] },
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
        // Success Badge 1
        {
          ddd: 0,
          ind: 2,
          ty: 4,
          nm: "Badge 1",
          sr: 1,
          ks: {
            o: { 
              a: 1,
              k: [
                { t: 0, s: [0] },
                { t: 35, s: [0], e: [100] },
                { t: 42, s: [100] }
              ]
            },
            r: { 
              a: 1,
              k: [
                { t: 35, s: [-20], e: [5] },
                { t: 40, s: [5], e: [-5] },
                { t: 45, s: [-5], e: [0] },
                { t: 50, s: [0] }
              ]
            },
            p: { a: 0, k: [520, 120, 0] },
            s: { 
              a: 1,
              k: [
                { t: 35, s: [0, 0, 100], e: [120, 120, 100] },
                { t: 40, s: [120, 120, 100], e: [100, 100, 100] },
                { t: 45, s: [100, 100, 100] }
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
                  s: { a: 0, k: [18, 18] }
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
        // Team Bar 2 (Mid-Market - 98%)
        {
          ddd: 0,
          ind: 3,
          ty: 4,
          nm: "Team 2",
          sr: 1,
          ks: {
            o: { 
              a: 1,
              k: [
                { t: 0, s: [0] },
                { t: 35, s: [0], e: [100] },
                { t: 45, s: [100] }
              ]
            },
            p: { a: 0, k: [300, 190, 0] },
            s: { 
              a: 1,
              k: [
                { t: 35, s: [0, 100, 100], e: [98, 100, 100] },
                { t: 65, s: [98, 100, 100] }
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
                  s: { a: 0, k: [450, 24] },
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
        // Team Bar 3 (SMB - 92%)
        {
          ddd: 0,
          ind: 4,
          ty: 4,
          nm: "Team 3",
          sr: 1,
          ks: {
            o: { 
              a: 1,
              k: [
                { t: 0, s: [0] },
                { t: 50, s: [0], e: [100] },
                { t: 60, s: [100] }
              ]
            },
            p: { a: 0, k: [300, 260, 0] },
            s: { 
              a: 1,
              k: [
                { t: 50, s: [0, 100, 100], e: [92, 100, 100] },
                { t: 80, s: [92, 100, 100] }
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
                  s: { a: 0, k: [450, 24] },
                  r: { a: 0, k: 4 }
                },
                {
                  ty: "fl",
                  c: { a: 0, k: [0.373, 0.576, 0.922, 1] },
                  o: { a: 0, k: 100 }
                }
              ]
            }
          ],
          ip: 0,
          op: 150,
          st: 0
        },
        // Team Bar 4 (Channel - 88%)
        {
          ddd: 0,
          ind: 5,
          ty: 4,
          nm: "Team 4",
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
            p: { a: 0, k: [300, 330, 0] },
            s: { 
              a: 1,
              k: [
                { t: 65, s: [0, 100, 100], e: [88, 100, 100] },
                { t: 95, s: [88, 100, 100] }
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
                  s: { a: 0, k: [450, 24] },
                  r: { a: 0, k: 4 }
                },
                {
                  ty: "fl",
                  c: { a: 0, k: [0.373, 0.576, 0.922, 1] },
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
  let currentViewIndex = 0;
  let cycleInterval = null;

  function loadDashboardView(index) {
    const container = document.getElementById('dashboardLottieAnimation');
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
      animationData: dashboardAnimations[index]
    });

    // Update indicators
    updateIndicators(index);
  }

  function updateIndicators(activeIndex) {
    const indicators = document.querySelectorAll('.view-indicator');
    indicators.forEach((indicator, i) => {
      if (i === activeIndex) {
        indicator.classList.add('active');
      } else {
        indicator.classList.remove('active');
      }
    });
  }

  function cycleViews() {
    currentViewIndex = (currentViewIndex + 1) % dashboardAnimations.length;
    loadDashboardView(currentViewIndex);
  }

  function init() {
    if (!window.lottie) {
      console.error('Lottie library not loaded');
      return;
    }

    // Load first view
    loadDashboardView(0);

    // Setup indicator click handlers
    const indicators = document.querySelectorAll('.view-indicator');
    indicators.forEach((indicator, index) => {
      indicator.addEventListener('click', function() {
        clearInterval(cycleInterval);
        currentViewIndex = index;
        loadDashboardView(index);
        // Restart cycling after manual selection
        cycleInterval = setInterval(cycleViews, 4000);
      });
    });

    // Start auto-cycling
    cycleInterval = setInterval(cycleViews, 4000);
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
