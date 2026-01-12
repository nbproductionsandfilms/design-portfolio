# Design Portfolio

A stunning, professional design portfolio showcasing creative work with dynamic filtering and sorting capabilities.

## Features

✨ **Premium Design System**
- Galaxy-themed animated background with stars and shooting stars
- Golden accent colors with sophisticated dark theme
- Glassmorphism effects and smooth animations
- Responsive typography using Cormorant Garamond and Inter fonts

🎨 **Dynamic Gallery**
- **Category Filtering**: All, Logos, YouTube Thumbnails, Posters, Reels, Brochures
- **Smart Sorting**: By date (newest/oldest) or title (A-Z/Z-A)
- **Layout Modes**: Masonry and Grid views
- **Live Count**: Real-time item counter

🖼️ **Aesthetic Display**
- Masonry layout with adaptive aspect ratios
- Smooth hover effects with overlays
- Full-screen lightbox for detailed viewing
- Optimized image presentation for different content types

⚡ **Performance**
- Framer Motion for fluid animations
- Optimized re-renders with useMemo
- Smooth transitions and layout shifts
- Fast filtering and sorting

## Tech Stack

- **React 18** with TypeScript
- **Vite** for blazing-fast development
- **Tailwind CSS** for utility-first styling
- **Framer Motion** for premium animations
- **Lucide React** for beautiful icons

## Design Categories

1. **Logos** (7 items) - Square aspect ratio, centered display
2. **YouTube Thumbnails** (9 items) - 16:9 aspect ratio
3. **Posters** (19 items) - 3:4 portrait aspect ratio
4. **Reels** (10 items) - 9:16 vertical aspect ratio
5. **Brochures** (4 items) - Interactive PDF viewer

Total: **49 design pieces**

## Installation

\`\`\`bash
# Install dependencies
npm install

# Run development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
\`\`\`

## Project Structure

\`\`\`
design-portfolio/
├── public/
│   ├── logos/              # Logo designs
│   ├── youtube-thumbnails/ # YouTube thumbnail designs
│   ├── posters-flyers/     # Poster and flyer designs
│   └── reel-thumbnails/    # Social media reel thumbnails
├── src/
│   ├── App.tsx            # Main portfolio component
│   ├── index.css          # Global styles and design system
│   └── main.tsx           # React entry point
├── tailwind.config.js     # Tailwind configuration
└── package.json
\`\`\`

## Design System

### Colors
- **Primary Gold**: `hsl(43, 74%, 49%)`
- **Charcoal**: `hsl(0, 0%, 10%)`
- **Cream**: `hsl(45, 20%, 95%)`

### Typography
- **Headings**: Cormorant Garamond (serif)
- **Body**: Inter (sans-serif)

### Effects
- Glassmorphism cards
- Animated starfield background
- Smooth hover transitions
- Framer Motion layout animations

## Key Features Explained

### Dynamic Filtering
Click any category button to instantly filter designs. The "All" option shows everything.

### Sorting Options
- **Newest First**: Most recent designs appear first
- **Oldest First**: Earliest designs appear first
- **Title A-Z**: Alphabetical order
- **Title Z-A**: Reverse alphabetical order

### Layout Modes
- **Masonry**: Adaptive grid with emphasis on logos (larger cards)
- **Grid**: Uniform 3-column grid layout

### Lightbox View
Click any design to open a full-screen modal with:
- High-quality image display
- Design metadata (title, category, date)
- Smooth animations
- Easy close functionality

### PDF Brochure Viewer
Click any brochure card to open an interactive PDF viewer:
- Full-screen PDF display
- Native browser PDF controls (zoom, navigation, download)
- Smooth modal animations
- Quick close with Escape or close button

## Performance Optimizations

- Memoized filtering and sorting logic
- AnimatePresence for smooth enter/exit animations
- Layout animations with spring physics
- Optimized re-rendering with React hooks

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## License

All design assets are proprietary. Code is for portfolio demonstration.

---

**Created with 💛 using React + Vite + Framer Motion**
# design-portfolio
