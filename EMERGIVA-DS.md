# Emergiva Design System v1.0

## Token

### Colori — Scala Teal Brand (H172)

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

### Colori — Scala Amber Accento (H38)

Solo decorativo. Mai per elementi interattivi (conflitto con stati warning).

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

### Colori — Scala Neutri (sfumatura teal)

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

### Colori Semantici — Light Mode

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

### Colori di Sistema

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

### Dark Mode — Primitivi

```css
--dark-bg-base:    hsla(172, 20%, 8%, 1);
--dark-bg-raised:  hsla(172, 16%, 12%, 1);
--dark-bg-overlay: hsla(172, 12%, 16%, 1);
--dark-brand:      hsla(172, 50%, 60%, 1);

--dark-text-strong:   hsla(172, 15%, 93%, 1);
--dark-text-base:     hsla(172, 10%, 78%, 1);
--dark-text-weak:     hsla(172, 8%, 55%, 1);
--dark-text-disabled: hsla(172, 5%, 38%, 1);

--dark-stroke-strong: hsla(172, 10%, 30%, 1);
--dark-stroke-weak:   hsla(172, 8%, 18%, 1);
--dark-accent:        hsla(38, 75%, 62%, 1);
```

### Dark Mode — Rimappatura Token Semantici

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

### Dark Mode — Regole Componenti

- Card elevate: `background: var(--dark-bg-raised); box-shadow: none;` hover: `background: var(--dark-bg-overlay); transform: none;`
- Shadow card: `background: var(--dark-bg-raised); border: 1px solid var(--dark-stroke-weak);`
- Dropdown menu: `box-shadow: none; border-color: var(--dark-stroke-strong);`
- Toast: `box-shadow: none; border: 1px solid var(--dark-stroke-weak);`
- Modal: `box-shadow: none;`

### Ombre

```css
--shadow-xs:      0 1px 2px hsla(172, 30%, 15%, 0.05);
--shadow-raised:  0 1px 3px hsla(172, 30%, 15%, 0.08), 0 1px 2px hsla(172, 30%, 15%, 0.12);
--shadow-md:      0 4px 6px hsla(172, 30%, 15%, 0.07), 0 2px 4px hsla(172, 30%, 15%, 0.06);
--shadow-overlay: 0 10px 30px hsla(172, 30%, 15%, 0.10), 0 4px 12px hsla(172, 30%, 15%, 0.06);
--shadow-xl:      0 20px 50px hsla(172, 30%, 15%, 0.12), 0 8px 20px hsla(172, 30%, 15%, 0.08);

--dark-shadow-raised:  0 1px 3px hsla(0, 0%, 0%, 0.3), 0 1px 2px hsla(0, 0%, 0%, 0.2);
--dark-shadow-overlay: 0 10px 30px hsla(0, 0%, 0%, 0.4), 0 4px 12px hsla(0, 0%, 0%, 0.2);
```

### Spaziatura (griglia 8pt)

```css
--space-2xs: 4px;   /* gap icona-etichetta, padding badge, micro aggiustamenti */
--space-xs:  8px;   /* tra elementi correlati, liste compatte, inline */
--space-sm:  16px;  /* gap predefinito, padding card, gruppi form */
--space-md:  24px;  /* spaziatura interna sezione, padding card/modale */
--space-lg:  32px;  /* tra sezioni form, padding sidebar/card generoso */
--space-xl:  48px;  /* tra sezioni pagina, margini laterali */
--space-2xl: 64px;  /* padding superiore/inferiore pagina */
--space-3xl: 96px;  /* spaziatura hero, tra regioni principali */
```

### Raggio Bordi

```css
--radius-xs:   4px;    /* badge, frammenti codice, tag piccoli */
--radius-sm:   8px;    /* bottoni, input, alert, dropdown */
--radius-md:   16px;   /* card, modali, pannelli */
--radius-lg:   32px;   /* contenitori grandi, sezioni hero */
--radius-full: 9999px; /* avatar, pill, toggle */
```

### Bordi

| Stile | CSS | Utilizzo |
|---|---|---|
| Predefinito | `1px solid var(--stroke-weak)` | Bordi card, divisori, separatori |
| Forte | `2px solid var(--stroke-strong)` | Bordi input (contrasto 3:1) |
| Brand | `2px solid var(--brand)` | Input con focus, tab attive |
| Nessuno | `border: none` | Card elevate (usare ombre) |

### Tipografia

**Font stack:**

| Ruolo | Famiglia | Pesi |
|---|---|---|
| Display / Titoli | `'Montserrat', sans-serif` | 500, 600, 700 |
| Corpo / UI | `'Inter', -apple-system, BlinkMacSystemFont, sans-serif` | 300, 400, 500, 600 |
| Codice / Token | `'JetBrains Mono', monospace` | 400, 500 |

**Scala tipografica (Terza Maggiore — rapporto 1.25):**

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

**Regole per livello:**

| Proprietà | Titoli (4xl–lg) | Corpo (base–sm) | Didascalia/Etichetta (xs) |
|---|---|---|---|
| Font | Montserrat | Inter | Inter |
| Peso | 600–700 | 400–500 | 500–600 |
| Altezza riga | 1.1–1.25 | 1.5–1.6 | 1.3–1.4 |
| Letter-spacing | -0.02em a -0.01em | 0 | +0.04em a +0.1em |
| Lunghezza max riga | 20ch (hero) – 35ch | 55ch–75ch | — |

**Dettagli per step:**

- `text-4xl`: Montserrat 700, line-height 1.1, letter-spacing -0.02em
- `text-3xl`: Montserrat 700, line-height 1.15, letter-spacing -0.02em
- `text-2xl`: Montserrat 600, line-height 1.2, letter-spacing -0.01em
- `text-xl`: Montserrat 600, line-height 1.25
- `text-lg`: Montserrat 600, line-height 1.3
- `text-base`: Inter 400, line-height 1.6
- `text-sm`: Inter 400, line-height 1.5, colore `--text-weak`
- `text-xs`: Inter 500, line-height 1.4, uppercase, letter-spacing 0.06em, colore `--text-disabled`

### Animazione — Easing

```css
--ease-out:    cubic-bezier(0.16, 1, 0.3, 1);
--ease-in-out: cubic-bezier(0.65, 0, 0.35, 1);
--ease-spring: cubic-bezier(0.34, 1.56, 0.64, 1);
--ease-linear: linear;
```

### Animazione — Durate

```css
--duration-instant: 100ms; /* cambi colore, opacità */
--duration-fast:    150ms; /* hover, focus ring, tooltip */
--duration-base:    250ms; /* transizioni componenti, dropdown, hover card */
--duration-slow:    400ms; /* apertura modale, rivelazione sezione, dark mode toggle */
--duration-slower:  600ms; /* rivelazioni sfalsate, transizioni pagina */
```

### Animazione — Keyframes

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

### Animazione — Pattern Hover

- Sollevamento: `transform: translateY(-4px); box-shadow: var(--shadow-overlay);`
- Scala: `transform: scale(1.1);`
- Rotazione: `transform: rotate(90deg);`
- Dissolvenza: `opacity: 0.5;`
- Transizione base: `all var(--duration-base) var(--ease-out)`

### Layout

```css
--sidebar-width: 260px;
--content-max:   960px;
--grid-columns:  12;
--grid-gutter:   24px;
```

**Griglia base:**
```css
display: grid;
grid-template-columns: repeat(12, 1fr);
gap: var(--grid-gutter); /* 24px */
max-width: 1120px;
margin: 0 auto;
padding: 0 var(--space-lg); /* 32px margini laterali */
```

**Breakpoints:**

| Nome | Min-width | Colonne | Gutter | Margine |
|---|---|---|---|---|
| `xs` | 0 | 4 | 16px | 16px |
| `sm` | 640px | 8 | 16px | 24px |
| `md` | 768px | 12 | 24px | 32px |
| `lg` | 1024px | 12 | 24px | 48px |
| `xl` | 1280px | 12 | 24px | auto |

**Larghezze contenuto:**

| Token/Contesto | Max-width | Utilizzo |
|---|---|---|
| `--content-max` | 960px | Documentazione, pagine impostazioni |
| Contenitore pagina | 1120px | Layout principale app |
| Larghezza lettura | 65ch | Testo corpo, descrizioni |
| Contenitore ampio | 1280px | Dashboard, pagine con molti dati |

### Contrasto e Accessibilità Colori

| Token | Rapporto su bianco | WCAG | Utilizzo |
|---|---|---|---|
| `--text-strong` | ~12:1 | AAA | Titoli, testo corpo, etichette |
| `--text-weak` | ~5:1 | AA | Testo secondario, descrizioni |
| `--brand` | ~4.5:1 | AA | Link, elementi interattivi |
| `--stroke-strong` | ~3:1 | AA (non-testo) | Bordi input, icone |
| `--text-disabled` | ~2.5:1 | Decorativo | Solo testo disabilitato |

### Gradienti

```css
/* Brand */        linear-gradient(135deg, var(--teal-600), var(--teal-400))
/* Teal Profondo */linear-gradient(135deg, var(--teal-800), var(--teal-500))
/* Brand+Accento */linear-gradient(135deg, var(--teal-500), var(--amber-400))
/* Elevazione Scura */ linear-gradient(180deg, var(--dark-bg-base), var(--dark-bg-overlay))
```

---

## Componenti

### Button `.btn`

**Base:** `display: inline-flex; align-items: center; gap: 6px; padding: 10px 20px; font-size: var(--text-sm); font-weight: 600; line-height: 1; border: 2px solid transparent; border-radius: var(--radius-sm); min-height: 40px; transition: all var(--duration-fast) ease;`

**Icone nei bottoni:** `width: 16px; height: 16px; flex-shrink: 0;`

**Dimensioni:**

| Mod | Classe | Padding | Font-size | Min-height |
|---|---|---|---|---|
| sm | `.btn--sm` | 6px 14px | var(--text-xs) | 32px |
| md | (default) | 10px 20px | var(--text-sm) | 40px |
| lg | `.btn--lg` | 14px 28px | var(--text-base) | 48px |

**Variante Primary `.btn--primary`:**

| Stato | Background | Border-color | Color | Altro |
|---|---|---|---|---|
| default | `var(--brand)` | `var(--brand)` | white | — |
| hover | `var(--brand-hover)` | `var(--brand-hover)` | white | — |
| active | `var(--brand-press)` | `var(--brand-press)` | white | — |
| focus | `var(--brand)` | `var(--brand)` | white | `outline: 2px solid var(--brand); outline-offset: 2px;` |
| disabled | `var(--stroke-weak)` | `var(--stroke-weak)` | `var(--text-disabled)` | `cursor: not-allowed;` |
| loading | `var(--brand)` | `var(--brand)` | transparent | spinner bianco 16px sovrapposto, `pointer-events: none;` |

**Variante Secondary `.btn--secondary`:**

| Stato | Background | Border-color | Color |
|---|---|---|---|
| default | transparent | `var(--brand)` | `var(--brand)` |
| hover | `var(--brand-subtle)` | `var(--brand)` | `var(--brand)` |
| active | `hsla(172, 65%, 38%, 0.12)` | `var(--brand)` | `var(--brand)` |
| focus | transparent | `var(--brand)` | `var(--brand)` + outline |
| disabled | transparent | `var(--stroke-weak)` | `var(--text-disabled)` |

**Variante Ghost `.btn--ghost`:**

| Stato | Background | Color |
|---|---|---|
| default | transparent | `var(--text-weak)` |
| hover | `var(--fill)` | `var(--text-strong)` |
| active | `var(--stroke-weak)` | `var(--text-strong)` |
| focus | transparent | + outline |
| disabled | transparent | `var(--text-disabled)` |

**Variante Danger `.btn--danger`:**

| Stato | Background | Border-color | Color |
|---|---|---|---|
| default | `var(--error)` | `var(--error)` | white |
| hover | `hsla(4, 70%, 44%, 1)` | `hsla(4, 70%, 44%, 1)` | white |
| active | `hsla(4, 70%, 38%, 1)` | `hsla(4, 70%, 38%, 1)` | white |
| focus | `var(--error)` | `var(--error)` | white + `outline: 2px solid var(--error); outline-offset: 2px;` |
| disabled | `var(--stroke-weak)` | `var(--stroke-weak)` | `var(--text-disabled)` |

### Input `.form-input`

**Base:** `padding: 10px 14px; font-size: var(--text-sm); line-height: 1.4; color: var(--text-strong); background: var(--background); border: 2px solid var(--stroke-strong); border-radius: var(--radius-sm); min-height: 40px; transition: border-color var(--duration-fast), box-shadow var(--duration-fast);`

**Placeholder:** `color: var(--text-disabled);`

**Dimensioni:**

| Mod | Classe | Padding | Font-size | Min-height |
|---|---|---|---|---|
| sm | `.form-input--sm` | 6px 10px | var(--text-xs) | 32px |
| md | (default) | 10px 14px | var(--text-sm) | 40px |
| lg | `.form-input--lg` | 14px 18px | var(--text-base) | 48px |

**Stati:**

| Stato | Border-color | Box-shadow |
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

Estende `.form-input`. `appearance: none;` con chevron SVG come background-image posizionato `right 12px center`. `padding-right: 40px;`

### Textarea

Usa classe `.form-input` con attributo `rows`. Stessi stati di Input.

### Checkbox `.checkbox`

**Base:** `appearance: none; width: 18px; height: 18px; border: 2px solid var(--stroke-strong); border-radius: 4px; transition: all var(--duration-fast);`

| Stato | Background | Border-color | Indicatore |
|---|---|---|---|
| unchecked | transparent | `var(--stroke-strong)` | — |
| checked | `var(--brand)` | `var(--brand)` | checkmark bianco (pseudo-element, 6×10px, `rotate(45deg)`) |
| indeterminate | `var(--brand)` | `var(--brand)` | linea bianca orizzontale (8×2px) |
| disabled | transparent | `var(--stroke-weak)` | — |
| disabled+checked | `var(--text-disabled)` | `var(--text-disabled)` | checkmark |

**Focus:** `outline: 2px solid var(--brand); outline-offset: 2px;`
**Wrapper:** `.checkbox-group` — `display: flex; align-items: center; gap: var(--space-xs); font-size: var(--text-sm);`

### Radio `.radio`

**Base:** `appearance: none; width: 18px; height: 18px; border: 2px solid var(--stroke-strong); border-radius: 50%; transition: all var(--duration-fast);`

| Stato | Border-color | Indicatore |
|---|---|---|
| unchecked | `var(--stroke-strong)` | — |
| checked | `var(--brand)` | cerchio `var(--brand)` 8×8px centrato |
| disabled | `var(--stroke-weak)` | — |

**Focus:** `outline: 2px solid var(--brand); outline-offset: 2px;`

### Toggle `.toggle`

**Dimensioni:** `width: 44px; height: 24px;`
**Track:** `.toggle-track` — `background: var(--stroke-weak); border-radius: 12px; transition: background var(--duration-fast);`
**Knob:** `.toggle-knob` — `width: 20px; height: 20px; background: white; border-radius: 50%; box-shadow: var(--shadow-xs); top: 2px; left: 2px; transition: transform var(--duration-fast) var(--ease-out);`

| Stato | Track | Knob |
|---|---|---|
| off | `var(--stroke-weak)` | `left: 2px` |
| on | `var(--brand)` | `transform: translateX(20px)` |
| disabled off | `var(--fill)` | `background: var(--stroke-weak)` |

### Card `.card`

**Base:** `border-radius: var(--radius-md); padding: var(--space-lg); transition: all var(--duration-base) var(--ease-out);`

| Variante | Classe | Background | Bordo | Ombra | Hover |
|---|---|---|---|---|---|
| Elevata | `.card--elevated` | `var(--background)` | none | `var(--shadow-raised)` | `box-shadow: var(--shadow-overlay); transform: translateY(-2px);` |
| Contornata | `.card--outlined` | `var(--background)` | `1px solid var(--stroke-weak)` | none | `border-color: var(--stroke-strong);` |
| Riempita | `.card--filled` | `var(--fill)` | `1px solid transparent` | none | `border-color: var(--stroke-weak);` |

**Titolo card:** `font-size: var(--text-base); font-weight: 600; margin-bottom: var(--space-xs);`
**Testo card:** `font-size: var(--text-sm); color: var(--text-weak); line-height: 1.6;`

### Badge `.badge`

**Base:** `display: inline-flex; align-items: center; gap: 4px; padding: 3px 10px; border-radius: var(--radius-full); font-size: var(--text-xs); font-weight: 600; line-height: 1.4;`

**Varianti colore:**

| Classe | Background | Color |
|---|---|---|
| `.badge--brand` | `var(--brand-subtle)` | `var(--brand)` |
| `.badge--accent` | `var(--accent-subtle)` | `hsla(38, 70%, 38%, 1)` |
| `.badge--neutral` | `var(--fill)` | `var(--text-weak)` + `border: 1px solid var(--stroke-weak)` |
| `.badge--success` | `var(--success-subtle)` | `var(--success)` |
| `.badge--error` | `var(--error-subtle)` | `var(--error)` |
| `.badge--warning` | `var(--warning-subtle)` | `hsla(38, 75%, 38%, 1)` |

**Dimensioni:**

| Mod | Classe | Padding | Font-size |
|---|---|---|---|
| sm | `.badge--sm` | 1px 8px | 0.625rem |
| md | (default) | 3px 10px | var(--text-xs) |
| lg | `.badge--lg` | 5px 14px | var(--text-sm) |

**Icone badge:** `width: 12px; height: 12px;`
**Dismiss:** `.badge-dismiss` — `cursor: pointer; opacity: 0.6;` hover: `opacity: 1;`

### Alert `.alert`

**Base:** `display: flex; gap: var(--space-sm); padding: var(--space-sm) var(--space-md); border-radius: var(--radius-sm); font-size: var(--text-sm); line-height: 1.5; border: 1px solid transparent;`

**Icone alert:** `width: 20px; height: 20px; margin-top: 1px;`

| Variante | Classe | Background | Border-color | Icon color |
|---|---|---|---|---|
| Info | `.alert--info` | `var(--info-subtle)` | `hsla(200, 50%, 70%, 0.3)` | `var(--info)` |
| Success | `.alert--success` | `var(--success-subtle)` | `hsla(152, 40%, 60%, 0.3)` | `var(--success)` |
| Warning | `.alert--warning` | `var(--warning-subtle)` | `hsla(38, 60%, 60%, 0.3)` | `var(--warning)` |
| Error | `.alert--error` | `var(--error-subtle)` | `hsla(4, 50%, 70%, 0.3)` | `var(--error)` |

Testo alert: `color: var(--text-strong)` per tutte le varianti.
**Titolo:** `.alert-title` — `font-weight: 600; margin-bottom: 2px;`
**Dismiss:** `.alert-dismiss` — `color: var(--text-disabled);` hover: `color: var(--text-strong);`

### Toast `.toast`

**Base:** `display: flex; align-items: center; gap: var(--space-sm); padding: var(--space-sm) var(--space-md); background: var(--text-strong); color: var(--background); border-radius: var(--radius-sm); font-size: var(--text-sm); box-shadow: var(--shadow-overlay); max-width: 380px;`

**Icone toast:** `width: 20px; height: 20px;` — colore icona successo: `var(--dark-brand)`
**Azione:** `.toast-action` — `font-weight: 600; color: var(--dark-brand); cursor: pointer; white-space: nowrap;`

### Modal

**Overlay:** `.modal-overlay` — `background: hsla(172, 20%, 8%, 0.6); backdrop-filter: blur(4px); z-index: 1000;`
Transizione apertura: `opacity var(--duration-base) var(--ease-out)`

**Modale:** `.modal` — `background: var(--background); border-radius: var(--radius-md); box-shadow: var(--shadow-xl); width: min(480px, 90vw); max-height: 85vh; overflow-y: auto;`
Animazione entrata: `transform: translateY(20px) scale(0.97)` → `translateY(0) scale(1)` con `var(--duration-base) var(--ease-out)`

**Header:** `padding: var(--space-md) var(--space-lg); border-bottom: 1px solid var(--stroke-weak);` Titolo: `font-size: var(--text-lg); font-weight: 600;`
**Body:** `padding: var(--space-lg); font-size: var(--text-sm); color: var(--text-weak); line-height: 1.7;`
**Footer:** `padding: var(--space-sm) var(--space-lg); border-top: 1px solid var(--stroke-weak); display: flex; justify-content: flex-end; gap: var(--space-xs);`
**Close button:** `border-radius: var(--radius-xs);` hover: `color: var(--text-strong); background: var(--fill);`

Chiusura: tasto Escape + click su overlay.

### Tooltip `[data-tooltip]`

Solo CSS via attributo `data-tooltip`. Posizionato sopra l'elemento.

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

| Dimensione | Classe | Size | Font-size |
|---|---|---|---|
| sm | `.avatar--sm` | 28px | 0.625rem |
| md | `.avatar--md` | 36px | var(--text-xs) |
| lg | `.avatar--lg` | 48px | var(--text-sm) |
| xl | `.avatar--xl` | 64px | var(--text-lg) |

**Immagini:** `width: 100%; height: 100%; object-fit: cover; border-radius: 50%;`

**Indicatore di stato** `.avatar-status`:
- Base: `width: 10px; height: 10px; bottom: -1px; right: -1px; border: 2px solid var(--background);`
- `.avatar--lg .avatar-status`: `width: 12px; height: 12px;`
- `.avatar--xl .avatar-status`: `width: 14px; height: 14px; border-width: 3px;`

| Stato | Classe | Background |
|---|---|---|
| online | `.avatar-status--online` | `var(--success)` |
| offline | `.avatar-status--offline` | `var(--text-disabled)` |
| busy | `.avatar-status--busy` | `var(--error)` |

### Tabs `.tabs`

**Container:** `display: flex; border-bottom: 1px solid var(--stroke-weak);`
**Tab item:** `.tab-item` — `padding: var(--space-xs) var(--space-sm); font-size: var(--text-sm); font-weight: 500; color: var(--text-weak); margin-bottom: -1px; transition: color var(--duration-base) var(--ease-out);`
- hover: `color: var(--text-strong);`
- active: `color: var(--brand);`

**Indicatore:** `.tabs-indicator` — `height: 2px; background: var(--brand);` animato con `transform` e `width` via `var(--duration-base) var(--ease-out)`.
**Contenuto:** `.tab-content` — `display: none; padding: var(--space-md) 0; font-size: var(--text-sm); color: var(--text-weak);` `.tab-content.active`: `display: block;`

### Breadcrumb `.breadcrumb`

**Container:** `display: flex; align-items: center; gap: var(--space-xs); font-size: var(--text-sm);`
**Link:** `color: var(--text-weak);` hover: `color: var(--brand);`
**Separatore:** `color: var(--text-disabled); font-size: var(--text-xs);` — carattere `/`
**Corrente:** `color: var(--text-strong); font-weight: 500;` — senza link.

### Pagination `.pagination`

**Container:** `display: flex; align-items: center; gap: 4px;`
**Page item:** `.page-item` — `min-width: 36px; height: 36px; padding: 0 8px; font-size: var(--text-sm); font-weight: 500; color: var(--text-weak); border: 1px solid transparent; border-radius: var(--radius-sm);`

| Stato | Background | Color | Border |
|---|---|---|---|
| default | transparent | `var(--text-weak)` | transparent |
| hover | `var(--fill)` | `var(--text-strong)` | `var(--stroke-weak)` |
| active | `var(--brand)` | white | `var(--brand)` |
| disabled | transparent | `var(--text-disabled)` | transparent |

### Table `.table`

**Base:** `width: 100%; border-collapse: collapse; font-size: var(--text-sm);`
**Header th:** `text-align: left; padding: var(--space-sm); border-bottom: 2px solid var(--stroke-weak); font-weight: 600; font-size: var(--text-xs); text-transform: uppercase; letter-spacing: 0.04em; color: var(--text-weak);`
**Cell td:** `padding: var(--space-sm); border-bottom: 1px solid var(--stroke-weak);`

| Variante | Classe | Effetto |
|---|---|---|
| Striped | `.table--striped` | `tr:nth-child(even) { background: var(--fill); }` |
| Hoverable | `.table--hoverable` | `tr:hover { background: var(--brand-subtle); }` |

### Dropdown `.dropdown`

**Menu:** `.dropdown-menu` — `min-width: 200px; background: var(--background); border: 1px solid var(--stroke-weak); border-radius: var(--radius-sm); box-shadow: var(--shadow-overlay); padding: var(--space-2xs) 0; z-index: 50;`
Animazione: `opacity 0, translateY(-8px)` → `opacity 1, translateY(0)` con `var(--duration-fast) var(--ease-out)`

**Item:** `.dropdown-item` — `padding: 8px var(--space-sm); font-size: var(--text-sm); color: var(--text-strong);` hover: `background: var(--fill);`
**Icone item:** `width: 16px; height: 16px; color: var(--text-weak);`
**Divider:** `height: 1px; background: var(--stroke-weak); margin: var(--space-2xs) 0;`
**Item distruttivo:** `color: var(--error);`

### Empty State `.empty-state`

**Base:** `text-align: center; padding: var(--space-2xl) var(--space-lg);`
**Icona:** `width: 64px; height: 64px; color: var(--brand-muted); margin: 0 auto var(--space-sm);`
**Titolo:** `font-size: var(--text-lg); font-weight: 600; margin-bottom: var(--space-xs);`
**Testo:** `color: var(--text-weak); font-size: var(--text-sm); margin-bottom: var(--space-md);`
Struttura: icona + titolo + descrizione + CTA button.

---

## Iconografia

**Libreria:** Lucide Icons (lucide.dev) — MIT — fork attivo di Feather Icons.
**Integrazione:** CDN + attributo `data-lucide`.

### Stile

- Outline (mai filled per icone UI)
- Stroke-width: 1.5px per 24-32px, 2px per 16-20px
- Line cap: `round`
- Line join: `round`
- ViewBox: `0 0 24 24`
- Colore: `currentColor`
- Fill: `none`

### Dimensioni icone

| Nome | Classe | Pixel | Stroke |Utilizzo |
|---|---|---|---|---|
| sm | `.icon-16` | 16px | 2px | Inline con testo, badge, bottoni sm |
| md | `.icon-20` | 20px | 2px | Alert, toast, bottoni md |
| default | `.icon-24` | 24px | 1.5px | Navigazione, dropdown, standalone |
| lg | `.icon-32` | 32px | 1.5px | Card header, sezioni evidenziate |

### Colori icone per contesto

| Contesto | Token | Utilizzo |
|---|---|---|
| UI predefinito | `--text-weak` | Navigazione, menu, azioni secondarie |
| Interattivo | `--brand` | Bottoni primary, link attivi |
| Su sfondo scuro | `--dark-text-base` | Dark mode |
| Errore | `--error` | Alert errore, azione distruttiva |
| Successo | `--success` | Alert/toast successo |
| Avviso | `--warning` | Alert warning |
| Info | `--info` | Alert informativo |
| Disabilitato | `--text-disabled` | Stati disabled |

### Regole icone

- Gap icona-testo nei bottoni/badge: `6px`
- Posizione nei bottoni: sinistra del testo, centrata verticalmente
- Dimensione minima: 16px
- Area di tocco standalone: minimo 40px (padding incluso)
- Decorative: `aria-hidden="true"` — Significative: `aria-label` descrittivo
- Mai mischiare con altre librerie. Una sola fonte.
- Dark mode: stesso set, colore ereditato via `currentColor`

### Icone raccomandate per categoria

**Navigazione:** home, menu, chevron-left, chevron-right, chevron-down, arrow-left, arrow-right, external-link, log-out
**CRUD:** plus, pencil, trash-2, copy, save, download, upload, refresh-cw
**Feedback/Stati:** check-circle, alert-circle, alert-triangle, x-circle, info, loader
**Form:** search, eye, eye-off, calendar, clock, filter, sliders-horizontal
**Comunicazione:** bell, mail, message-square, send
**Utenti/Account:** user, users, settings, shield, key
**Dati/AI:** brain, activity, bar-chart-2, trending-up, cpu, database, network, zap, layers
**Stato vuoto:** inbox, folder-open, file-x, package

### Proporzioni immagini

| Rapporto | Utilizzo |
|---|---|
| 1:1 | Avatar, miniature, icone app |
| 16:9 | Hero, miniature video, screenshot |
| 4:3 | Immagini prodotto, illustrazioni funzionalità |
| 3:2 | Copertine blog, immagini card |

---

## Regole Globali

### Accessibilità

- Contrasto testo: minimo 4.5:1 (AA) per corpo, 3:1 per testo grande e non-testo
- Focus: `outline: 2px solid var(--brand); outline-offset: 2px;` su ogni elemento interattivo
- Area tocco: minimo 40px, 48px per azioni primarie
- Mai solo colore per trasmettere significato — abbinare icone, etichette o pattern
- Rispettare `prefers-reduced-motion` — disabilitare animazioni non essenziali
- Tutti gli input form: etichette visibili sopra il campo
- Tutte le immagini: testo alt descrittivo o `role="presentation"`

### Voce e Tono UI

| Contesto | Tono | Esempio |
|---|---|---|
| Errore | Calmo, orientato alla soluzione | "Impossibile salvare. Controlla la connessione e riprova." |
| Successo | Breve, confermativo | "Configurazione salvata." |
| Stato vuoto | Incoraggiante, orientato all'azione | "Nessun agente configurato. Inizia creando il primo." |
| Placeholder | Istruttivo, minuscolo | "nome@azienda.it" |
| Azione distruttiva | Diretto, conseguenze chiare | "Questa azione è irreversibile. Vuoi procedere?" |
| Caricamento | Breve o assente | "Caricamento..." oppure skeleton senza testo |

### Pattern di Caricamento

- **Spinner:** per azioni puntuali (salvataggio, submit)
- **Skeleton:** per contenuto in attesa (testo, liste, card) — shimmer con gradient
- **Bottone loading:** testo trasparente + spinner sovrapposto bianco

### Responsive

```css
@media (max-width: 768px) {
  /* Sidebar nascosta */
  /* Main: margin-left 0, padding var(--space-md) */
}
```

### Principi di Design

1. **Chiarezza Prima della Decorazione** — Ogni elemento deve meritare il suo posto. Nessun gradiente/ombra/animazione puramente estetico.
2. **Ritmo Coerente** — Griglia 8pt e scala tipografica con rigore.
3. **Accessibile per Default** — WCAG AA minimo. Mai solo colore. Focus su ogni interattivo.
4. **Precisione Organica** — Neutri con sfumatura teal, spazi generosi, curve morbide.
5. **Rivelazione Progressiva** — Solo ciò che serve a ogni passaggio. Gerarchia e spazi per rivelare complessità.

---

## Da Non Fare

- Mai usare amber/accent per elementi interattivi (conflitto con warning)
- Mai affidarsi solo al colore per trasmettere significato
- Mai animazioni puramente decorative
- Mai animazioni oltre 600ms
- Mai animazioni che bloccano l'interazione
- Mai animazioni rapide ripetute
- Mai movimento non disabilitabile (rispettare `prefers-reduced-motion`)
- Mai mischiare icone Lucide con altre librerie
- Mai icone sotto 16px
- Mai icone filled per UI (solo outline)
- Mai gradienti/ombre/animazioni usati puramente per estetica
- Mai mostrare tutto in una volta — rivelare progressivamente
