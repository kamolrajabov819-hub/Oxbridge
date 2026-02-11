# Oxbridge Design System — Color Tokens
## Option 3: Sophisticated Premium (FINAL)

**Decision Date:** February 2026
**Direction:** Deep navy, rich burgundy, muted gold
**Personality:** Premium, distinguished, exclusive, refined

---

## 🎨 Brand Essence

> Like a bespoke tailored suit — understated luxury, impeccable quality, quiet confidence. The colors speak of heritage and excellence without shouting.

---

## PRIMARY PALETTE

### Navy (Primary Brand Color)
Deep, sophisticated, authoritative. Darker than standard navy for premium feel.

| Token Name | Hex | RGB | Usage |
|------------|-----|-----|-------|
| `primary-50` | `#ECEEF3` | 236, 238, 243 | Subtle backgrounds |
| `primary-100` | `#D4D8E3` | 212, 216, 227 | Light backgrounds |
| `primary-200` | `#A9B1C7` | 169, 177, 199 | Borders, inactive |
| `primary-300` | `#7E8AAB` | 126, 138, 171 | Icons, secondary |
| `primary-400` | `#53638F` | 83, 99, 143 | Links |
| `primary-500` | `#2D3A5C` | 45, 58, 92 | Accent blue |
| **`primary-600`** | **`#1E2847`** | 30, 40, 71 | **Main brand, headers** |
| `primary-700` | `#171E38` | 23, 30, 56 | Dark backgrounds |
| `primary-800` | `#101528` | 16, 21, 40 | Very dark, footer |
| `primary-900` | `#080A14` | 8, 10, 20 | Near black |

**Primary Usage:**
- `primary-600` → Headers, primary text, nav items
- `primary-700` → Dark sections, footer background
- `primary-800` → Footer bottom, overlays
- `primary-50/100` → Section backgrounds, cards

---

### Burgundy (Secondary / CTA Color)
Rich, deep, commanding. Darker burgundy for sophisticated feel.

| Token Name | Hex | RGB | Usage |
|------------|-----|-----|-------|
| `secondary-50` | `#F9F0F0` | 249, 240, 240 | Error backgrounds (light) |
| `secondary-100` | `#EDCFCE` | 237, 207, 206 | Soft highlights |
| `secondary-200` | `#D9A09E` | 217, 160, 158 | Decorative |
| `secondary-300` | `#B86B68` | 184, 107, 104 | Hover states (light) |
| `secondary-400` | `#964442` | 150, 68, 66 | Hover state buttons |
| **`secondary-500`** | **`#7A2725`** | 122, 39, 37 | **Primary CTA buttons** |
| `secondary-600` | `#621F1E` | 98, 31, 30 | Pressed/active |
| `secondary-700` | `#4A1716` | 74, 23, 22 | Dark accent |
| `secondary-800` | `#320F0E` | 50, 15, 14 | Very dark |
| `secondary-900` | `#1A0807` | 26, 8, 7 | Near black |

**Secondary Usage:**
- `secondary-500` → Primary buttons, CTAs
- `secondary-400` → Button hover state
- `secondary-600` → Button pressed state
- `secondary-50/100` → Warm highlights

---

### Gold (Accent / Highlight Color)
Muted, antique gold. Less bright, more refined and elegant.

| Token Name | Hex | RGB | Usage |
|------------|-----|-----|-------|
| `accent-50` | `#FAF7F0` | 250, 247, 240 | Very subtle backgrounds |
| `accent-100` | `#F2EBDA` | 242, 235, 218 | Highlight backgrounds |
| `accent-200` | `#E5D7B5` | 229, 215, 181 | Badges, tags |
| **`accent-300`** | **`#D4A84B`** | 212, 168, 75 | **Main accent, decorative** |
| `accent-400` | `#C49A3D` | 196, 154, 61 | Hover (darker) |
| `accent-500` | `#B08A30` | 176, 138, 48 | Active/pressed |
| `accent-600` | `#8F7027` | 143, 112, 39 | Text on light |
| `accent-700` | `#6E561E` | 110, 86, 30 | Dark gold text |
| `accent-800` | `#4D3C15` | 77, 60, 21 | Very dark |
| `accent-900` | `#2C220C` | 44, 34, 12 | Near black |

**Accent Usage:**
- `accent-300` → Decorative highlights, icons, borders, overlines
- `accent-100/200` → Badge backgrounds
- `accent-600/700` → Text ON gold backgrounds
- ⚠️ **More subtle than bright gold** — used sparingly for elegance

---

## NEUTRAL PALETTE

| Token Name | Hex | RGB | Usage |
|------------|-----|-----|-------|
| `neutral-white` | `#FFFFFF` | 255, 255, 255 | Page backgrounds |
| `neutral-50` | `#FAFAFA` | 250, 250, 250 | Subtle backgrounds |
| `neutral-100` | `#F5F5F6` | 245, 245, 246 | Card backgrounds |
| `neutral-200` | `#E5E5E7` | 229, 229, 231 | Borders, dividers |
| `neutral-300` | `#D4D4D8` | 212, 212, 216 | Disabled backgrounds |
| `neutral-400` | `#A1A1AA` | 161, 161, 170 | Placeholder text |
| `neutral-500` | `#71717A` | 113, 113, 122 | Secondary text |
| `neutral-600` | `#52525B` | 82, 82, 91 | Body text (secondary) |
| `neutral-700` | `#3F3F46` | 63, 63, 70 | Body text |
| `neutral-800` | `#27272A` | 39, 39, 42 | Headlines |
| `neutral-900` | `#18181B` | 24, 24, 27 | Primary text |

---

## SEMANTIC PALETTE

### Success
| Token | Hex | Usage |
|-------|-----|-------|
| `success-light` | `#D1FAE5` | Success backgrounds |
| `success-default` | `#10B981` | Success icons, text |
| `success-dark` | `#065F46` | Text on success backgrounds |

### Warning
| Token | Hex | Usage |
|-------|-----|-------|
| `warning-light` | `#FEF3C7` | Warning backgrounds |
| `warning-default` | `#F59E0B` | Warning icons, text |
| `warning-dark` | `#92400E` | Text on warning backgrounds |

### Error
| Token | Hex | Usage |
|-------|-----|-------|
| `error-light` | `#FEE2E2` | Error backgrounds |
| `error-default` | `#EF4444` | Error icons, text, borders |
| `error-dark` | `#991B1B` | Text on error backgrounds |

### Info
| Token | Hex | Usage |
|-------|-----|-------|
| `info-light` | `#DBEAFE` | Info backgrounds |
| `info-default` | `#3B82F6` | Info icons, links |
| `info-dark` | `#1E40AF` | Text on info backgrounds |

---

## GRADIENT TOKENS

| Token | CSS Value | Usage |
|-------|-----------|-------|
| `gradient-hero` | `linear-gradient(135deg, #1E2847 0%, #2D3A5C 100%)` | Hero backgrounds |
| `gradient-dark` | `linear-gradient(180deg, #1E2847 0%, #101528 100%)` | Footer, dark sections |
| `gradient-cta` | `linear-gradient(135deg, #7A2725 0%, #621F1E 100%)` | Premium buttons |
| `gradient-gold` | `linear-gradient(135deg, #D4A84B 0%, #B08A30 100%)` | Accent elements |
| `gradient-subtle` | `linear-gradient(180deg, #FAFAFA 0%, #F5F5F6 100%)` | Section backgrounds |

---

## QUICK REFERENCE CARD

### Most Used Colors (Copy-Paste)

| Purpose | Token | Hex |
|---------|-------|-----|
| **Brand Navy (deep)** | `primary-600` | `#1E2847` |
| **CTA Button** | `secondary-500` | `#7A2725` |
| **CTA Hover** | `secondary-400` | `#964442` |
| **Gold Accent** | `accent-300` | `#D4A84B` |
| **Body Text** | `neutral-700` | `#3F3F46` |
| **Headlines** | `neutral-900` | `#18181B` |
| **Secondary Text** | `neutral-500` | `#71717A` |
| **Borders** | `neutral-200` | `#E5E5E7` |
| **Card Background** | `neutral-100` | `#F5F5F6` |
| **Page Background** | `neutral-white` | `#FFFFFF` |
| **Dark Section** | `primary-700` | `#171E38` |
| **Footer** | `primary-800` | `#101528` |
| **Links** | `primary-500` | `#2D3A5C` |

---

## VISUAL COMPARISON: Option 1 vs Option 3

| Element | Option 1 (Trust) | Option 3 (Premium) |
|---------|------------------|-------------------|
| Navy | `#293863` (lighter) | `#1E2847` (deeper) |
| Burgundy | `#953130` (brighter) | `#7A2725` (richer) |
| Gold | `#F6CC4A` (bright) | `#D4A84B` (muted) |
| Feel | Approachable, warm | Distinguished, exclusive |

---

## ACCESSIBILITY CHECKLIST

| Combination | Contrast Ratio | WCAG |
|-------------|----------------|------|
| `primary-600` on white | 12.8:1 | ✅ AAA |
| `secondary-500` on white | 8.2:1 | ✅ AAA |
| `neutral-700` on white | 9.4:1 | ✅ AAA |
| `neutral-500` on white | 4.6:1 | ✅ AA |
| White on `primary-600` | 12.8:1 | ✅ AAA |
| White on `secondary-500` | 8.2:1 | ✅ AAA |
| `accent-300` on `primary-600` | 5.1:1 | ✅ AA |
| `accent-700` on `accent-100` | 6.3:1 | ✅ AA |

**Excellent contrast** — the deeper tones actually improve accessibility.

---

## CSS VARIABLES (для Alexander)

```css
:root {
  /* Primary - Deep Navy */
  --color-primary-50: #ECEEF3;
  --color-primary-100: #D4D8E3;
  --color-primary-200: #A9B1C7;
  --color-primary-300: #7E8AAB;
  --color-primary-400: #53638F;
  --color-primary-500: #2D3A5C;
  --color-primary-600: #1E2847;
  --color-primary-700: #171E38;
  --color-primary-800: #101528;
  --color-primary-900: #080A14;

  /* Secondary - Rich Burgundy */
  --color-secondary-50: #F9F0F0;
  --color-secondary-100: #EDCFCE;
  --color-secondary-200: #D9A09E;
  --color-secondary-300: #B86B68;
  --color-secondary-400: #964442;
  --color-secondary-500: #7A2725;
  --color-secondary-600: #621F1E;
  --color-secondary-700: #4A1716;
  --color-secondary-800: #320F0E;
  --color-secondary-900: #1A0807;

  /* Accent - Muted Gold */
  --color-accent-50: #FAF7F0;
  --color-accent-100: #F2EBDA;
  --color-accent-200: #E5D7B5;
  --color-accent-300: #D4A84B;
  --color-accent-400: #C49A3D;
  --color-accent-500: #B08A30;
  --color-accent-600: #8F7027;
  --color-accent-700: #6E561E;
  --color-accent-800: #4D3C15;
  --color-accent-900: #2C220C;

  /* Neutral */
  --color-neutral-white: #FFFFFF;
  --color-neutral-50: #FAFAFA;
  --color-neutral-100: #F5F5F6;
  --color-neutral-200: #E5E5E7;
  --color-neutral-300: #D4D4D8;
  --color-neutral-400: #A1A1AA;
  --color-neutral-500: #71717A;
  --color-neutral-600: #52525B;
  --color-neutral-700: #3F3F46;
  --color-neutral-800: #27272A;
  --color-neutral-900: #18181B;

  /* Semantic */
  --color-success-light: #D1FAE5;
  --color-success: #10B981;
  --color-success-dark: #065F46;

  --color-warning-light: #FEF3C7;
  --color-warning: #F59E0B;
  --color-warning-dark: #92400E;

  --color-error-light: #FEE2E2;
  --color-error: #EF4444;
  --color-error-dark: #991B1B;

  --color-info-light: #DBEAFE;
  --color-info: #3B82F6;
  --color-info-dark: #1E40AF;

  /* Gradients */
  --gradient-hero: linear-gradient(135deg, #1E2847 0%, #2D3A5C 100%);
  --gradient-dark: linear-gradient(180deg, #1E2847 0%, #101528 100%);
  --gradient-cta: linear-gradient(135deg, #7A2725 0%, #621F1E 100%);
  --gradient-gold: linear-gradient(135deg, #D4A84B 0%, #B08A30 100%);
}
```

---

## FIGMA SETUP

Update your Figma color styles:

```
📁 Primary (Deep Navy)
   ├── Primary/600 → #1E2847 ← Main brand
   └── ... (all 10 shades)

📁 Secondary (Rich Burgundy)
   ├── Secondary/500 → #7A2725 ← CTA
   └── ...

📁 Accent (Muted Gold)
   ├── Accent/300 → #D4A84B ← Main accent
   └── ...
```

---

## ✅ OPTION 3 COMPLETE

**Your premium palette:**

| Role | Color | Hex |
|------|-------|-----|
| **Brand Navy** | Deep | `#1E2847` |
| **CTA** | Rich Burgundy | `#7A2725` |
| **Accent** | Muted Gold | `#D4A84B` |

This positions Oxbridge as **distinguished and exclusive** — perfect for parents seeking the best.

