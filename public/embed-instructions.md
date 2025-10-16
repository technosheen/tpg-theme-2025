# TPG Dashboard & Charts - CMS Embed Instructions

## Available Components

### 1. Pipeline Activity Dashboard
**Files**: `metrics-embed.html` | `metrics-grid.html`  
Real-time metrics with weekly activity chart

### 2. Response Rate by Channel Chart
**Files**: `response-rate-embed.html` | `response-rate-chart.html`  
Comparative performance across channel combinations

## Quick Start

Copy the entire contents of any `-embed.html` file and paste into your CMS code block.

## Supported CMS Platforms

✅ **WordPress** - Use HTML block or Custom HTML widget  
✅ **Webflow** - Use Embed element  
✅ **Squarespace** - Use Code Block  
✅ **Wix** - Use HTML iframe/embed  
✅ **HubSpot** - Use Rich Text module in HTML mode  
✅ **Framer** - Use Code component  
✅ **Notion** - Use Embed block (requires hosting the file)

## How to Use

### Method 1: Direct Paste (Recommended)
1. Open any `-embed.html` file
2. Copy everything from `<!-- TPG ... -->` to `<!-- End TPG ... -->`
3. Paste into your CMS HTML/Code block
4. Publish!

### Method 2: Hosted Embed
If your CMS doesn't support raw HTML:
1. Host the file on your server
2. Use an iframe:
   - Dashboard: `<iframe src="/metrics-embed.html" width="100%" height="380" frameborder="0" style="border:none;"></iframe>`
   - Chart: `<iframe src="/response-rate-embed.html" width="100%" height="420" frameborder="0" style="border:none;"></iframe>`

## Features Included

- ✅ Smooth viewport animations (Intersection Observer)
- ✅ Live pulse indicators
- ✅ Responsive design
- ✅ Dark mode support
- ✅ Zero dependencies
- ✅ Self-contained (no external files needed)

## Customization

### Dashboard (metrics-embed.html)
**Update Data:**
- Touches: Change `847`
- Conversations: Change `124`  
- Meetings: Change `38`
- Response Rate: Change `23.4%`
- Chart heights: Modify `[45,62,38,71,55]` array in script

### Chart (response-rate-embed.html)
**Update Data:**
Each chart item has `data-value` and `data-benchmark` attributes:
```html
<div data-value="23" data-benchmark="12">
```
Change these values and the displayed text to update the chart.

**Colors:**
Find and replace these HSL values:
- **Primary Blue**: `hsl(220 100% 50%)` 
- **Background**: `hsl(0 0% 100%)`
- **Text**: `hsl(222.2 84% 4.9%)`

## Sizing & Dimensions

Both embeds are designed to be responsive and work on all screen sizes:
- **Container width**: 100% (fills parent container)
- **Maximum width**: 600px (optimal readability)
- **Auto-centered**: Uses `margin: 0 auto` for center alignment
- **Minimum recommended width**: 320px (mobile devices)

**Recommended heights for iframe embeds:**
- Dashboard: 380px
- Response Rate Chart: 420px

## File Sizes
- **Dashboard**: ~4KB minified
- **Chart**: ~5KB minified
- **No external dependencies**
- **Loads instantly**

## Dynamic Updates (Optional)

### Dashboard
```javascript
// Update metrics
updateMetrics([
  { value: "892", label: "Touches", trend: "+15%" },
  { value: "138", label: "Conversations", trend: "+11%" },
  { value: "42", label: "Meetings", trend: "+18%" }
]);

// Update chart
updateChart([52, 68, 45, 78, 61]);
```

### Response Rate Chart
```javascript
updateChart([
  { label: "Email + Phone + LinkedIn", value: 25, benchmark: 13 },
  { label: "Phone + Email", value: 21, benchmark: 11 },
  { label: "Email + LinkedIn", value: 18, benchmark: 9 },
  { label: "Phone Only", value: 13, benchmark: 7 },
  { label: "Email Only", value: 9, benchmark: 5 }
]);
```
