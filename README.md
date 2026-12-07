# Design system Emergiva

Questo repository è l'unica sede del design system Emergiva v1.2: palette, token, tipografia, logo e regole d'uso. Gli altri repository lo installano e mappano i propri nomi sui token. Nessuno copia un valore.

## Installazione

```sh
npm install github:emergiva/design-system#v1.2.0
```

Nel `package.json` la dipendenza diventa:

```json
"@emergiva/design-system": "github:emergiva/design-system#v1.2.0"
```

Il repository è pubblico: non servono registry né token.

## Uso

Si importano i token nel CSS:

```css
@import "@emergiva/design-system/emergiva-tokens.css";
```

Il file contiene i due temi. Se l'elemento `html` non ha `data-theme`, il tema segue il sistema operativo (`prefers-color-scheme`); `data-theme="light"` o `data-theme="dark"` sulla radice forza un tema, e `data-theme="dark"` vale anche su una sezione interna. Il pacchetto non contiene JavaScript: il selettore del tema e la memoria della scelta sono dell'app. Ogni progetto mappa i propri nomi sui token, per esempio le variabili di shadcn:

```css
:root {
  --background: var(--bg);
  --foreground: var(--text);
  --primary: var(--brand-fill);
  --primary-foreground: var(--text-on-brand-fill);
}
```

I file del logo si prendono dal pacchetto, per esempio `@emergiva/design-system/logo/emergiva-lockup-corrente.svg`.

I font (Inter, Montserrat, JetBrains Mono) non sono inclusi. Ogni progetto li carica a modo suo.

## Contenuto

| Percorso | Cosa contiene |
| --- | --- |
| `emergiva-tokens.css` | token CSS, tema chiaro e scuro (vedi sotto) |
| `logo/` | logo, simbolo, icone app, avatar e favicon in SVG e PNG |
| `docs/design-system.md` | palette, token, tipografia, spaziature, accessibilità |
| `docs/logo.md` | versioni del logo, regole d'uso, file |
| `docs/brand-identity.md` | nome, tagline, visione, missione, principi, metodo di lavoro |
| `docs/tone-of-voice.md` | voce, principi di scrittura, lessico, regole di forma |

I token coprono:

- colori di brand, accent, stati e AI;
- la scala dei neutri: `surface-sunken`, `surface-hover`, `surface-selected`, `text-subtle`, e `border` come filetto separato da `border-strong`, il contorno dei controlli;
- le tinte, un insieme chiuso solo per badge, callout e zona pericolosa: `success-surface` (uguale a `brand-surface-subtle`), `warning-surface`, `danger-surface`, `info-surface`, più `danger-fill` per l'azione distruttiva;
- la palette d'identità `identity-1` … `identity-8` per avatar e tessere, con il testo bianco sopra;
- lo `scrim` dietro dialoghi e sheet;
- tipografia, con il passo da 13 px `text-meta` tra `text-xs` e `text-sm`;
- spaziature e raggi, con `radius-xl` per i bottom sheet;
- ombre solo per le sovrapposizioni (menu, popover, dialoghi, sheet, notifiche): card, pulsanti e input sono piatti.

Nel tema scuro valgono gli stessi nomi. Senza `data-theme` decide il sistema operativo; `data-theme="light"` o `"dark"` sulla radice forza un tema. Non serve JavaScript.

Il pacchetto non contiene font (li nomina, ma ogni progetto li carica da sé), componenti né un preset Tailwind. Ruoli, rapporti di contrasto e costanti di layout sono in `docs/design-system.md`.

## Versioni

Ogni modifica è un nuovo tag, in semver (`vX.Y.Z`). Ogni repository passa al nuovo tag quando è pronto. I token si modificano solo qui.
