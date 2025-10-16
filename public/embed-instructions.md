# TPG Dashboard - CMS Embed Instructions

## Quick Start

Copy the entire contents of `metrics-embed.html` and paste into your CMS code block.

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
1. Open `metrics-embed.html`
2. Copy everything from `<!-- TPG Pipeline Activity Dashboard -->` to `<!-- End TPG Dashboard -->`
3. Paste into your CMS HTML/Code block
4. Publish!

### Method 2: Hosted Embed
If your CMS doesn't support raw HTML:
1. Host the `metrics-embed.html` file on your server
2. Use an iframe: `<iframe src="/metrics-embed.html" width="100%" height="400" frameborder="0"></iframe>`

## Features Included

- ✅ Smooth viewport animations
- ✅ Live pulse indicator
- ✅ Auto-updating timestamp
- ✅ Responsive design
- ✅ Dark mode support
- ✅ Zero dependencies
- ✅ Self-contained (no external files needed)

## Customization

To change colors, find and replace these HSL values in the code:
- **Primary Blue**: `hsl(220 100% 50%)` 
- **Background**: `hsl(0 0% 100%)`
- **Text**: `hsl(222.2 84% 4.9%)`

To update data values, edit the inline text:
- Touches: Line with `847`
- Conversations: Line with `124`  
- Meetings: Line with `38`
- Chart heights: `[45,62,38,71,55]` in the script

## File Size
- **Total**: ~4KB minified
- **No external dependencies**
- **Loads instantly**
