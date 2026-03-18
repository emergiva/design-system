# Emergiva Design System v1.0

## Tokens

### Colors — Teal Brand Scale (H172)

```css
--teal-50:  hsla(172, 40%, 97%, 1);
--teal-100: hsla(172, 42%, 93%, 1);
--teal-200: hsla(172, 45%, 85%, 1);
--teal-300: hsla(172, 50%, 72%, 1);
--teal-400: hsla(172, 55%, 55%, 1);
--teal-500: hsla(172, 65%, 38%, 1);  /* BRAND */
--teal-600: hsla(172, 65%, 32%, 1);
--teal-700: hsla(172, 65%, 26%, 1);
--teal-800: hsla(172, 50%, 18%, 1);
--teal-900: hsla(172, 40%, 12%, 1);
--teal-950: hsla(172, 30%, 8%, 1);
```

### Colors — Amber Accent Scale (H38)

Decorative only. Never for interactive elements (conflicts with warning states).

```css
--amber-50:  hsla(38, 50%, 97%, 1);
--amber-100: hsla(38, 60%, 92%, 1);
--amber-200: hsla(38, 70%, 82%, 1);
--amber-300: hsla(38, 75%, 70%, 1);
--amber-400: hsla(38, 78%, 62%, 1);
--amber-500: hsla(38, 80%, 55%, 1);  /* ACCENT */
--amber-600: hsla(38, 80%, 46%, 1);
--amber-700: hsla(38, 75%, 36%, 1);
--amber-800: hsla(38, 65%, 26%, 1);
--amber-900: hsla(38, 55%, 18%, 1);
--amber-950: hsla(38, 45%, 12%, 1);
```

### Colors — Neutral Scale (teal tint)

```css
--neutral-50:  hsla(172, 8%, 98%, 1);
--neutral-100: hsla(172, 8%, 96%, 1);
--neutral-200: hsla(172, 6%, 90%, 1);
--neutral-300: hsla(172, 6%, 82%, 1);
--neutral-400: hsla(172, 5%, 68%, 1);
--neutral-500: hsla(172, 6%, 55%, 1);
--neutral-600: hsla(172, 8%, 42%, 1);
--neutral-700: hsla(172, 10%, 32%, 1);
--neutral-800: hsla(172, 14%, 22%, 1);
--neutral-900: hsla(172, 20%, 14%, 1);
--neutral-950: hsla(172, 25%, 8%, 1);
```

### Semantic Colors — Light Mode

```css
--brand:        hsla(172, 65%, 38%, 1);
--brand-hover:  hsla(172, 65%, 32%, 1);
--brand-press:  hsla(172, 65%, 26%, 1);
--brand-subtle: hsla(172, 40%, 94%, 1);
--brand-muted:  hsla(172, 25%, 70%, 1);

--accent:        hsla(38, 80%, 55%, 1);
--accent-subtle: hsla(38, 40%, 92%, 1);

--text-strong:   hsla(172, 30%, 15%, 1);
--text-weak:     hsla(172, 12%, 42%, 1);
--text-disabled: hsla(172, 6%, 62%, 1);
--stroke-strong: hsla(172, 10%, 58%, 1);
--stroke-weak:   hsla(172, 6%, 88%, 1);
--fill:          hsla(172, 8%, 96%, 1);
--background:    hsla(0, 0%, 100%, 1);
```

### System Colors

```css
--error:   hsla(4, 70%, 50%, 1);
--warning: hsla(38, 85%, 52%, 1);
--success: hsla(152, 60%, 40%, 1);
--info:    hsla(200, 70%, 50%, 1);

--error-subtle:   hsla(4, 60%, 95%, 1);
--warning-subtle: hsla(38, 60%, 94%, 1);
--success-subtle: hsla(152, 45%, 94%, 1);
--info-subtle:    hsla(200, 55%, 95%, 1);
```

### Dark Mode — Primitives

```css
--dark-bg-base:    hsla(172, 20%, 8%, 1);
--dark-bg-raised:  hsla(172, 16%, 12%, 1);
--dark-bg-overlay: hsla(172, 12%, 16%, 1);
--dark-brand:          hsla(172, 50%, 60%, 1);
--dark-text-on-brand:  hsla(172, 30%, 15%, 1);

--dark-text-strong:   hsla(172, 15%, 93%, 1);
--dark-text-base:     hsla(172, 10%, 78%, 1);
--dark-text-weak:     hsla(172, 8%, 55%, 1);
--dark-text-disabled: hsla(172, 5%, 38%, 1);

--dark-stroke-strong: hsla(172, 10%, 30%, 1);
--dark-stroke-weak:   hsla(172, 8%, 18%, 1);
--dark-accent:        hsla(38, 75%, 62%, 1);
```

### Dark Mode — Semantic Token Remapping

```css
[data-theme="dark"] {
  --background:    var(--dark-bg-base);
  --fill:          var(--dark-bg-raised);
  --text-strong:   var(--dark-text-strong);
  --text-weak:     var(--dark-text-base);
  --text-disabled: var(--dark-text-disabled);
  --stroke-strong: var(--dark-stroke-strong);
  --stroke-weak:   var(--dark-stroke-weak);
  --brand:         var(--dark-brand);
  --brand-hover:   hsla(172, 50%, 54%, 1);
  --brand-press:   hsla(172, 50%, 48%, 1);
  --brand-subtle:  hsla(172, 30%, 14%, 1);
  --brand-muted:   hsla(172, 20%, 35%, 1);
  --accent:        var(--dark-accent);
  --accent-subtle: hsla(38, 30%, 16%, 1);

  --shadow-xs: none;
  --shadow-raised: none;
  --shadow-md: none;
  --shadow-overlay: none;
  --shadow-xl: none;

  --error-subtle:   hsla(4, 40%, 15%, 1);
  --warning-subtle: hsla(38, 35%, 14%, 1);
  --success-subtle: hsla(152, 30%, 14%, 1);
  --info-subtle:    hsla(200, 35%, 14%, 1);
}
```

### Dark Mode — Component Rules

- Elevated cards: `background: var(--dark-bg-raised); box-shadow: none;` hover: `background: var(--dark-bg-overlay); transform: none;`
- Shadow card: `background: var(--dark-bg-raised); border: 1px solid var(--dark-stroke-weak);`
- Dropdown menu: `box-shadow: none; border-color: var(--dark-stroke-strong);`
- Toast: `box-shadow: none; border: 1px solid var(--dark-stroke-weak);`
- Modal: `box-shadow: none;`
- Primary button: `color: var(--dark-text-on-brand);` — dark text on light brand for WCAG AA contrast (7.12:1). Loading spinner uses same token.

### Shadows

```css
--shadow-xs:      0 1px 2px hsla(172, 30%, 15%, 0.05);
--shadow-raised:  0 1px 3px hsla(172, 30%, 15%, 0.08), 0 1px 2px hsla(172, 30%, 15%, 0.12);
--shadow-md:      0 4px 6px hsla(172, 30%, 15%, 0.07), 0 2px 4px hsla(172, 30%, 15%, 0.06);
--shadow-overlay: 0 10px 30px hsla(172, 30%, 15%, 0.10), 0 4px 12px hsla(172, 30%, 15%, 0.06);
--shadow-xl:      0 20px 50px hsla(172, 30%, 15%, 0.12), 0 8px 20px hsla(172, 30%, 15%, 0.08);

--dark-shadow-raised:  0 1px 3px hsla(0, 0%, 0%, 0.3), 0 1px 2px hsla(0, 0%, 0%, 0.2);
--dark-shadow-overlay: 0 10px 30px hsla(0, 0%, 0%, 0.4), 0 4px 12px hsla(0, 0%, 0%, 0.2);
```

### Spacing (8pt grid)

```css
--space-2xs: 4px;   /* icon-label gap, badge padding, micro adjustments */
--space-xs:  8px;   /* between related elements, compact lists, inline */
--space-sm:  16px;  /* default gap, card padding, form groups */
--space-md:  24px;  /* section internal spacing, card/modal padding */
--space-lg:  32px;  /* between form sections, sidebar/card generous padding */
--space-xl:  48px;  /* between page sections, side margins */
--space-2xl: 64px;  /* page top/bottom padding */
--space-3xl: 96px;  /* hero spacing, between main regions */
```

### Border Radius

```css
--radius-xs:   4px;    /* badges, code snippets, small tags */
--radius-sm:   8px;    /* buttons, inputs, alerts, dropdowns */
--radius-md:   16px;   /* cards, modals, panels */
--radius-lg:   32px;   /* large containers, hero sections */
--radius-full: 9999px; /* avatars, pills, toggles */
```

### Borders

| Style | CSS | Usage |
|---|---|---|
| Default | `1px solid var(--stroke-weak)` | Card borders, dividers, separators |
| Strong | `2px solid var(--stroke-strong)` | Input borders (3:1 contrast) |
| Brand | `2px solid var(--brand)` | Focused inputs, active tabs |
| None | `border: none` | Elevated cards (use shadows instead) |

### Typography

**Font stack:**

| Role | Family | Weights |
|---|---|---|
| Display / Headings | `'Montserrat', sans-serif` | 500, 600, 700 |
| Body / UI | `'Inter', -apple-system, BlinkMacSystemFont, sans-serif` | 300, 400, 500, 600 |
| Code / Tokens | `'JetBrains Mono', monospace` | 400, 500 |

**Type scale (Major Third — 1.25 ratio):**

```css
--text-xs:   0.75rem;   /* 12px */
--text-sm:   0.875rem;  /* 14px */
--text-base: 1rem;      /* 16px */
--text-lg:   1.25rem;   /* 20px */
--text-xl:   1.563rem;  /* 25px */
--text-2xl:  1.953rem;  /* 31.3px */
--text-3xl:  2.441rem;  /* 39.1px */
--text-4xl:  3.052rem;  /* 48.8px */
```

**Rules by level:**

| Property | Headings (4xl–lg) | Body (base–sm) | Caption/Label (xs) |
|---|---|---|---|
| Font | Montserrat | Inter | Inter |
| Weight | 600–700 | 400–500 | 500–600 |
| Line height | 1.1–1.25 | 1.5–1.6 | 1.3–1.4 |
| Letter-spacing | -0.02em to -0.01em | 0 | +0.04em to +0.1em |
| Max line length | 20ch (hero) – 35ch | 55ch–75ch | — |

**Per-step details:**

- `text-4xl`: Montserrat 700, line-height 1.1, letter-spacing -0.02em
- `text-3xl`: Montserrat 700, line-height 1.15, letter-spacing -0.02em
- `text-2xl`: Montserrat 600, line-height 1.2, letter-spacing -0.01em
- `text-xl`: Montserrat 600, line-height 1.25
- `text-lg`: Montserrat 600, line-height 1.3
- `text-base`: Inter 400, line-height 1.6
- `text-sm`: Inter 400, line-height 1.5, color `--text-weak`
- `text-xs`: Inter 500, line-height 1.4, uppercase, letter-spacing 0.06em, color `--text-disabled`

### Animation — Easing

```css
--ease-out:    cubic-bezier(0.16, 1, 0.3, 1);
--ease-in-out: cubic-bezier(0.65, 0, 0.35, 1);
--ease-spring: cubic-bezier(0.34, 1.56, 0.64, 1);
--ease-linear: linear;
```

### Animation — Durations

```css
--duration-instant: 100ms; /* color changes, opacity */
--duration-fast:    150ms; /* hover, focus ring, tooltip */
--duration-base:    250ms; /* component transitions, dropdown, card hover */
--duration-slow:    400ms; /* modal open, section reveal, dark mode toggle */
--duration-slower:  600ms; /* staggered reveals, page transitions */
```

### Animation — Keyframes

```css
/* Skeleton shimmer */
@keyframes skeleton-shimmer {
  0%   { background-position: -200px 0; }
  100% { background-position: 200px 0; }
}
.skeleton {
  background: linear-gradient(90deg, var(--stroke-weak) 0%, var(--fill) 50%, var(--stroke-weak) 100%);
  background-size: 400px 100%;
  animation: skeleton-shimmer 1.5s infinite var(--ease-linear);
  border-radius: var(--radius-xs);
}

/* Spinner */
@keyframes spin { to { transform: rotate(360deg); } }
.spinner {
  width: 20px; height: 20px;
  border: 2px solid var(--stroke-weak);
  border-top-color: var(--brand);
  border-radius: 50%;
  animation: spin 0.6s linear infinite;
}
```

### Animation — Hover Patterns

- Lift: `transform: translateY(-4px); box-shadow: var(--shadow-overlay);`
- Scale: `transform: scale(1.1);`
- Rotate: `transform: rotate(90deg);`
- Fade: `opacity: 0.5;`
- Base transition: `all var(--duration-base) var(--ease-out)`

### Layout

```css
--sidebar-width: 260px;
--content-max:   960px;
--grid-columns:  12;
--grid-gutter:   24px;
```

**Base grid:**
```css
display: grid;
grid-template-columns: repeat(12, 1fr);
gap: var(--grid-gutter); /* 24px */
max-width: 1120px;
margin: 0 auto;
padding: 0 var(--space-lg); /* 32px side margins */
```

**Breakpoints:**

| Name | Min-width | Columns | Gutter | Margin |
|---|---|---|---|---|
| `xs` | 0 | 4 | 16px | 16px |
| `sm` | 640px | 8 | 16px | 24px |
| `md` | 768px | 12 | 24px | 32px |
| `lg` | 1024px | 12 | 24px | 48px |
| `xl` | 1280px | 12 | 24px | auto |

**Content widths:**

| Token/Context | Max-width | Usage |
|---|---|---|
| `--content-max` | 960px | Documentation, settings pages |
| Page container | 1120px | Main app layout |
| Reading width | 65ch | Body text, descriptions |
| Wide container | 1280px | Dashboards, data-heavy pages |

### Color Contrast & Accessibility

| Token | Ratio on white | WCAG | Usage |
|---|---|---|---|
| `--text-strong` | ~12:1 | AAA | Headings, body text, labels |
| `--text-weak` | ~5:1 | AA | Secondary text, descriptions |
| `--brand` | ~4.5:1 | AA | Links, interactive elements |
| `--stroke-strong` | ~3:1 | AA (non-text) | Input borders, icons |
| `--text-disabled` | ~2.5:1 | Decorative | Disabled text only |

### Gradients

```css
/* Brand */         linear-gradient(135deg, var(--teal-600), var(--teal-400))
/* Deep Teal */     linear-gradient(135deg, var(--teal-800), var(--teal-500))
/* Brand+Accent */  linear-gradient(135deg, var(--teal-500), var(--amber-400))
/* Dark Elevation */linear-gradient(180deg, var(--dark-bg-base), var(--dark-bg-overlay))
```

---

## Components

### Button `.btn`

**Base:** `display: inline-flex; align-items: center; gap: 6px; padding: 10px 20px; font-size: var(--text-sm); font-weight: 600; line-height: 1; border: 2px solid transparent; border-radius: var(--radius-sm); min-height: 40px; transition: all var(--duration-fast) ease;`

**Icons in buttons:** `width: 16px; height: 16px; flex-shrink: 0;`

**Sizes:**

| Mod | Class | Padding | Font-size | Min-height |
|---|---|---|---|---|
| sm | `.btn--sm` | 6px 14px | var(--text-xs) | 32px |
| md | (default) | 10px 20px | var(--text-sm) | 40px |
| lg | `.btn--lg` | 14px 28px | var(--text-base) | 48px |

**Primary variant `.btn--primary`:**

| State | Background | Border-color | Color | Other |
|---|---|---|---|---|
| default | `var(--brand)` | `var(--brand)` | white | — |
| hover | `var(--brand-hover)` | `var(--brand-hover)` | white | — |
| active | `var(--brand-press)` | `var(--brand-press)` | white | — |
| focus | `var(--brand)` | `var(--brand)` | white | `outline: 2px solid var(--brand); outline-offset: 2px;` |
| disabled | `var(--stroke-weak)` | `var(--stroke-weak)` | `var(--text-disabled)` | `cursor: not-allowed;` |
| loading | `var(--brand)` | `var(--brand)` | transparent | white 16px spinner overlaid, `pointer-events: none;` |

Dark mode override: all states use `color: var(--dark-text-on-brand)` instead of white. Loading spinner also uses `var(--dark-text-on-brand)`.

**Secondary variant `.btn--secondary`:**

| State | Background | Border-color | Color |
|---|---|---|---|
| default | transparent | `var(--brand)` | `var(--brand)` |
| hover | `var(--brand-subtle)` | `var(--brand)` | `var(--brand)` |
| active | `hsla(172, 65%, 38%, 0.12)` | `var(--brand)` | `var(--brand)` |
| focus | transparent | `var(--brand)` | `var(--brand)` + outline |
| disabled | transparent | `var(--stroke-weak)` | `var(--text-disabled)` |

**Ghost variant `.btn--ghost`:**

| State | Background | Color |
|---|---|---|
| default | transparent | `var(--text-weak)` |
| hover | `var(--fill)` | `var(--text-strong)` |
| active | `var(--stroke-weak)` | `var(--text-strong)` |
| focus | transparent | + outline |
| disabled | transparent | `var(--text-disabled)` |

**Danger variant `.btn--danger`:**

| State | Background | Border-color | Color |
|---|---|---|---|
| default | `var(--error)` | `var(--error)` | white |
| hover | `hsla(4, 70%, 44%, 1)` | `hsla(4, 70%, 44%, 1)` | white |
| active | `hsla(4, 70%, 38%, 1)` | `hsla(4, 70%, 38%, 1)` | white |
| focus | `var(--error)` | `var(--error)` | white + `outline: 2px solid var(--error); outline-offset: 2px;` |
| disabled | `var(--stroke-weak)` | `var(--stroke-weak)` | `var(--text-disabled)` |

### Input `.form-input`

**Base:** `padding: 10px 14px; font-size: var(--text-sm); line-height: 1.4; color: var(--text-strong); background: var(--background); border: 2px solid var(--stroke-strong); border-radius: var(--radius-sm); min-height: 40px; transition: border-color var(--duration-fast), box-shadow var(--duration-fast);`

**Placeholder:** `color: var(--text-disabled);`

**Sizes:**

| Mod | Class | Padding | Font-size | Min-height |
|---|---|---|---|---|
| sm | `.form-input--sm` | 6px 10px | var(--text-xs) | 32px |
| md | (default) | 10px 14px | var(--text-sm) | 40px |
| lg | `.form-input--lg` | 14px 18px | var(--text-base) | 48px |

**States:**

| State | Border-color | Box-shadow |
|---|---|---|
| default | `var(--stroke-strong)` | none |
| focus | `var(--brand)` | `0 0 0 3px hsla(172, 65%, 38%, 0.15)` |
| error | `var(--error)` | focus: `0 0 0 3px hsla(4, 70%, 50%, 0.15)` |
| success | `var(--success)` | focus: `0 0 0 3px hsla(152, 60%, 40%, 0.15)` |
| disabled | `var(--stroke-weak)` | `background: var(--fill); color: var(--text-disabled);` |

**Form group:** `.form-group` — `display: flex; flex-direction: column; gap: 6px; max-width: 360px;`
**Label:** `.form-label` — `font-size: var(--text-sm); font-weight: 600; color: var(--text-strong);`
**Helper:** `.form-helper` — `font-size: var(--text-xs); color: var(--text-weak);`
**Helper error:** `.form-helper--error` — `color: var(--error);`
**Helper success:** `.form-helper--success` — `color: var(--success);`

### Select `.form-select`

Extends `.form-input`. `appearance: none;` with chevron SVG as background-image positioned `right 12px center`. `padding-right: 40px;`

### Textarea

Uses class `.form-input` with `rows` attribute. Same states as Input.

### Checkbox `.checkbox`

**Base:** `appearance: none; width: 18px; height: 18px; border: 2px solid var(--stroke-strong); border-radius: 4px; transition: all var(--duration-fast);`

| State | Background | Border-color | Indicator |
|---|---|---|---|
| unchecked | transparent | `var(--stroke-strong)` | — |
| checked | `var(--brand)` | `var(--brand)` | white checkmark (pseudo-element, 6×10px, `rotate(45deg)`) |
| indeterminate | `var(--brand)` | `var(--brand)` | white horizontal line (8×2px) |
| disabled | transparent | `var(--stroke-weak)` | — |
| disabled+checked | `var(--text-disabled)` | `var(--text-disabled)` | checkmark |

**Focus:** `outline: 2px solid var(--brand); outline-offset: 2px;`
**Wrapper:** `.checkbox-group` — `display: flex; align-items: center; gap: var(--space-xs); font-size: var(--text-sm);`

### Radio `.radio`

**Base:** `appearance: none; width: 18px; height: 18px; border: 2px solid var(--stroke-strong); border-radius: 50%; transition: all var(--duration-fast);`

| State | Border-color | Indicator |
|---|---|---|
| unchecked | `var(--stroke-strong)` | — |
| checked | `var(--brand)` | `var(--brand)` circle 8×8px centered |
| disabled | `var(--stroke-weak)` | — |

**Focus:** `outline: 2px solid var(--brand); outline-offset: 2px;`

### Toggle `.toggle`

**Dimensions:** `width: 44px; height: 24px;`
**Track:** `.toggle-track` — `background: var(--stroke-weak); border-radius: 12px; transition: background var(--duration-fast);`
**Knob:** `.toggle-knob` — `width: 20px; height: 20px; background: white; border-radius: 50%; box-shadow: var(--shadow-xs); top: 2px; left: 2px; transition: transform var(--duration-fast) var(--ease-out);`

| State | Track | Knob |
|---|---|---|
| off | `var(--stroke-weak)` | `left: 2px` |
| on | `var(--brand)` | `transform: translateX(20px)` |
| disabled off | `var(--fill)` | `background: var(--stroke-weak)` |

### Card `.card`

**Base:** `border-radius: var(--radius-md); padding: var(--space-lg); transition: all var(--duration-base) var(--ease-out);`

| Variant | Class | Background | Border | Shadow | Hover |
|---|---|---|---|---|---|
| Elevated | `.card--elevated` | `var(--background)` | none | `var(--shadow-raised)` | `box-shadow: var(--shadow-overlay); transform: translateY(-2px);` |
| Outlined | `.card--outlined` | `var(--background)` | `1px solid var(--stroke-weak)` | none | `border-color: var(--stroke-strong);` |
| Filled | `.card--filled` | `var(--fill)` | `1px solid transparent` | none | `border-color: var(--stroke-weak);` |

**Card title:** `font-size: var(--text-base); font-weight: 600; margin-bottom: var(--space-xs);`
**Card text:** `font-size: var(--text-sm); color: var(--text-weak); line-height: 1.6;`

### Badge `.badge`

**Base:** `display: inline-flex; align-items: center; gap: 4px; padding: 3px 10px; border-radius: var(--radius-full); font-size: var(--text-xs); font-weight: 600; line-height: 1.4;`

**Color variants:**

| Class | Background | Color |
|---|---|---|
| `.badge--brand` | `var(--brand-subtle)` | `var(--brand)` |
| `.badge--accent` | `var(--accent-subtle)` | `hsla(38, 70%, 38%, 1)` |
| `.badge--neutral` | `var(--fill)` | `var(--text-weak)` + `border: 1px solid var(--stroke-weak)` |
| `.badge--success` | `var(--success-subtle)` | `var(--success)` |
| `.badge--error` | `var(--error-subtle)` | `var(--error)` |
| `.badge--warning` | `var(--warning-subtle)` | `hsla(38, 75%, 38%, 1)` |

**Sizes:**

| Mod | Class | Padding | Font-size |
|---|---|---|---|
| sm | `.badge--sm` | 1px 8px | 0.625rem |
| md | (default) | 3px 10px | var(--text-xs) |
| lg | `.badge--lg` | 5px 14px | var(--text-sm) |

**Badge icons:** `width: 12px; height: 12px;`
**Dismiss:** `.badge-dismiss` — `cursor: pointer; opacity: 0.6;` hover: `opacity: 1;`

### Alert `.alert`

**Base:** `display: flex; gap: var(--space-sm); padding: var(--space-sm) var(--space-md); border-radius: var(--radius-sm); font-size: var(--text-sm); line-height: 1.5; border: 1px solid transparent;`

**Alert icons:** `width: 20px; height: 20px; margin-top: 1px;`

| Variant | Class | Background | Border-color | Icon color |
|---|---|---|---|---|
| Info | `.alert--info` | `var(--info-subtle)` | `hsla(200, 50%, 70%, 0.3)` | `var(--info)` |
| Success | `.alert--success` | `var(--success-subtle)` | `hsla(152, 40%, 60%, 0.3)` | `var(--success)` |
| Warning | `.alert--warning` | `var(--warning-subtle)` | `hsla(38, 60%, 60%, 0.3)` | `var(--warning)` |
| Error | `.alert--error` | `var(--error-subtle)` | `hsla(4, 50%, 70%, 0.3)` | `var(--error)` |

Alert text: `color: var(--text-strong)` for all variants.
**Title:** `.alert-title` — `font-weight: 600; margin-bottom: 2px;`
**Dismiss:** `.alert-dismiss` — `color: var(--text-disabled);` hover: `color: var(--text-strong);`

### Toast `.toast`

**Base:** `display: flex; align-items: center; gap: var(--space-sm); padding: var(--space-sm) var(--space-md); background: var(--text-strong); color: var(--background); border-radius: var(--radius-sm); font-size: var(--text-sm); box-shadow: var(--shadow-overlay); max-width: 380px;`

**Toast icons:** `width: 20px; height: 20px;` — success icon color: `var(--dark-brand)`
**Action:** `.toast-action` — `font-weight: 600; color: var(--dark-brand); cursor: pointer; white-space: nowrap;`

### Modal

**Overlay:** `.modal-overlay` — `background: hsla(172, 20%, 8%, 0.6); backdrop-filter: blur(4px); z-index: 1000;`
Open transition: `opacity var(--duration-base) var(--ease-out)`

**Modal:** `.modal` — `background: var(--background); border-radius: var(--radius-md); box-shadow: var(--shadow-xl); width: min(480px, 90vw); max-height: 85vh; overflow-y: auto;`
Entry animation: `transform: translateY(20px) scale(0.97)` → `translateY(0) scale(1)` with `var(--duration-base) var(--ease-out)`

**Header:** `padding: var(--space-md) var(--space-lg); border-bottom: 1px solid var(--stroke-weak);` Title: `font-size: var(--text-lg); font-weight: 600;`
**Body:** `padding: var(--space-lg); font-size: var(--text-sm); color: var(--text-weak); line-height: 1.7;`
**Footer:** `padding: var(--space-sm) var(--space-lg); border-top: 1px solid var(--stroke-weak); display: flex; justify-content: flex-end; gap: var(--space-xs);`
**Close button:** `border-radius: var(--radius-xs);` hover: `color: var(--text-strong); background: var(--fill);`

Close: Escape key + click on overlay.

### Tooltip `[data-tooltip]`

CSS-only via `data-tooltip` attribute. Positioned above the element.

```css
[data-tooltip]::after {
  content: attr(data-tooltip);
  bottom: calc(100% + 8px);
  left: 50%; transform: translateX(-50%) translateY(4px);
  padding: 6px 12px;
  background: var(--text-strong);
  color: var(--background);
  font-size: var(--text-xs); font-weight: 500;
  border-radius: var(--radius-xs);
  white-space: nowrap;
  z-index: 50;
  transition: opacity var(--duration-fast), transform var(--duration-fast);
}
/* hover: opacity 1, translateY(0) */
```

### Avatar `.avatar`

**Base:** `border-radius: 50%; background: var(--brand-subtle); color: var(--brand); font-weight: 600;`

| Size | Class | Size | Font-size |
|---|---|---|---|
| sm | `.avatar--sm` | 28px | 0.625rem |
| md | `.avatar--md` | 36px | var(--text-xs) |
| lg | `.avatar--lg` | 48px | var(--text-sm) |
| xl | `.avatar--xl` | 64px | var(--text-lg) |

**Images:** `width: 100%; height: 100%; object-fit: cover; border-radius: 50%;`

**Status indicator** `.avatar-status`:
- Base: `width: 10px; height: 10px; bottom: -1px; right: -1px; border: 2px solid var(--background);`
- `.avatar--lg .avatar-status`: `width: 12px; height: 12px;`
- `.avatar--xl .avatar-status`: `width: 14px; height: 14px; border-width: 3px;`

| State | Class | Background |
|---|---|---|
| online | `.avatar-status--online` | `var(--success)` |
| offline | `.avatar-status--offline` | `var(--text-disabled)` |
| busy | `.avatar-status--busy` | `var(--error)` |

### Tabs `.tabs`

**Container:** `display: flex; border-bottom: 1px solid var(--stroke-weak);`
**Tab item:** `.tab-item` — `padding: var(--space-xs) var(--space-sm); font-size: var(--text-sm); font-weight: 500; color: var(--text-weak); margin-bottom: -1px; transition: color var(--duration-base) var(--ease-out);`
- hover: `color: var(--text-strong);`
- active: `color: var(--brand);`

**Indicator:** `.tabs-indicator` — `height: 2px; background: var(--brand);` animated with `transform` and `width` via `var(--duration-base) var(--ease-out)`.
**Content:** `.tab-content` — `display: none; padding: var(--space-md) 0; font-size: var(--text-sm); color: var(--text-weak);` `.tab-content.active`: `display: block;`

### Breadcrumb `.breadcrumb`

**Container:** `display: flex; align-items: center; gap: var(--space-xs); font-size: var(--text-sm);`
**Link:** `color: var(--text-weak);` hover: `color: var(--brand);`
**Separator:** `color: var(--text-disabled); font-size: var(--text-xs);` — character `/`
**Current:** `color: var(--text-strong); font-weight: 500;` — no link.

### Pagination `.pagination`

**Container:** `display: flex; align-items: center; gap: 4px;`
**Page item:** `.page-item` — `min-width: 36px; height: 36px; padding: 0 8px; font-size: var(--text-sm); font-weight: 500; color: var(--text-weak); border: 1px solid transparent; border-radius: var(--radius-sm);`

| State | Background | Color | Border |
|---|---|---|---|
| default | transparent | `var(--text-weak)` | transparent |
| hover | `var(--fill)` | `var(--text-strong)` | `var(--stroke-weak)` |
| active | `var(--brand)` | white | `var(--brand)` |
| disabled | transparent | `var(--text-disabled)` | transparent |

### Table `.table`

**Base:** `width: 100%; border-collapse: collapse; font-size: var(--text-sm);`
**Header th:** `text-align: left; padding: var(--space-sm); border-bottom: 2px solid var(--stroke-weak); font-weight: 600; font-size: var(--text-xs); text-transform: uppercase; letter-spacing: 0.04em; color: var(--text-weak);`
**Cell td:** `padding: var(--space-sm); border-bottom: 1px solid var(--stroke-weak);`

| Variant | Class | Effect |
|---|---|---|
| Striped | `.table--striped` | `tr:nth-child(even) { background: var(--fill); }` |
| Hoverable | `.table--hoverable` | `tr:hover { background: var(--brand-subtle); }` |

### Dropdown `.dropdown`

**Menu:** `.dropdown-menu` — `min-width: 200px; background: var(--background); border: 1px solid var(--stroke-weak); border-radius: var(--radius-sm); box-shadow: var(--shadow-overlay); padding: var(--space-2xs) 0; z-index: 50;`
Animation: `opacity 0, translateY(-8px)` → `opacity 1, translateY(0)` with `var(--duration-fast) var(--ease-out)`

**Item:** `.dropdown-item` — `padding: 8px var(--space-sm); font-size: var(--text-sm); color: var(--text-strong);` hover: `background: var(--fill);`
**Item icons:** `width: 16px; height: 16px; color: var(--text-weak);`
**Divider:** `height: 1px; background: var(--stroke-weak); margin: var(--space-2xs) 0;`
**Destructive item:** `color: var(--error);`

### Empty State `.empty-state`

**Base:** `text-align: center; padding: var(--space-2xl) var(--space-lg);`
**Icon:** `width: 64px; height: 64px; color: var(--brand-muted); margin: 0 auto var(--space-sm);`
**Title:** `font-size: var(--text-lg); font-weight: 600; margin-bottom: var(--space-xs);`
**Text:** `color: var(--text-weak); font-size: var(--text-sm); margin-bottom: var(--space-md);`
Structure: icon + title + description + CTA button.

---

## Iconography

**Library:** Lucide Icons (lucide.dev) — MIT — active fork of Feather Icons.
**Integration:** CDN + `data-lucide` attribute.

### Style

- Outline (never filled for UI icons)
- Stroke-width: 1.5px for 24-32px, 2px for 16-20px
- Line cap: `round`
- Line join: `round`
- ViewBox: `0 0 24 24`
- Color: `currentColor`
- Fill: `none`

### Icon Sizes

| Name | Class | Pixels | Stroke | Usage |
|---|---|---|---|---|
| sm | `.icon-16` | 16px | 2px | Inline with text, badges, sm buttons |
| md | `.icon-20` | 20px | 2px | Alerts, toasts, md buttons |
| default | `.icon-24` | 24px | 1.5px | Navigation, dropdowns, standalone |
| lg | `.icon-32` | 32px | 1.5px | Card headers, highlighted sections |

### Icon Colors by Context

| Context | Token | Usage |
|---|---|---|
| Default UI | `--text-weak` | Navigation, menus, secondary actions |
| Interactive | `--brand` | Primary buttons, active links |
| On dark background | `--dark-text-base` | Dark mode |
| Error | `--error` | Error alerts, destructive actions |
| Success | `--success` | Success alerts/toasts |
| Warning | `--warning` | Warning alerts |
| Info | `--info` | Informational alerts |
| Disabled | `--text-disabled` | Disabled states |

### Icon Rules

- Icon-text gap in buttons/badges: `6px`
- Position in buttons: left of text, vertically centered
- Minimum size: 16px
- Standalone touch area: minimum 40px (including padding)
- Decorative: `aria-hidden="true"` — Meaningful: descriptive `aria-label`
- Never mix with other libraries. Single source only.
- Dark mode: same set, color inherited via `currentColor`

### Recommended Icons by Category

**Navigation:** home, menu, chevron-left, chevron-right, chevron-down, arrow-left, arrow-right, external-link, log-out
**CRUD:** plus, pencil, trash-2, copy, save, download, upload, refresh-cw
**Feedback/States:** check-circle, alert-circle, alert-triangle, x-circle, info, loader
**Form:** search, eye, eye-off, calendar, clock, filter, sliders-horizontal
**Communication:** bell, mail, message-square, send
**Users/Account:** user, users, settings, shield, key
**Data/AI:** brain, activity, bar-chart-2, trending-up, cpu, database, network, zap, layers
**Empty state:** inbox, folder-open, file-x, package

### Image Aspect Ratios

| Ratio | Usage |
|---|---|
| 1:1 | Avatars, thumbnails, app icons |
| 16:9 | Hero, video thumbnails, screenshots |
| 4:3 | Product images, feature illustrations |
| 3:2 | Blog covers, card images |

---

## Global Rules

### Accessibility

- Text contrast: minimum 4.5:1 (AA) for body, 3:1 for large text and non-text
- Focus: `outline: 2px solid var(--brand); outline-offset: 2px;` on every interactive element
- Touch area: minimum 40px, 48px for primary actions
- Never use color alone to convey meaning — pair with icons, labels, or patterns
- Respect `prefers-reduced-motion` — disable non-essential animations
- All form inputs: visible labels above the field
- All images: descriptive alt text or `role="presentation"`

### UI Voice & Tone

| Context | Tone | Example |
|---|---|---|
| Error | Calm, solution-oriented | "Unable to save. Check your connection and try again." |
| Success | Brief, confirmatory | "Settings saved." |
| Empty state | Encouraging, action-oriented | "No agents configured. Start by creating the first one." |
| Placeholder | Instructive, lowercase | "name@company.com" |
| Destructive action | Direct, clear consequences | "This action is irreversible. Do you want to proceed?" |
| Loading | Brief or absent | "Loading..." or skeleton without text |

### Loading Patterns

- **Spinner:** for point-in-time actions (saving, submit)
- **Skeleton:** for awaited content (text, lists, cards) — shimmer with gradient
- **Loading button:** transparent text + white spinner overlaid

### Responsive

```css
@media (max-width: 768px) {
  /* Sidebar hidden */
  /* Main: margin-left 0, padding var(--space-md) */
}
```

### Design Principles

1. **Clarity Before Decoration** — Every element must earn its place. No gradient/shadow/animation that is purely aesthetic.
2. **Consistent Rhythm** — 8pt grid and type scale applied with rigor.
3. **Accessible by Default** — WCAG AA minimum. Never color alone. Focus on every interactive element.
4. **Organic Precision** — Teal-tinted neutrals, generous spacing, soft curves.
5. **Progressive Disclosure** — Only what is needed at each step. Hierarchy and space to reveal complexity.

---

## Don'ts

- Never use amber/accent for interactive elements (conflicts with warning)
- Never rely on color alone to convey meaning
- Never purely decorative animations
- Never animations longer than 600ms
- Never animations that block interaction
- Never fast repeated animations
- Never non-disableable motion (respect `prefers-reduced-motion`)
- Never mix Lucide icons with other libraries
- Never icons below 16px
- Never filled icons for UI (outline only)
- Never gradients/shadows/animations used purely for aesthetics
- Never show everything at once — reveal progressively
