# Proof Bar 2025 - HubSpot Module

A complete HubSpot module featuring a scrolling client logo carousel and comparison table highlighting TPG's advantages over competitors.

## Features

### 1. Scrolling Client Logos
- **Auto-scrolling carousel**: Vertical scroll animation with 60 logos across 3 sets for seamless looping
- **Responsive grid**: Adapts from 2 columns (mobile) to 6 columns (desktop)
- **Gradient fades**: Smooth top/bottom gradients for visual polish
- **Hover effects**: Cards brighten on hover for interactivity

### 2. Comparison Table
- **7-row comparison**: TPG advantages vs traditional outsourced SDR providers
- **Visual indicators**: Red X icons for competitors, orange checkmarks for TPG
- **Sticky headers**: Column headers stay visible on scroll
- **Fade-in animation**: Uses Intersection Observer for scroll-triggered visibility
- **Alternating row colors**: Enhanced readability with subtle striping

## Technical Implementation

### Vanilla JavaScript
- **No React/Framework dependencies**: Pure JavaScript for HubSpot compatibility
- **Intersection Observer**: Triggers comparison section animations when scrolled into view
- **Dynamic logo generation**: JavaScript creates 60 logos for perfect grid alignment (LCM of 2,3,4,5,6)
- **CSS animations**: Smooth 25-second scroll loop

### Inline SVG Icons
- **Check icon**: TPG column checkmarks
- **X icon**: Competitor column crosses
- **Scalable**: Vector graphics scale perfectly at any size

### Styling
- **CSS custom properties**: Uses `hsl(var(--*))` for theme integration
- **Responsive breakpoints**: Mobile-first design with 5 breakpoints (sm, md, lg, xl)
- **Brand colors**: Orange primary color (hsl(25 95% 53%)) throughout

## Client Logos (14 companies, extended to 60 for grid alignment)
- Broadcom
- Island
- Seagate
- HID Global
- Hexagon ETQ
- Threat Modeler
- LRN
- AuthID
- Carasoft
- TD Synnex
- Westcon
- Invictus Capital
- Taleo Capital
- Falfurrias Capital Partners

## Comparison Points (7 differentiators)
1. Full-funnel SDR-as-a-Service vs Basic appointment setting
2. Access to 28+ validated data sources vs Limited data sources
3. Sophisticated propensity modeling with 1000+ signals vs No buyer intent modeling
4. Opportunity ROI focused KPIs vs Quantity focused KPIs
5. Real-time Control Plane dashboard vs Limited visibility
6. Temp-to-perm flexibility vs No talent acquisition path
7. Industry-leading Agentic AI roadmap vs Legacy technology

## Files Structure
```
proof-bar-2025.module/
├── meta.json          # HubSpot module metadata
├── module.html        # HTML structure with inline SVG icons
├── module.css         # Complete styling with animations
├── module.js          # Logo generation and scroll observer
└── README.md          # This documentation
```

## Usage in HubSpot
1. Upload the entire `proof-bar-2025.module` folder to HubSpot Design Manager
2. Add the module to any page template
3. Module will automatically initialize on page load
4. No configuration needed - fully self-contained

## Performance
- **Lightweight**: No external dependencies
- **Smooth animations**: CSS-based scroll with GPU acceleration
- **Lazy animations**: Comparison section only animates when scrolled into view
- **Optimized**: 60 logos pre-calculated for seamless infinite scroll
