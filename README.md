# IN TIME - Digital Countdown Timer

Orologio digitale con conto alla rovescia ispirato al film "In Time", che mostra il tempo rimanente fino a 90 anni di età.

## Caratteristiche

- **Design in stile "In Time"**: Interfaccia con testo verde fosforescente su sfondo nero
- **Countdown ad alta precisione**: Visualizza anni, giorni, ore, minuti, secondi e centesimi di secondo
- **Calcolo automatico**: Inserisci la tua data di nascita e l'app calcola automaticamente quanto tempo ti rimane fino a 90 anni
- **Aggiornamento in tempo reale**: Il countdown si aggiorna ogni 10 millisecondi
- **JavaScript puro**: Nessuna dipendenza esterna, solo HTML, CSS e JavaScript vanilla
- **Responsive**: Funziona su desktop, tablet e smartphone

## Come usare

1. Apri il file `index.html` nel tuo browser
2. Inserisci la tua data di nascita nel campo apposito
3. Clicca su "AVVIA COUNTDOWN" o premi Enter
4. Osserva il tuo tempo rimanente che scorre in tempo reale
5. Usa il pulsante "RESET" per tornare alla schermata iniziale

## Struttura del progetto

```
intime/
├── index.html      # Struttura HTML dell'applicazione
├── styles.css      # Stili CSS in stile "In Time"
├── script.js       # Logica JavaScript del countdown
└── README.md       # Questo file
```

## Tecnologie utilizzate

- HTML5
- CSS3 (con animazioni e effetti glow)
- JavaScript ES6+

## Funzionalità tecniche

### Precisione del tempo
- Aggiornamento ogni 10ms per visualizzare i centesimi di secondo
- Calcolo accurato delle unità temporali (anni, giorni, ore, minuti, secondi, centesimi)

### Validazione
- Controlla che la data di nascita sia stata inserita
- Verifica che l'utente non abbia già superato i 90 anni
- Imposta il limite massimo della data all'oggi

### Effetti visivi
- Animazione glow sul testo
- Griglia di sfondo stile terminale
- Transizioni fluide tra le schermate
- Effetto di allarme quando il tempo scade

## Browser supportati

- Chrome/Edge (versioni recenti)
- Firefox (versioni recenti)
- Safari (versioni recenti)
- Opera (versioni recenti)

## Note

L'applicazione presuppone un'aspettativa di vita di 90 anni. Questo è un valore simbolico utilizzato per calcolare il countdown. Il countdown si ferma automaticamente quando raggiunge zero.

## Ispirazione

Ispirato al film "In Time" (2011) dove il tempo è la valuta e le persone hanno un orologio sul braccio che mostra quanto tempo gli rimane da vivere.
