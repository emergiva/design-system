# Logo

Cinque petali attorno a un nucleo esagonale. Il nucleo è l'ontologia, il modello di come lavora l'azienda; attorno crescono gli strumenti costruiti su misura. I petali sono diversi tra loro perché ogni azienda è diversa, e insieme formano una figura che nessun petalo ha da solo.

Il colore del logo è il petrolio. Nella versione principale, «Corrente», il simbolo ha un gradiente dal basso a sinistra verso l'alto a destra, dal petrolio scuro al più chiaro, mentre la scritta è a tinta unita in grafite. Nel logo l'oro non compare.

Logo con scritta:

<img src="../logo/emergiva-lockup-corrente.svg" alt="Logo Emergiva con scritta, versione Corrente" width="480">

Simbolo:

<img src="../logo/emergiva-mark-corrente.svg" alt="Simbolo Emergiva, versione Corrente" width="120">

## Versioni

| Versione | Quando si usa |
| --- | --- |
| Corrente | da 32 px in su: sito, documenti, slide, copertine, formati grandi. Su fondo scuro c'è la variante Corrente scura, con la scritta avorio |
| Icona app | simbolo bianco su un quadrato con il gradiente Corrente; la variante scura ha il simbolo Corrente scuro su fondo nero |
| Pieno | tutto in petrolio pieno: favicon e tutto quello che sta sotto i 32 px, stampa a un colore, ricamo, timbri |
| Avatar social | simbolo bianco su fondo Corrente, alto il 62% del quadrato come nell'icona app; la variante chiara ha il simbolo Corrente su carta. Il simbolo con fondo trasparente non si usa come avatar |
| Bianco | sul petrolio pieno, sul gradiente dei fondi e su foto scure |
| Nero | fotocopie e timbri a un colore su fondo chiaro |

Tutta la scritta ha lo stesso colore, compresa la «E» iniziale. Valori e gradienti sono nel [design system](design-system.md#gradiente-del-logo).

## Regole d'uso

**Area di rispetto.** L'unità è l'altezza delle maiuscole della scritta, la «E» (x). Attorno al logo con scritta resta libero 1 x su ogni lato; attorno al simbolo da solo, un quarto della sua larghezza.

**Dimensioni minime.**

| Versione | Digitale | Stampa |
| --- | --- | --- |
| Logo con scritta | 120 px di larghezza | 30 mm |
| Simbolo Corrente | 32 px | 10 mm |
| Simbolo pieno | 16 px | 6 mm |

**Composizioni.** Si usano il logo orizzontale (simbolo e scritta) e il simbolo da solo. La scritta da sola non si usa come logo: serve solo a comporre il logo orizzontale. Una versione verticale non c'è e si aggiunge solo quando nasce un uso concreto.

**Usi vietati.**

- Deformare, ruotare o inclinare il logo, o cambiare le proporzioni tra simbolo e scritta.
- Ricolorarlo fuori dalle cinque versioni: niente oro, niente gradiente sulla scritta, niente «E» di un altro colore.
- Aggiungere ombre, contorni, bagliori o effetti 3D.
- Usare Corrente sul petrolio pieno, sul gradiente o su una foto: lì va il bianco.
- Usare Corrente sotto i 32 px: lì va il pieno.
- Chiudere il logo dentro una forma o un riquadro, a parte l'icona app.
- Colorare i singoli petali in modo diverso.

## File

Logo e simbolo in SVG:

- Corrente: [logo](../logo/emergiva-lockup-corrente.svg), [simbolo](../logo/emergiva-mark-corrente.svg)
- Corrente scura: [logo](../logo/emergiva-lockup-corrente-dark.svg), [simbolo](../logo/emergiva-mark-corrente-dark.svg)
- Pieno: [logo](../logo/emergiva-lockup-pieno.svg), [simbolo](../logo/emergiva-mark-pieno.svg)
- Bianco: [logo](../logo/emergiva-lockup-bianco.svg), [simbolo](../logo/emergiva-mark-bianco.svg)
- Nero: [logo](../logo/emergiva-lockup-nero.svg), [simbolo](../logo/emergiva-mark-nero.svg)

Logo in PNG largo 1200 px, con fondo trasparente, per Office, email e firme: [Corrente](../logo/emergiva-lockup-corrente-1200.png), [Corrente scura](../logo/emergiva-lockup-corrente-dark-1200.png), [bianco](../logo/emergiva-lockup-bianco-1200.png).

Icona app: [SVG](../logo/emergiva-app-icon.svg) e PNG a [1024](../logo/emergiva-app-icon-1024.png), [512](../logo/emergiva-app-icon-512.png), [192](../logo/emergiva-app-icon-192.png) e [180](../logo/emergiva-app-icon-180.png) px. Variante scura: [SVG](../logo/emergiva-app-icon-dark.svg) e [PNG a 1024 px](../logo/emergiva-app-icon-dark-1024.png). Il quadrato non ha angoli arrotondati, perché la maschera la applica il sistema operativo.

Avatar per LinkedIn, Instagram, X, Facebook e YouTube: [SVG](../logo/emergiva-social-avatar.svg) e [PNG a 1080 px](../logo/emergiva-social-avatar-1080.png); variante chiara [SVG](../logo/emergiva-social-avatar-light.svg) e [PNG a 1080 px](../logo/emergiva-social-avatar-light-1080.png). Un solo file a 1080 px copre tutte le piattaforme.

Simbolo Corrente in PNG alto 1024 px con fondo trasparente, per slide, documenti e strumenti di terzi: [PNG](../logo/emergiva-mark-corrente-1024.png).

Favicon: [SVG](../logo/emergiva-favicon.svg) e PNG a [32](../logo/emergiva-favicon-32.png) e [16](../logo/emergiva-favicon-16.png) px.

Gli spigoli sporgenti di petali e nucleo sono arrotondati con raggio 8, misurato sul simbolo alto 613 unità; quelli rientranti restano come nel disegno originale. Ogni nuova versione si genera dai sorgenti, senza ridisegnare la geometria.

Sorgenti monocromatici, che prendono il colore del testo (`currentColor`) e da cui sono generate tutte le versioni: [logo](../logo/emergiva-lockup-mono.svg), [simbolo](../logo/emergiva-mark-mono.svg), [scritta](../logo/emergiva-wordmark.svg).

I repository prendono i file del logo da questo pacchetto, installato per tag, e non li copiano.
