# Design system Emergiva

Versione 1.2.

> **Provenienza**
>
> Definito il 27 settembre 2026 a partire dalla palette e dal [logo](logo.md) approvati in brand identity, e sostituisce il documento precedente (teal e ambra), che è stato eliminato. I componenti AI sono stati aggiunti il 28 settembre 2026. I repository (slidekit, sito) e il tooling del vault si allineano a questo record. Il record viene dal vault documentazione-interna, e questo repository ne è ora l'unica sede. La versione 1.2, del 7 dicembre 2026, aggiunge quello che serviva al redesign di Lighthouse: la scala dei neutri, le tinte, la palette d'identità, il passo da 13 px, lo scrim e la dark mode che segue il sistema operativo ([issue #8](https://github.com/emergiva/design-system/issues/8)).

## Indice

- [Come si usa](#come-si-usa)
- [Palette](#palette)
- [Token di colore](#token-di-colore)
- [Stati](#stati-1)
- [Tinte](#tinte)
- [Identità](#identità)
- [Accent](#accent)
- [Componenti AI](#componenti-ai)
- [Fondi pieni e gradiente](#fondi-pieni-e-gradiente)
- [Dark mode](#dark-mode)
- [Tipografia](#tipografia)
- [Spaziature, raggi e ombre](#spaziature-raggi-e-ombre)
- [Layout](#layout)
- [Accessibilità](#accessibilità)

---

## Come si usa

Il sistema ha due livelli. I **primitivi** sono i valori grezzi della palette e nel codice non si usano mai direttamente. I **token semantici** dicono a cosa serve un colore (`text-muted`, `status-error`) e puntano a un primitivo, con un valore per il tema chiaro e uno per lo scuro. Quando un valore cambia, si cambia il primitivo e i componenti restano come sono.

I nomi dei token sono in inglese, in kebab-case, e diventano variabili CSS con lo stesso nome (`--text-muted`). Il file è [emergiva-tokens.css](../emergiva-tokens.css), alla radice del pacchetto, e contiene i due temi (vedi [Dark mode](#dark-mode)). Si installa come dipendenza git fissata a un tag (`github:emergiva/design-system#v1.2.0`) e si importa, senza copiarlo; ogni repository mappa i propri nomi sui token.

Il sistema copre colori, tipografia, spaziature, raggi e ombre, più qualche costante di layout che resta documentazione e non diventa token (vedi [Layout](#layout)). Non contiene componenti: animazioni, livelli di sovrapposizione e specifiche dei componenti restano decisioni di ciascun repository. Slide e documenti `.docx` riprendono colori, famiglie e gerarchia tipografica, ma fissano da sé le dimensioni, perché hanno formati propri.

## Palette

### Petrolio

Il colore del brand. La scala serve al gradiente del logo e ai fondi pieni. Su fondo scuro tutta la scala sale di un gradino.

| Gradino | Su chiaro | Su scuro |
| --- | --- | --- |
| deep | `#04382F` | `#07614F` |
| low | `#05564A` | `#087E68` |
| base | `#087E68` | `#0AA589` |
| high | `#0E9A7E` | `#2DBE98` |
| top | `#2DB592` | `#63D6B4` |

### Oro

| Primitivo | Valore | Uso |
| --- | --- | --- |
| oro | `#EABC53` | accent su chiaro, solo grafica e dati |
| oro scuro | `#866518` | accent usato come testo su chiaro |
| oro su scuro | `#EABD55` | accent su scuro, regge anche il testo |

### Neutri

| Primitivo | Valore | Uso |
| --- | --- | --- |
| bianco | `#FFFFFF` | superfici chiare, testo sul petrolio |
| carta | `#F7F7F4` | fondo chiaro |
| carta chiara | `#FAFAF8` | superfici incassate su chiaro |
| carta hover | `#F0F0EB` | righe e voci in hover su chiaro |
| carta selezione | `#E9EAE4` | righe e voci selezionate su chiaro |
| bordo | `#E4E4DE` | divisori su chiaro (fino alla 1.1 era `#DCDCD6`) |
| bordo forte | `#8A8A84` | contorni di input e controlli su chiaro |
| grigio | `#62616B` | testo secondario su chiaro |
| grigio tenue | `#8D8C95` | testo accessorio su chiaro |
| grafite | `#222826` | testo forte e scritta del logo su chiaro |
| nero | `#111114` | fondo scuro |
| superficie scura | `#1B1B1F` | card e pannelli su scuro |
| nero incassato | `#161619` | superfici incassate su scuro |
| nero hover | `#24242A` | righe e voci in hover su scuro |
| nero selezione | `#2A2A31` | righe e voci selezionate su scuro |
| bordo scuro | `#2E2E34` | divisori su scuro |
| bordo forte scuro | `#6A6A72` | contorni di input e controlli su scuro |
| grigio chiaro | `#ADADB7` | testo secondario su scuro |
| grigio tenue scuro | `#7C7C86` | testo accessorio su scuro |
| avorio | `#EDEEEA` | scritta del logo su scuro |
| avorio testo | `#F5F5F2` | testo su scuro |

La grafite `#222826` è l'unico scuro del sistema su chiaro: testo, titoli e scritta del logo usano lo stesso colore.

### Stati

| Primitivo | Su chiaro | Testo su chiaro | Su scuro |
| --- | --- | --- | --- |
| rosso (errore) | `#C8363E` | `#C8363E` | `#F0707A` |
| ambra (avviso) | `#D38517` | `#8A5A0E` | `#E9A23B` |

Il rosso ha due gradini in più per il pulsante distruttivo in hover: `#A82C33` su chiaro, `#F48A92` su scuro.

### Tinte

| Primitivo | Su chiaro | Su scuro |
| --- | --- | --- |
| tinta petrolio | `#EEF6F4` | `#1A2627` |
| tinta ambra | `#FBF5EC` | `#2B2621` |
| tinta rosso | `#FBF1F1` | `#2C2226` |
| tinta grigio | `#F4F4F5` | `#27272B` |

Sono il colore dello stato mescolato a `surface`: al 7% su chiaro (all'8% l'ambra) e all'8% su scuro. Dove si usano lo dice [Tinte](#tinte).

La conferma non ha un primitivo proprio: usa il petrolio. Nemmeno l'info: usa i grigi del testo secondario (vedi [Stati](#stati-1)).

### Viola

| Primitivo | Su chiaro | Su scuro | Uso |
| --- | --- | --- | --- |
| viola | `#6E4BD8` | `#A58BFA` | solo componenti AI (vedi [Componenti AI](#componenti-ai)) |

## Token di colore

I numeri tra parentesi sono i rapporti di contrasto WCAG sul fondo del tema, o sul riempimento per i colori che ci stanno sopra.

| Token | Chiaro | Scuro | Uso |
| --- | --- | --- | --- |
| `bg` | `#F7F7F4` | `#111114` | fondo della pagina |
| `surface` | `#FFFFFF` | `#1B1B1F` | card, pannelli, callout |
| `surface-sunken` | `#FAFAF8` | `#161619` | intestazioni di tabella, piedi di card, zone incassate |
| `surface-hover` | `#F0F0EB` | `#24242A` | righe, voci di menu e pulsanti leggeri in hover |
| `surface-selected` | `#E9EAE4` | `#2A2A31` | riga o voce selezionata, voce attiva della sidebar |
| `border` | `#E4E4DE` (1,3) | `#2E2E34` (1,3) | filetto: divisori e bordi di card e tabelle |
| `border-strong` | `#8A8A84` (3,5 / 3,3 / 3,2) | `#6A6A72` (3,2 / 3,4 / 3,5) | contorni di input, checkbox, controlli |
| `text` | `#222826` (14,0) | `#F5F5F2` (17,3) | testo principale |
| `text-muted` | `#62616B` (5,7) | `#ADADB7` (8,5) | testo secondario, metadati |
| `text-subtle` | `#8D8C95` (3,1 / 3,3) | `#7C7C86` (4,6 / 4,2) | icone accessorie, chevron, voci disattivate: mai testo essenziale |
| `scrim` | `rgb(17 17 20 / 32%)` | `rgb(0 0 0 / 60%)` | velo dietro dialoghi, sheet e ⌘K |
| `logo-wordmark` | `#222826` | `#EDEEEA` | scritta del logo |
| `brand` | `#087E68` (4,7) | `#0AA589` (6,1) | link, icone, focus |
| `brand-hover` | `#05564A` | `#2DBE98` | link in hover |
| `brand-fill` | `#087E68` | `#0AA589` | pulsanti primari, checkbox e toggle attivi |
| `brand-fill-hover` | `#05564A` | `#2DBE98` | pulsanti primari in hover |
| `text-on-brand-fill` | `#FFFFFF` (5,0) | `#111114` (6,1) | testo e icone sui pulsanti primari |
| `brand-surface` | `#087E68` | `#087E68` | fondi pieni: slide, banner, copertine |
| `brand-surface-subtle` | `#EEF6F4` | `#1A2627` | tinta del brand, uguale a `success-surface` (vedi [Tinte](#tinte)) |
| `text-on-brand-surface` | `#FFFFFF` (5,0) | `#FFFFFF` (5,0) | testo e logo sui fondi pieni |
| `focus-ring` | `brand` al 30% | `brand` al 30% | anello di focus |
| `accent` | `#EABC53` | `#EABD55` | grafica, dati, evidenziazioni |
| `accent-text` | `#866518` (5,0) | `#EABD55` (10,7) | accent usato come testo |
| `text-on-accent` | `#222826` (8,4) | `#111114` | testo su un'etichetta oro |
| `status-success` | `#087E68` | `#0AA589` | icona di conferma |
| `status-error` / `-text` | `#C8363E` (4,8) | `#F0707A` (6,6) | icona e testo di errore |
| `status-warning` | `#D38517` | `#E9A23B` (8,7) | icona di avviso |
| `status-warning-text` | `#8A5A0E` (5,5) | `#E9A23B` (8,7) | testo di avviso |
| `status-info` / `-text` | `#62616B` (5,7) | `#ADADB7` (8,5) | icona e testo informativi |
| `success-surface` | `#EEF6F4` | `#1A2627` | badge e callout di conferma |
| `warning-surface` | `#FBF5EC` | `#2B2621` | badge e callout di avviso |
| `danger-surface` | `#FBF1F1` | `#2C2226` | badge e callout di errore, zona pericolosa |
| `info-surface` | `#F4F4F5` | `#27272B` | badge e callout informativi |
| `danger-fill` | `#C8363E` | `#F0707A` | pulsante dell'azione distruttiva |
| `danger-fill-hover` | `#A82C33` | `#F48A92` | pulsante distruttivo in hover |
| `text-on-danger-fill` | `#FFFFFF` (5,2; 6,8 in hover) | `#111114` (6,6; 8,0 in hover) | testo e icone sul pulsante distruttivo |
| `identity-1` … `identity-8` | vedi [Identità](#identità) | uguali | avatar, tessere con le iniziali, tessere dei Tool |
| `text-on-identity` | `#FFFFFF` (da 5,0 a 7,7) | `#FFFFFF` (da 5,0 a 7,7) | iniziali e icone sui colori d'identità |
| `ai` / `ai-text` | `#6E4BD8` (5,3) | `#A58BFA` (6,9) | icone, etichette e testo AI |
| `ai-fill` | `#6E4BD8` | `#A58BFA` | pulsanti delle azioni AI |
| `text-on-ai-fill` | `#FFFFFF` (5,7) | `#111114` (6,9) | testo e icone sui pulsanti AI |
| `ai-gradient` | Aurora chiara | Aurora scura | orb, bordi dei contenuti generati, caricamenti |

Dove ci sono più numeri, il fondo cambia. Per `border-strong` sono, nell'ordine, `surface`, `surface-sunken` e `bg`; per `text-subtle` sono `bg` e `surface`. I rapporti sulle tinte sono in [Tinte](#tinte).

Sul petrolio pieno il testo è sempre `#FFFFFF`. Con l'avorio `#F5F5F2` il contrasto scende a 4,6, con `#EDEEEA` a 4,3: sotto la soglia AA.

## Stati

Lo stato non si comunica mai con il solo colore. Ogni messaggio ha la sua icona e un testo che dice cosa è successo.

| Stato | Colore | Icona |
| --- | --- | --- |
| Conferma | petrolio (`status-success`) | spunta nel cerchio |
| Errore | rosso | × nel cerchio |
| Avviso | ambra | triangolo con punto esclamativo |
| Info | grafite neutro (`text-muted`) | «i» nel cerchio |

La conferma usa il verde del brand, come fa Spotify, e compare solo come icona o testo breve: mai come fondo pieno di un messaggio, così un avviso di successo non si confonde con un pulsante. Il messaggio di stato sta su `surface` con l'icona colorata, oppure su una delle tinte (vedi [Tinte](#tinte)) quando è un badge o un callout. L'info è neutra perché il blu, per chi ha la deuteranopia, coincide con il viola dei componenti AI.

Due vicinanze restano per chi ha una forma di daltonismo, e le regge l'icona. Il rosso resta vicino al petrolio (qualsiasi rosso lo è), e l'ambra resta vicina all'oro, su scuro quasi uguale. Per questo petrolio e oro non si usano mai come colori di stato diversi dalla conferma, e l'oro non compare accanto a un avviso.

## Tinte

Le tinte sono un insieme chiuso: una per stato più una del brand, e non se ne aggiungono altre. Si usano **solo** per tre cose:

- i badge (per esempio «Attivo», «In scadenza», «Sospeso»);
- i callout, cioè i riquadri di messaggio dentro la pagina;
- la zona pericolosa delle impostazioni, dove stanno le azioni che non si possono annullare, con `danger-surface` e il pulsante `danger-fill`.

Card, sezioni, righe di tabella e fondi di pagina non si tingono.

| Tinta | Chiaro | Scuro | Testo sopra (chiaro / scuro) |
| --- | --- | --- | --- |
| `success-surface` = `brand-surface-subtle` | `#EEF6F4` | `#1A2627` | `status-success-text` 4,6 / 5,0 · `text` 13,7 / 14,2 · `text-muted` 5,6 / 7,0 |
| `warning-surface` | `#FBF5EC` | `#2B2621` | `status-warning-text` 5,5 / 6,9 · `text` 13,8 / 13,7 · `text-muted` 5,6 / 6,7 |
| `danger-surface` | `#FBF1F1` | `#2C2226` | `status-error-text` 4,7 / 5,4 · `text` 13,5 / 14,1 · `text-muted` 5,5 / 6,9 |
| `info-surface` | `#F4F4F5` | `#27272B` | `status-info-text` 5,5 / 6,7 · `text` 13,6 / 13,6 |

Su ogni tinta il testo dello stato, `text` e `text-muted` restano sopra 4,5. `text-subtle` sulle tinte non si usa.

- **Conferma e brand hanno la stessa tinta**, perché `status-success` è il petrolio del brand: `success-surface` e `brand-surface-subtle` hanno un valore solo. La tinta è leggera apposta: già al 10% il petrolio come testo sopra scende sotto 4,5.
- **L'info è grigia**, come `status-info`: niente blu, che coinciderebbe con il viola dell'AI e per chi ha la deuteranopia non si distingue.
- **Mai il solo colore.** Un badge tinto ha sempre la parola, e un callout ha l'icona e il testo, come ogni stato.

Il pulsante distruttivo segue la regola dei pulsanti di brand: su chiaro rosso pieno con testo bianco, su scuro rosso chiaro con testo `#111114`.

## Identità

Otto colori per distinguere a colpo d'occhio persone, clienti e Tool: avatar, tessere con le iniziali quando manca il logo, tessere dei Tool nella sidebar. Non sono colori di stato né di brand, e non si usano per altro.

| Token | Valore | Bianco sopra |
| --- | --- | --- |
| `identity-1` | `#087E68` | 5,0 |
| `identity-2` | `#5B6B8C` | 5,4 |
| `identity-3` | `#8A5A0E` | 5,9 |
| `identity-4` | `#7A3E6B` | 7,7 |
| `identity-5` | `#2F6F8F` | 5,5 |
| `identity-6` | `#6B5B3E` | 6,6 |
| `identity-7` | `#4E7A3A` | 5,0 |
| `identity-8` | `#A0453A` | 6,2 |

I valori sono gli stessi nei due temi, e il testo sopra è sempre `text-on-identity` (bianco). Il colore si assegna in modo stabile, per esempio da un hash del nome, così la stessa persona ha sempre lo stesso colore. Il colore accompagna il nome o le iniziali e non li sostituisce.

## Accent

L'oro serve ad attirare l'occhio su una cosa sola. Si usa per:

- il dato da guardare in un grafico (il picco, la serie di riferimento), con il resto in petrolio o nei neutri;
- una parola chiave di un titolo sottolineata o evidenziata;
- numeri chiave su fondo scuro;
- filetti, punti decorativi e forme grandi sulle slide a fondo pieno;
- l'etichetta «nuovo» o «in evidenza», con il testo `text-on-accent`.

Si usa **un solo punto d'oro per vista** (una slide, una schermata, una pagina) e comunque meno del 10% della superficie. Due elementi in oro si annullano a vicenda.

L'oro non si usa per pulsanti, link o azioni (l'azione è sempre petrolio), né per fondi di sezione o card intere, né nel logo. Su chiaro non fa mai da testo (1,7 sulla carta): al suo posto c'è `accent-text`. Sul petrolio pieno fa 2,8, quindi solo forme grandi, niente testo o icone piccole.

### Grafici

La serie principale è in petrolio, il dato in evidenza in oro, le altre serie nei gradini del petrolio (low, high, top) e poi nei neutri. Niente palette ad arcobaleno. Un grafico con più di cinque serie va ripensato, e non gli si aggiungono colori.

## Componenti AI

Le applicazioni di Emergiva hanno molte parti in cui lavora l'AI: bozze generate, riassunti, suggerimenti, assistenti. Queste parti hanno un colore proprio, il viola, e un gradiente, l'Aurora, che parte dal petrolio e arriva al viola passando per il blu. Il viola dice «qui propone l'AI», il petrolio «qui decide una persona»: è il principio «l'AI propone, le persone decidono» della brand identity, tradotto in colore.

### Regole

1. **Il viola si usa solo per l'AI.** Mai come decorazione, nel marketing, nell'hero del sito, nelle slide o nel logo. Il brand resta petrolio.
2. **Sempre con l'icona della scintilla.** Il colore da solo non basta a dire che una cosa viene dall'AI.
3. **L'AI propone in viola, la persona decide in petrolio.** «Genera bozza» e «Riassumi» sono pulsanti viola; «Accetta», «Salva» e «Invia» restano pulsanti di brand, anche dentro un pannello AI.
4. **I contenuti generati si riconoscono** finché qualcuno non li accetta: bordo Aurora ed etichetta «Generato dall'AI · da verificare». Dopo l'accettazione diventano contenuto normale.
5. **L'orb compare solo mentre l'AI lavora** (legge, ascolta, scrive). A riposo l'AI si segnala con la scintilla ferma.

### Aurora

Il gradiente lineare, per bordi e barre di caricamento, dà al petrolio circa un terzo della lunghezza:

```css
/* chiaro */
--ai-gradient: linear-gradient(90deg in oklch, #087E68 0%, #2DB592 33%, #3F86E0 55%, #6E4BD8 100%);
/* scuro */
--ai-gradient: linear-gradient(90deg in oklch, #0AA589 0%, #63D6B4 33%, #5B9BF0 55%, #A58BFA 100%);
```

L'orb usa la stessa proporzione su un gradiente conico che ruota, con il riflesso e il bagliore nel verde chiaro:

```css
/* chiaro */
--ai-orb: conic-gradient(from 200deg in oklch, #087E68 0%, #0E9A7E 22%, #2DB592 33%, #3F86E0 50%, #6E4BD8 68%, #7B5CF0 80%, #087E68 100%);
/* scuro */
--ai-orb: conic-gradient(from 200deg in oklch, #0AA589 0%, #2DBE98 22%, #63D6B4 33%, #5B9BF0 50%, #8F74F7 68%, #A58BFA 80%, #0AA589 100%);
```

Il blu e il secondo viola compaiono solo dentro i gradienti e non sono token. L'Aurora non regge testo sopra: etichette e pulsanti usano il viola pieno.

### Orb

Tre dimensioni: 64 px per l'avatar dell'assistente in chat, 40 px nelle card, 20 px accanto al testo («L'assistente sta scrivendo…»). Un solo orb per vista. Se l'utente ha chiesto di ridurre le animazioni, l'orb resta fermo.

## Fondi pieni e gradiente

Slide, banner e copertine a colore pieno usano il gradiente Corrente dei fondi:

```css
background: linear-gradient(in oklch 60deg, #05564A 0%, #087E68 55%, #0E9A7E 100%);
```

Il salto di tono è più corto di quello del logo, perché sopra ci va il testo bianco. Regole:

- il testo sta nella metà sinistra o in basso a sinistra, dove il bianco fa tra 8,6 e 5,0; nell'angolo in alto a destra (`#0E9A7E`) scende a 3,5, e lì vanno solo grafica o il logo grande;
- per molto testo, o testo a destra, si usa il petrolio pieno `#087E68` (5,0 ovunque);
- `#2DB592` non fa mai da fondo sotto il testo bianco (2,6);
- sulle superfici grandi (slide a schermo intero, copertine stampate) si aggiunge una grana leggera, al 2-3%, contro il banding;
- sopra il gradiente il logo è sempre bianco.

### Gradiente del logo

Il simbolo del logo ha un gradiente suo, più ampio, calcolato nello spazio del simbolo (viewBox `0 0 531.298 612.821`): lineare da `(130, 613)` a `(400, 0)`, circa 30°, con stop interpolati in OKLCH.

| Stop | Su chiaro | Su scuro |
| --- | --- | --- |
| 0% | `#05564A` | `#087E68` |
| 8,3% | `#055C4F` | `#08846D` |
| 16,7% | `#056354` | `#098B73` |
| 25% | `#056A59` | `#099178` |
| 33,3% | `#06705E` | `#09987E` |
| 41,7% | `#077763` | `#0A9E83` |
| 50% | `#087E68` | `#0AA589` |
| 58,3% | `#0F876F` | `#23AD90` |
| 66,7% | `#159076` | `#33B597` |
| 75% | `#1B997D` | `#41BD9E` |
| 83,3% | `#21A284` | `#4DC5A6` |
| 91,7% | `#27AC8B` | `#58CEAD` |
| 100% | `#2DB592` | `#63D6B4` |

L'icona app usa gli stop su chiaro sul quadrato intero, da `(0,3 w, h)` a `(0,7 w, 0)`. Le versioni del logo e le regole d'uso sono in [logo.md](logo.md).

## Dark mode

La dark mode vale per le interfacce (app, sito, tema Obsidian) e per le slide scure. I `.docx` e la stampa restano solo chiari.

Il file dei token contiene entrambe le palette, e il tema si sceglie così:

- **Di default segue il sistema operativo.** Se la radice non ha `data-theme`, con il sistema in scuro si applica la palette scura tramite `prefers-color-scheme`. Non serve JavaScript.
- **`data-theme="light"` o `data-theme="dark"` sulla radice forza un tema**, qualunque sia quello del sistema. Chi deve restare chiaro sempre mette `data-theme="light"`.
- **`data-theme="dark"` vale anche su un elemento interno**, per una sezione o un riquadro scuro dentro una pagina chiara.
- **`color-scheme`** è impostato su ogni tema, così barre di scorrimento e controlli nativi seguono la palette.

Il pacchetto non contiene JavaScript: il selettore Chiaro/Scuro/Sistema e la memoria della scelta sono dell'app, che mette o toglie `data-theme` sulla radice.

- **Componenti**: su scuro i pulsanti primari e i controlli attivi usano il petrolio chiaro `#0AA589`, con testo e icone in `#111114` sopra.
- **Fondi pieni**: slide, banner, copertine e icona app restano uguali al tema chiaro, gradiente Corrente o `#087E68` con testo e logo bianchi. I token `brand-surface` non cambiano tra i temi.
- **Profondità**: le ombre su scuro si vedono poco. Card e pannelli si staccano con `surface` più chiaro del fondo e con `border`; `shadow-lg` resta per le sovrapposizioni, più scura che su chiaro (`0 8px 28px rgb(0 0 0 / 50%)`), e lo `scrim` sale al 60%.
- **Azione distruttiva**: come per i componenti di brand, `danger-fill` diventa il rosso chiaro `#F0707A` con testo `#111114`.
- **Logo**: su scuro si usa sempre la variante Corrente scura, con la scritta `#EDEEEA`.
- **Accent**: l'oro `#EABD55` regge anche il testo (10,7). La regola del punto d'oro unico non cambia.
- **Componenti AI**: su scuro il viola sale a `#A58BFA`, con testo e icone in `#111114` sui pulsanti, come i componenti di brand. L'Aurora usa la sua variante scura.

## Tipografia

| Token | Carattere | Uso |
| --- | --- | --- |
| `font-display` | Montserrat | titoli, scritta del logo |
| `font-body` | Inter | testo e interfaccia |
| `font-mono` | JetBrains Mono | codice, comandi, valori tecnici (hex, ID, percorsi, frontmatter) |

### Scala per web e app

| Token | px | Carattere | Uso |
| --- | --- | --- | --- |
| `text-xs` | 12 | Inter 500 | conteggi e badge, con le cifre tabellari |
| `text-meta` | 13 | Inter 400 | celle di tabella, metadati, etichette secondarie |
| `text-sm` | 14 | Inter 400 | testo delle interfacce dense, didascalie, blocchi di codice |
| `text-base` | 16 | Inter 400 | testo corrente |
| `text-lg` | 20 | Montserrat 600 | titoli di card, h4 |
| `text-xl` | 24 | Montserrat 600 | h3 |
| `text-2xl` | 32 | Montserrat 700 | h2 |
| `text-3xl` | 40 | Montserrat 700 | h1, titoli di pagina |

`text-meta` è l'unico passo fuori dalla serie 12-14-16: le interfacce dense lo chiedevano, e arrotondarlo a 12 o a 14 cambiava troppo la densità. Altri passi intermedi non si aggiungono.

Nelle app i ruoli sono questi:

- 13 px (`text-meta`): celle di tabella, testo di contorno, etichette secondarie;
- 14 px (`text-sm`): il testo dell'interfaccia densa su desktop;
- 12 px (`text-xs`): conteggi e badge, sempre con `tabular-nums`;
- titolo di pagina su desktop: `text-xl`, 24 px;
- titolo grande su telefono: `text-2xl`, 32 px;
- testo su telefono: mai sotto 16 px (`text-base`).

Interlinea 1,5 per il testo e 1,2 per i titoli; i titoli in Montserrat hanno una spaziatura di −0,01 em. L'enfasi nel testo si fa con Inter 600, senza corsivo, che Inter rende male a piccole dimensioni.

Il mono dentro il testo va a 0,9 em, perché a parità di corpo appare più grande di Inter, su fondo `surface` con `radius-sm`. I blocchi di codice sono a 14 px con interlinea 1,5. Numeri in tabella e nei cruscotti restano in Inter con le cifre tabellari (`font-variant-numeric: tabular-nums`). Nei grafici e nelle slide il mono compare solo quando si mostra del codice.

Slide e `.docx` riprendono la gerarchia (titolo Montserrat 700, sottotitolo Montserrat 600, testo Inter 400) con dimensioni proprie.

## Spaziature, raggi e ombre

**Spaziature** su base 4 px: `space-1` 4, `space-2` 8, `space-3` 12, `space-4` 16, `space-6` 24, `space-8` 32, `space-12` 48, `space-16` 64. Il numero del token per 4 dà i pixel.

**Raggi**:

| Token | px | Uso |
| --- | --- | --- |
| `radius-sm` | 4 | checkbox, etichette piccole, codice in linea |
| `radius-md` | 8 | pulsanti, input, notifiche |
| `radius-lg` | 12 | card, pannelli, slide |
| `radius-xl` | 20 | angoli alti dei bottom sheet |
| `radius-full` | 9999 | pillole, avatar, toggle |

Valori intermedi non servono: 6 px diventa `radius-md`, 10 e 14 px diventano `radius-lg`.

**Ombre**, due livelli al massimo, perché il brand è piatto. L'ombra va **solo su quello che sta sopra la pagina**: menu, popover, dialoghi, sheet e notifiche. Card, pulsanti e input sono piatti e si staccano con il bordo.

| Token | Chiaro | Scuro | Uso |
| --- | --- | --- | --- |
| `shadow-sm` | `0 1px 2px rgb(17 17 20 / 6%)` | nessuna | tooltip e piccoli elementi sollevati |
| `shadow-lg` | `0 8px 24px rgb(17 17 20 / 14%)` | `0 8px 28px rgb(0 0 0 / 50%)` | menu, popover, dialoghi, sheet, notifiche |

Dietro dialoghi, sheet e ⌘K la pagina si copre con `scrim`.

## Layout

Sono costanti d'uso, non token: il pacchetto non le esporta e ogni app le scrive nel proprio codice. Servono a far somigliare le app tra loro, non definiscono componenti.

| Costante | Valore |
| --- | --- |
| passaggio da telefono a desktop | 768 px (`md`) |
| area di tocco minima | 44 × 44 px |
| larghezza della sidebar | 248 px |
| larghezza massima della colonna delle impostazioni | circa 720 px |

## Accessibilità

- Testo: contrasto minimo 4,5 (AA). Contorni e parti di componenti interattivi: minimo 3 sul fondo. Tutti i token della tabella li rispettano nel ruolo indicato, tranne `text-subtle`, che per questo non porta mai testo essenziale.
- Il contorno dei controlli, `border-strong`, è il neutro più chiaro che regge 3 ovunque stia un campo: su chiaro 3,5 su `surface`, 3,3 su `surface-sunken` e 3,2 su `bg`; su scuro 3,2, 3,4 e 3,5. Su `surface-hover` e `surface-selected` arriva al limite o scende sotto (su chiaro 3,0 e 2,9, su scuro 2,9 e 2,7): per questo un campo ha sempre il proprio fondo `surface`, anche dentro una riga in hover o selezionata.
- Il colore non è mai l'unico segnale: stati con icona e testo, link sottolineati, campi in errore con messaggio.
- Le coppie di colori sono state verificate con la simulazione del daltonismo di Machado (2009), in OKLab (ΔE×100, sopra 20 ben distinguibili). Petrolio e oro fanno 33 in visione normale, 33 in deuteranopia, 25 in protanopia e 34 in tritanopia. Conferma ed errore sono la coppia più debole in deuteranopia e protanopia, e per questo l'icona è obbligatoria. Il viola dell'AI dista dal petrolio 26 in visione normale, 20 in deuteranopia e 22 in protanopia; in tritanopia, rara, scende a 8, e lì distingue la scintilla.

## Riferimenti

- [logo.md](logo.md): logo e regole d'uso
- [emergiva-tokens.css](../emergiva-tokens.css): token da importare
