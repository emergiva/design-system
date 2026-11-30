# Design system Emergiva

Questo repository è l'unica sede del design system Emergiva v1.1: palette, token, tipografia, logo e regole d'uso. Gli altri repository lo installano e mappano i propri nomi sui token. Nessuno copia un valore.

## Installazione

```sh
npm install github:emergiva/design-system#v1.1.0
```

Nel `package.json` la dipendenza diventa:

```json
"@emergiva/design-system": "github:emergiva/design-system#v1.1.0"
```

Il repository è pubblico: non servono registry né token.

## Uso

Si importano i token nel CSS:

```css
@import "@emergiva/design-system/emergiva-tokens.css";
```

Il tema chiaro è su `:root`, il tema scuro su `[data-theme="dark"]`. Ogni progetto mappa i propri nomi sui token, per esempio le variabili di shadcn:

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
| `emergiva-tokens.css` | token CSS, tema chiaro e scuro |
| `logo/` | logo, simbolo, icone app, avatar e favicon in SVG e PNG |
| `docs/design-system.md` | palette, token, tipografia, spaziature, accessibilità |
| `docs/logo.md` | versioni del logo, regole d'uso, file |
| `docs/brand-identity.md` | nome, tagline, visione, missione, principi, metodo di lavoro |
| `docs/tone-of-voice.md` | voce, principi di scrittura, lessico, regole di forma |

Il pacchetto non contiene font, componenti né un preset Tailwind.

## Versioni

Ogni modifica è un nuovo tag, in semver (`vX.Y.Z`). Ogni repository passa al nuovo tag quando è pronto. I token si modificano solo qui.
