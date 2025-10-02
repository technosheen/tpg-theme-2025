# Hero 2025 - TPG HubSpot Module

A modern hero section module for HubSpot CMS featuring a dynamic headline, subheadline, CTAs, and an animated process visualization.

## Module Structure

```
hero-2025.module/
├── meta.json          # Module configuration
├── fields.json        # Editable fields definition
├── module.html        # HubL template
├── module.css         # Styles
├── module.js          # Animation JavaScript
└── README.md          # This file
```

## Features

- **Editable Content Fields:**
  - Two-part headline (dark text + orange highlight)
  - Rich text subheadline
  - Primary and secondary CTA buttons with custom links
  - Toggle for process animation

- **Responsive Design:**
  - Mobile-first approach
  - Grid layout that adapts to screen size
  - Optimized typography scaling

- **Process Animation with SVG Graphics:**
  - Simplified 3-step animation cycle
  - Step 1: AI Dialer with prospect list, connection lines, live call indicators, animated waveforms, and neural network background
  - Step 2: Conversation bubbles with user avatars and phone icon
  - Step 3: Calendar booking interface with calendar icon, time icon, and arrow icon
  - All icons use inline SVG for maximum compatibility and styling flexibility

## Installation

### Using HubSpot CLI

1. Upload the module to your HubSpot portal:
   ```bash
   hs upload hero-2025.module hero-2025.module
   ```

2. The module will be available in your Design Manager under the "Content" and "Hero" categories.

### Using Design Manager

1. Create a new module in Design Manager
2. Copy the contents of each file into the corresponding sections:
   - `meta.json` → Module settings
   - `fields.json` → Module fields
   - `module.html` → Module HTML + HubL
   - `module.css` → Module CSS
   - `module.js` → Module JavaScript

## Customization

### Editable Fields

All content is editable through the HubSpot page editor:

1. **Headline Part 1**: The first line of the headline in dark text
2. **Headline Part 2**: The second line in orange brand color (hsl(25, 95%, 53%))
3. **Subheadline**: Rich text description below the headline
4. **Primary Button**: Text and link for the main CTA
5. **Secondary Button**: Text and link for the secondary CTA
6. **Show Animation**: Toggle to show/hide the process animation

### Styling

The orange brand color is set to `hsl(25, 95%, 53%)`. To change this:

1. Update `.headline-part2` color in `module.css`
2. Update `.hero-btn-primary` background in `module.css`
3. Update `.pulse-dot` background in `module.css`
4. Update `.calendar-day.selected` and `.calendar-button` backgrounds

### Animation Timing

The animation cycles through 3 steps with customizable durations:

```javascript
const stepDurations = [3500, 3800, 3500]; // milliseconds per step
```

Modify these values in `module.js` to adjust animation speed.

## Browser Support

- Modern browsers (Chrome, Firefox, Safari, Edge)
- IE11+ (with potential degradation of animations)

## Notes

- The original React/Framer Motion animation has been simplified to vanilla JavaScript for HubSpot compatibility
- Some advanced animations from the original component are streamlined for performance
- All styles use standard CSS for maximum compatibility

## Content Types

This module is available for:
- Site Pages
- Landing Pages

To enable for other content types, modify the `content_types` array in `meta.json`.
