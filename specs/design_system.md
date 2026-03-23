# Design System: Pink Paradise Shotguns

## Color Palette (Tailwind Tokens)
- `pink-soft`: `#FFB6C1` (Primary Background)
- `pink-hot`: `#FF69B4` (Accent/Buttons)
- `sakura`: `#FEDEE1` (Subtle Highlights)
- `white-pearl`: `#F8F9FA` (Card Overlays)
- `dark-slate`: `#2D3436` (Main Text)

## Glassmorphism (Utility Classes)
- `glass`: `bg-white/30 backdrop-blur-md border border-white/20`
- `glass-dark`: `bg-black/20 backdrop-blur-md border border-white/10`

## Components
### Buttons
- **Primary**: `bg-pink-hot hover:bg-pink-600 text-white rounded-full px-6 py-3 transition-transform hover:scale-105 active:scale-95`
- **Secondary**: `bg-white/50 border border-pink-hot text-pink-hot rounded-full px-6 py-3 hover:bg-white`

### Cards
- Rounded borders (3xl).
- Shadow: `shadow-lg shadow-pink-200/50`.
- Hover: `hover:shadow-xl hover:shadow-pink-300/60 transition-all`.

## Typography
- **Headings**: `font-heading font-extrabold tracking-tight text-dark-slate`
- **Body**: `font-sans font-medium text-slate-600`
