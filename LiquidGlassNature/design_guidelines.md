# Design Guidelines: Liquid Glass Nature Experience

## Design Approach
**Reference-Based**: Drawing inspiration from Apple's glassmorphism combined with modern parallax scrolling experiences like Firewatch game website and nature-focused applications. This creates an immersive, depth-rich interface with frosted glass layers.

## Core Design Philosophy
Create a multi-layered depth experience where users navigate through translucent glass panels floating over a vibrant nature backdrop, with parallax scrolling creating dimensional movement between layers.

## Layout Architecture

### Layer Structure (Z-Index Hierarchy)
1. **Background Layer (z-0)**: Full-screen nature wallpaper - lush forest, green meadows, or botanical garden imagery
2. **Parallax Mid-Layer (z-10)**: Subtle floating nature elements (leaves, light rays) that move at different speeds
3. **Main Glass Panel (z-20)**: Large liquid glass container covering ~85% of viewport (using provided CSS structure)
4. **Content Containers (z-30)**: Nested glass panels within main panel for text content
5. **Interactive Elements (z-40)**: Glass buttons and navigation

### Spacing System
Use Tailwind units: **4, 6, 8, 12, 16** for consistent rhythm
- Section padding: py-16 to py-24
- Container gaps: gap-8 to gap-12
- Button spacing: px-8 py-4
- Content margins: mb-8 to mb-16

## Typography Hierarchy

### Font Selection
- **Primary**: Inter or SF Pro Display (modern, clean sans-serif via Google Fonts)
- **Accent**: Georgia (as specified in provided CSS for special elements)

### Type Scale
- **Hero/Main Headings**: 48px (3rem), font-weight: 700, black text
- **Section Headings**: 32px (2rem), font-weight: 600, black text
- **Subheadings**: 20px (1.25rem), font-weight: 500, black text
- **Body Text**: 16px (1rem), font-weight: 400, black text with 1.6 line-height
- **Button Text**: 18px (1.125rem), font-weight: 500

All text must be black (#000000 or rgba(0,0,0,0.9)) for readability against glass backgrounds.

## Glass Morphism System

### Main Glass Overlay
- Dimensions: 1500px × 870px (scale responsively)
- Border-radius: 17.4px
- Box-shadow: 0px 6px 24px rgba(0,0,0,0.2)
- Inset glow: 0 0 11px 1px #fffafa
- Background: rgba(255,255,255,0.05) to rgba(255,255,255,0.15)
- Backdrop-filter: blur(20px) with SVG distortion filter
- Positioned centrally with generous margins

### Content Glass Containers
- Border-radius: 12px to 16px
- Background: rgba(255,255,255,0.12)
- Backdrop-filter: blur(16px)
- Border: 1px solid rgba(255,255,255,0.18)
- Padding: p-8 to p-12
- Shadow: 0px 4px 16px rgba(0,0,0,0.15)

### Glass Buttons (Enhanced Visibility)
- Base structure from provided CSS
- Backdrop-filter: **blur(24px)** (increased for visibility)
- Background: rgba(255,255,255,0.2)
- Border: 1px solid rgba(255,255,255,0.3)
- Border-radius: 12px
- Padding: px-8 py-4
- Min-width: 160px
- Box-shadow: 0px 4px 12px rgba(0,0,0,0.15), inset 0 0 8px 1px rgba(255,255,255,0.4)
- Text: 18px, font-weight 500, white or black depending on context
- Transition: all 0.3s ease

## Component Library

### Navigation
Horizontal glass bar at top of main panel
- Height: 72px
- Blur(20px) background
- Logo left, menu items right
- Menu items: black text, hover with subtle glass highlight

### Hero Section
Within main glass panel, top section
- Large heading (48px) with project title
- Subtitle (20px) describing the concept
- 2-3 CTA buttons with glass effect
- Vertical padding: py-20

### Content Sections
Stacked glass containers within main panel
- Each section: separate glass box with mb-12 spacing
- Title + descriptive text + optional imagery
- Alternating alignment for visual interest
- Min-height: 300px to establish rhythm

### Feature Cards
Grid layout within glass containers (grid-cols-1 md:grid-cols-2 lg:grid-cols-3)
- Individual cards: lighter glass effect
- Icon or small image at top
- Title (20px) + description (16px)
- Padding: p-6
- Gap between cards: gap-8

### Call-to-Action Sections
Full-width glass containers with centered content
- Primary CTA button (larger, more prominent glass effect)
- Supporting text above/below
- Vertical padding: py-16

## Parallax Implementation

### Background Movement
- Nature wallpaper: slowest movement (0.3x scroll speed)
- Mid-layer elements: medium movement (0.5x scroll speed)
- Main glass panel: moves with scroll (1x)
- Inner content: slightly faster (1.1x for depth)

### Scroll Triggers
- Fade-in animations for glass containers as they enter viewport
- Subtle scale transforms (0.95 to 1) on content reveal
- Parallax elements shift vertically at different rates

## SVG Filter System
Include distortion filter for glass effect:
```
<filter id="glass-distortion">
  <feTurbulence type="fractalNoise" baseFrequency="0.01" numOctaves="2"/>
  <feDisplacementMap in="SourceGraphic" scale="8"/>
</filter>
```

## Responsive Behavior
- Desktop (1280px+): Full 1500px glass panel with all parallax effects
- Tablet (768px-1279px): Scale glass panel to 90% width, reduce blur slightly
- Mobile (<768px): Single column, glass panel 95% width, minimal parallax, backdrop-blur(12px)

## Images

### Background Image
**Primary Nature Wallpaper**: High-resolution photograph of vibrant green forest or botanical garden. Should feature:
- Dominant green tones (emerald, forest green, lime accents)
- Depth of field with blurred background
- Natural lighting (sunbeams through trees optional)
- Resolution: 4K minimum for clarity
- Position: fixed background-attachment for parallax base

### Decorative Elements (Optional)
Floating semi-transparent nature elements (leaves, particles) as overlay between background and glass panel for enhanced parallax depth.

## Accessibility Notes
- Ensure black text on glass has minimum 4.5:1 contrast ratio
- Test glass button visibility with WCAG contrast tools
- Provide reduced-motion alternative (disable parallax)
- Maintain focus indicators on interactive glass elements

This design creates an immersive, layered experience where users feel like they're navigating through translucent panels floating in a natural environment, with every interaction reinforcing the liquid glass aesthetic.