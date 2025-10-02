# Executive Dashboard 2025 - TPG HubSpot Module

A Bloomberg terminal-style executive dashboard module for HubSpot CMS featuring real-time metrics visualization, animated charts, and auto-cycling views.

## Module Structure

```
executive-dashboard-2025.module/
├── meta.json          # Module configuration
├── fields.json        # Editable fields definition
├── module.html        # HubL template
├── module.css         # Dark theme styles
├── module.js          # Auto-cycling JavaScript
└── README.md          # This file
```

## Features

- **Editable Content Fields:**
  - Section title and subtitle
  - Two description paragraphs (rich text)
  - Highlighted conclusion text (orange brand color)
  - Auto-cycle toggle and speed control

- **4 Auto-Cycling Dashboard Views:**
  
  **1. Executive Overview**
  - 4 key metrics with trend indicators (Total Pipeline, Avg Deal Size, Win Rate, Sales Cycle)
  - Animated funnel chart showing pipeline by stage
  - Top opportunities list with values

  **2. Lead Disposition**
  - 4 status breakdown cards (Qualified, Nurturing, Disqualified, Unresponsive)
  - Animated pie chart with conic gradient
  - Lead quality score progress bars

  **3. Pipeline Health**
  - 4 health metrics with status indicators
  - Stage conversion rates with animated progress bars
  - Color-coded performance levels

  **4. Performance Summary**
  - 4 performance metrics (Quota, Forecast, Booked Revenue, At Risk)
  - Team performance vs targets with animated bars
  - Achievement percentage tracking

- **Visual Design:**
  - Dark slate theme (#0f172a background)
  - Smooth fade transitions between views
  - Animated metrics cards with slide-up effects
  - Progress bars with width expansion animations
  - Hover effects on interactive elements
  - Orange brand accent (hsl(25, 95%, 53%))

- **Responsive Layout:**
  - Mobile-first approach
  - Grid layout adapts to screen size
  - Optimized for desktop and tablet viewing

## Installation

### Using HubSpot CLI

Upload the module to your HubSpot portal:
```bash
hs upload executive-dashboard-2025.module executive-dashboard-2025.module
```

### Using Design Manager

1. Create a new module in Design Manager
2. Copy the contents of each file into the corresponding sections

## Customization

### Editable Fields

All content is editable through the HubSpot page editor:

1. **Section Title**: Main headline
2. **Section Subtitle**: Supporting headline
3. **Description Paragraphs**: Two rich text descriptions
4. **Highlight Text**: Text that appears in orange
5. **Conclusion Text**: Final statement text
6. **Auto-Cycle**: Toggle automatic view rotation
7. **Cycle Speed**: Duration each view displays (in seconds)

### Dashboard Data

To customize the metrics and data shown in the dashboard, edit the values directly in `module.html`:

- Metric values, percentages, and labels
- Chart data (pipeline stages, conversion rates, team names)
- Color schemes for different metrics
- Status indicators and trends

### Animation Timing

Adjust animation speeds and delays in `module.css`:

```css
.metric-card[data-index="0"] { animation-delay: 0.1s; }
.funnel-bar[data-width="100"] .funnel-fill { animation-delay: 0s; }
.quality-item[data-score="94"] .quality-fill { animation-delay: 0.3s; }
```

### View Cycle Speed

The default cycle speed is 3.5 seconds per view. Modify in `module.js`:

```javascript
const cycleSpeed = 3500; // milliseconds
```

Or control it via the HubSpot editor using the "Cycle Speed" field.

### Color Customization

The orange brand color is set to `hsl(25, 95%, 53%)`. To change:

1. Update `.highlight-text` in `module.css`
2. Update `.metric-change.positive` color
3. Update any orange accent elements

Chart colors can be customized in the CSS:
- Blue: `#3b82f6`
- Purple: `#a855f7`
- Indigo: `#6366f1`
- Green: `#22c55e`
- Red: `#ef4444`

## Content Types

This module is available for:
- Site Pages
- Landing Pages

To enable for other content types, modify the `content_types` array in `meta.json`.

## Browser Support

- Modern browsers (Chrome, Firefox, Safari, Edge)
- IE11+ (with potential degradation of animations)
- Mobile browsers (iOS Safari, Chrome Mobile)

## Performance Notes

- Animations use CSS transforms for hardware acceleration
- View switching uses opacity/visibility for smooth transitions
- All graphics are CSS-based (no image assets)
- Optimized for 60fps animation performance

## Integration with TPG Branding

The module uses TPG's brand colors:
- Primary Orange: `hsl(25, 95%, 53%)`
- Dark Background: `#0f172a` (slate-900)
- Card Background: `#1e293b` (slate-800)
- Borders: `#334155` (slate-700)

## Technical Details

- **View System**: Absolute positioning with visibility toggling
- **Animations**: CSS keyframes with staggered delays
- **Charts**: CSS-based (conic gradient for pie, width animations for bars)
- **Auto-Cycle**: JavaScript interval with view rotation
- **No Dependencies**: Pure HTML/CSS/JS implementation
