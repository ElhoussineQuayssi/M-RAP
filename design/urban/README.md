# Urban Assets Library - M-RAP UNITY

## Overview
This directory contains the complete urban design asset library for M-RAP UNITY, featuring street art inspired graphics, textures, and visual elements that capture the essence of Moroccan hip-hop culture.

## Directory Structure

### `/icons/` - Street Art Icons
Urban-themed SVG icons with graffiti and street art styling:

- **`microphone_vintage.svg`** - Classic microphone with neon gradients and spray effects
- **`vinyl_record.svg`** - Retro vinyl record with groove details and urban accents
- **`play_button_graffiti.svg`** - Play button with graffiti styling and spray paint effects
- **`heart_spraypaint.svg`** - Heart icon with spray paint texture for likes/upvotes
- **`home_street_sign.svg`** - Home navigation icon styled as a street sign

### `/backgrounds/` - Urban Textures & Patterns
Seamless background patterns for different urban themes:

- **`concrete_texture.svg`** - Realistic concrete texture for neutral backgrounds
- **`brick_wall.svg`** - Classic brick wall pattern with mortar lines and graffiti elements
- **`neon_grid.svg`** - Cyberpunk-style neon grid for night city themes

### `/textures/` - Overlay Textures
Additional texture files for enhancing UI elements:

*Coming soon:*
- Metal grunge overlays
- Street art stencil effects
- Particle systems for animations

### `/animations/` - Motion Graphics
Lottie animation files and motion design assets:

*Coming soon:*
- Graffiti spray reveal animations
- Vinyl spin animations
- Neon pulse effects
- Street art transition animations

### `/fonts/` - Typography Assets
Custom font files and typography resources:

*Coming soon:*
- Street Warrior Graffiti Font
- Breakbeat Display Font
- Urban Roboto (modified)
- Morocco Style Calligraphic Font

## Design Philosophy
All assets follow the **'Street Meets Tradition'** philosophy:

- **Street Art Influence**: Graffiti, urban decay, vibrant colors
- **Moroccan Heritage**: Subtle traditional patterns and color palettes
- **Hip-Hop Culture**: Music references, urban aesthetics
- **Modern Accessibility**: High contrast, scalable designs

## Usage Guidelines

### Color Application
```json
{
  "urban": {
    "neon": {
      "pink": "#FF0080",
      "cyan": "#00FFFF",
      "yellow": "#FFFF00",
      "orange": "#FF6600"
    },
    "night": {
      "deepBlue": "#1a1a2e",
      "navy": "#16213e",
      "ocean": "#0f3460"
    }
  }
}
```

### Icon Implementation
```tsx
import { SvgUri } from 'react-native-svg';

// Usage in components
<SvgUri
  uri={require('./design/urban/icons/microphone_vintage.svg')}
  width={48}
  height={48}
/>
```

### Background Patterns
```css
.urban-card {
  background-image: url('./design/urban/backgrounds/concrete_texture.svg');
  background-size: 200px 200px;
  background-repeat: repeat;
}
```

## Theme Variations

### Night City Theme
- Dark backgrounds with neon accents
- Electric blue and pink color scheme
- Cyberpunk atmosphere for evening sessions

### Day Street Theme
- Light concrete textures
- Vibrant street art colors
- Fresh, urban exploration feel

### Artist Mode Theme
- Customizable color palettes
- Graffiti-style personalization
- Individual artistic expression

### Festival Vibe Theme
- Dynamic gradients and particles
- Celebration colors and effects
- High-energy event atmosphere

## Technical Specifications

- **Format**: SVG for scalability and performance
- **Size**: Optimized for mobile (48x48px icons, 200x200px patterns)
- **Colors**: Neon-friendly palettes with accessibility compliance
- **Animation**: 60fps target with reduced motion support

## Contributing

When adding new assets:
1. Follow the established naming convention
2. Include urban styling elements (graffiti, neon, street art)
3. Ensure cultural sensitivity and Moroccan hip-hop authenticity
4. Optimize for mobile performance
5. Test across different themes and contexts

## Future Enhancements

- Custom graffiti font creation
- Advanced particle systems
- AR-ready urban elements
- Sound-reactive animations
- Interactive street art elements

---

*This urban asset library transforms M-RAP UNITY into a visually distinctive platform that authentically represents Moroccan hip-hop culture through every design element.*
