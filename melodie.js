// "Indovina il motivetto": solo melodie di pubblico dominio, suonate con suoni sintetizzati.
// Solo le più famose: 60-70 in tutto, il resto confonde.
// Formato: titolo | battute al minuto | note (nome+ottava:durata in battiti; R = pausa; senza durata = 1)
const MELODIE = `Jingle Bells|190|E4 E4 E4:2 E4 E4 E4:2 E4 G4 C4:1.5 D4:.5 E4:4 F4 F4 F4:1.5 F4:.5 F4 E4 E4 E4:.5 E4:.5 E4 D4 D4 E4 D4:2 G4:2
Astro del ciel|100|G4:1.5 A4:.5 G4 E4:3 G4:1.5 A4:.5 G4 E4:3 D5:2 D5 B4:3 C5:2 C5 G4:3
Inno alla gioia|130|E4 E4 F4 G4 G4 F4 E4 D4 C4 C4 D4 E4 E4:1.5 D4:.5 D4:2
Fra Martino campanaro|140|C4 D4 E4 C4 C4 D4 E4 C4 E4 F4 G4:2 E4 F4 G4:2 G4:.5 A4:.5 G4:.5 F4:.5 E4 C4 G4:.5 A4:.5 G4:.5 F4:.5 E4 C4
Brilla brilla la stellina|120|C4 C4 G4 G4 A4 A4 G4:2 F4 F4 E4 E4 D4 D4 C4:2
Per Elisa|150|E5:.5 D#5:.5 E5:.5 D#5:.5 E5:.5 B4:.5 D5:.5 C5:.5 A4:1.5 C4:.5 E4:.5 A4:.5 B4:1.5 E4:.5 G#4:.5 B4:.5 C5:1.5
Tanti auguri a te|115|C4:.75 C4:.25 D4 C4 F4 E4:2 C4:.75 C4:.25 D4 C4 G4 F4:2 C4:.75 C4:.25 C5 A4 F4 E4 D4:2
Bella ciao|140|E4:.5 A4:.5 B4:.5 C5:.5 A4:2 E4:.5 A4:.5 B4:.5 C5:.5 A4:2 E4:.5 A4:.5 B4:.5 C5 B4:.5 A4:.5 C5 B4:.5 A4:.5 E5 E5 E5
La donna è mobile|190|E5 E5 E5 G5:1.5 F5:.5 D5 D5 D5 D5 F5:1.5 E5:.5 C5
Adeste fideles|120|C4 C4:2 G3 C4 D4:2 G3:2 E4 D4 E4 F4 E4:2 D4 C4 C4:2 B3 A3 B3 C4 D4 E4 B3:2 A3:1.5 G3:.5 G3:3
We Wish You a Merry Christmas|170|G4 C5 C5:.5 D5:.5 C5:.5 B4:.5 A4 A4 A4 D5 D5:.5 E5:.5 D5:.5 C5:.5 B4 G4 G4 E5 E5:.5 F5:.5 E5:.5 D5:.5 C5 A4 G4:.5 G4:.5 A4 D5 B4 C5:2
Deck the Halls|170|G4:1.5 F4:.5 E4 D4 C4 D4 E4 C4 D4:.5 E4:.5 F4:.5 D4:.5 E4:1.5 D4:.5 C4 B3 C4:2
Marcia turca|140|B4:.25 A4:.25 G#4:.25 A4:.25 C5 D5:.25 C5:.25 B4:.25 C5:.25 E5 F5:.25 E5:.25 D#5:.25 E5:.25 B5:.25 A5:.25 G#5:.25 A5:.25 B5:.25 A5:.25 G#5:.25 A5:.25 C6:2
Quinta sinfonia di Beethoven|170|G4:.5 G4:.5 G4:.5 D#4:3 R:.5 F4:.5 F4:.5 F4:.5 D4:3
La Primavera di Vivaldi|105|C5:.5 E5:.5 E5:.5 E5:.5 D5:.25 C5:.25 G5:1.5 G5:.25 F5:.25 E5:.5 E5:.5 E5:.5 D5:.25 C5:.25 G5:1.5 G5:.25 F5:.25 E5:.5 F5:.25 G5:.25 F5:.5 E5:.5 D5
Piccola serenata notturna|130|G4 R:.5 D4:.5 G4 R:.5 D4:.5 G4:.5 D4:.5 G4:.5 B4:.5 D5 R C5 R:.5 A4:.5 C5 R:.5 A4:.5 C5:.5 A4:.5 F#4:.5 A4:.5 D4
Sul bel Danubio blu|170|C4 C4 E4 G4 G4:2 G5 G5 R E5 E5 R C4 C4 E4 G4 G4:2 G5 G5 R F5 F5 R B3 B3 D4 A4 A4:2 A5 A5 R F5 F5
Can-can|150|C5:2 D5:.5 F5:.5 E5:.5 D5:.5 G5 G5 G5:.5 A5:.5 E5:.5 F5:.5 D5 D5 D5:.5 F5:.5 E5:.5 D5:.5 C5:.5 C6:.5 B5:.5 A5:.5 G5:.5 F5:.5 E5:.5 D5:.5 C5
Toreador, dalla Carmen|110|G4 A4:.75 G4:.25 E4 E4 E4:.75 D4:.25 E4:.75 F4:.25 E4:2 F4 D4:.75 G4:.25 E4:2 C4 A3:.75 D4:.25 G3:2
La Marsigliese|115|G3:.25 G3:.75 G3:.25 C4 C4 D4 D4 G4:1.5 E4:.5 C4:.75 C4:.25 E4:.75 C4:.25 A3 F4:2 D4:.75 B3:.25 C4:2
Guglielmo Tell|125|G4:.25 G4:.25 G4:.5 G4:.25 G4:.25 G4:.5 G4:.25 G4:.25 C5:.5 D5:.5 E5:.5 G4:.25 G4:.25 G4:.5 G4:.25 G4:.25 C5:.5 E5:.25 E5:.25 D5:.5 B4:.5 G4:.5
Nella vecchia fattoria|160|C5 C5 C5 G4 A4 A4 G4:2 E5 E5 D5 D5 C5:3
Valzer delle candele|110|C4 F4:1.5 F4:.5 F4 A4 G4:1.5 F4:.5 G4 A4 F4:1.5 F4:.5 A4 C5 D5:3 D5 C5:1.5 A4:.5 A4 F4 G4:1.5 F4:.5 G4 A4 F4:1.5 D4:.5 D4 C4 F4:3
Nell'antro del re della montagna|140|A3:.5 B3:.5 C4:.5 D4:.5 E4:.5 C4:.5 E4 D#4:.5 B3:.5 D#4 D4:.5 A#3:.5 D4 A3:.5 B3:.5 C4:.5 D4:.5 E4:.5 C4:.5 E4:.5 A4:.5 G4:.5 E4:.5 C4:.5 E4:.5 G4:2
La Cucaracha|180|C4:.5 C4:.5 C4:.5 F4:1.5 A4 C4:.5 C4:.5 C4:.5 F4:1.5 A4:1.5 F4 F4:.5 E4:.5 E4:.5 D4:.5 D4:.5 C4:2
Oh! Susanna|180|C4:.5 D4:.5 E4 G4 G4:1.5 A4:.5 G4 E4 C4:1.5 D4:.5 E4 E4 D4 C4 D4:2
When the Saints Go Marching In|180|C4 E4 F4 G4:5 C4 E4 F4 G4:5 C4 E4 F4 G4:2 E4:2 C4:2 E4:2 D4:4
Toccata e fuga di Bach|80|A5:.2 G5:.2 A5:2 R:.5 G5:.25 F5:.25 E5:.25 D5:.25 C#5 D5:2
Il lago dei cigni|100|E5:2 A4:.5 B4:.5 C5:.5 D5:.5 E5:1.5 C5:.5 E5:1.5 C5:.5 E5:1.5 A4:.5 C5:.5 A4:.5 F4:.5 C5:.5 A4:2
O Tannenbaum, l'albero di Natale|110|G3 C4:.75 C4:.25 C4 D4 E4:.75 E4:.25 E4:1.5 E4:.5 D4:.5 E4:.5 F4 B3 D4 C4:2
Habanera, dalla Carmen|120|A5 G#5 G5:.667 G5:.667 G5:.667 F#5 F5 E5 E5:.5 E5:.5 D#5 D5 C5:.333 D5:.333 C5:.333 B4:.5 C5:.5 D5 C5 B4:2 A5 G#5
Va' pensiero di Verdi|60|E5:.75 D5:.25 C5 G4:.75 G5:.25 G5 E5:.75 C5:.25 C5:.333 B4:.333 D5:.333 F5:2 G4:.75 G4:.25 G4 C5:.75 E5:.25 E5:.75 D5:.25 E5:.75 D5:.25 C5 B4:2 E5:.75 D5:.25
Marcia di Radetzky|150|E5:.5 D#5:.5 E5:.5 R:.5 E5:.5 D#5:.5 E5:.5 R:.5 E5:.5 D#5:.5 E5:.5 R:.5 D5:.5 R:.5 C5:.5 R:.5 E5:.5 D#5:.5 E5:.5 R:.5 E5:.5 D#5:.5 E5:.5 R:.5 E5:.5 D#5:.5 E5:.5 R:.5 A5:.5 R:.5 G5:.5 R:.5 G5:.5 E5:.5 F5:.5
Cavalcata delle Valchirie|130|E4:.5 A4:.75 E4:.25 A4:.5 C5:1.5 A4:1.5 C5:.75 A4:.25 C5:.5 E5:1.5 C5:1.5 E5:.75 C5:.25 E5:.5 G5:1.5 G4:1.5 C5:.75 G4:.25 C5:.5 E5:2 R:.5 G4:.5
Marcia nuziale di Mendelssohn|130|C5:3 C5:.333 C5:.333 C5:.333 C5:3 C5:.333 C5:.333 C5:.333 E5 E5:.333 E5:.333 E5:.333 E5 E5:.333 E5:.333 E5:.333 G5 G5:.333 G5:.333 G5:.333 G5 R C6:1.5 B5:.5 F5 A5 G5:1.5 F5:.5 D5:2
Ecco la sposa (marcia di Wagner)|92|G4 C5:.75 C5:.25 C5:2 G4 D5:.75 B4:.25 C5:2 G4 C5:.75 F5:.25 F5 E5:.75 D5:.25 C5 B4:.75 C5:.25 D5:2
O mio babbino caro|110|C5:.5 C5:.5 C5:.5 E5 B4:.5 A4:1.5 G4:1.5 C5:.5 D5:.5 E5:.5 C5 C6:.5 G5:1.5 G5 E5:.5 G5 D5:.5 F5 E5:.5 C5:1.5 C5:1.5 C5:.5 D5:.5 E5:.5 C5 B4:.5 D5:1.5 D5 G4:.5 C5:1.5 E5:.5 C5:.5 B4:.5
Il mattino, dal Peer Gynt|100|G5:.5 E5:.5 D5:.5 C5:.5 D5:.5 E5:.5 G5:.5 E5:.5 D5:.5 C5:.5 D5:.5 E5:.5 D5:.5 E5:.5 G5:.5 E5:.5 G5:.5 A5:.5 E5:.5 A5:.5 G5:.5 E5:.5 D5:.5 C5:.5 G5:.5 E5:.5 D5:.5 C5:.5 D5:.5 E5:.5 G5:.5 E5:.5 D5:.5 C5:.5 D5:.5 E5:.5 D5:.5 E5:.5 G5:.5 E5:.5 G5:.5 A5:.5 E5:.5 A5:.5 G5:.5 E5:.5 G5:.5 A5:.5 A5:.5 F5:.5 E5:.5 D5:.5 E5:.5 F5:.5
Chiaro di luna di Beethoven|60|E4:.333 A4:.333 C5:.333 E4:.333 A4:.333 C5:.333 E4:.333 A4:.333 C5:.333 E4:.333 A4:.333 C5:.333 E4:.333 A4:.333 C5:.333 E4:.333 A4:.333 C5:.333 E4:.333 A4:.333 C5:.333 E4:.333 A4:.333 C5:.333 F4:.333 A4:.333 C5:.333 F4:.333 A4:.333 C5:.333 F4:.333 A#4:.333 D5:.333 F4:.333 A#4:.333 D5:.333 E4:.333 G#4:.333 D5:.333 E4:.333 A4:.333 C5:.333 E4:.333 A4:.333 B4:.333 D4:.333 G#4:.333 B4:.333 A4:2
Sinfonia n. 40 di Mozart|210|F5:.5 E5:.5 E5 F5:.5 E5:.5 E5 F5:.5 E5:.5 E5 C6 R C6:.5 B5:.5 A5 A5:.5 G5:.5 F5 F5:.5 E5:.5 D5 D5 R E5:.5 D5:.5 D5 E5:.5 D5:.5 D5 E5:.5 D5:.5 D5 B5 R B5:.5 A5:.5 G#5 G#5:.5 F5:.5 E5 E5:.5 D5:.5
Canone di Pachelbel|110|E5:2 D5:2 C5:2 B4:2 A4:2 G4:2 A4:2 B4:2 G5 E5 F5 D5 E5 C5 D5 B4 C5 A4 B4 G4 A4 C5 B4 D5
Marcia funebre di Chopin|66|A4 A4:.75 A4:.25 A4:2 A4 A4:.75 A4:.25 A4 C5:.75 B4:.25 B4:.75 A4:.25 A4:.75 G#4:.25 A4:2
La sigla di Quark (Aria di Bach)|58|E5:4.5 A5:.25 F5:.25 D5:.25 C5:.25 B4:.25 C5:.25 B4 G4 G5:2.25 E5:.25 A#4:.25 A4:.25 D5:.25 C#5:.25 G5:.25 F5:.25 F5:2.25 D5:.25 A4:.25 G4:.25 C5:.25 B4:.25 F5:.25 E5:.25
Danza ungherese n. 5 di Brahms|150|E5:1.5 A5:.5 C6:1.5 A5:.5 G#5:1.5 A5:.25 B5:.25 A5:2 F5:1.5 G5:.25 A5:.25 E5:2 D5:.25 C5:.25 C5:.25 B4:.25 B4:.75 E5:.25 A4:2
La marcia delle lauree americane|96|C5 C5 B4:.5 C5:.5 D5 A4:2 G4:2 F4 F4 E4:.5 F4:.5 G4 D5:4 E4:2 F#4:.5 G4 A4:.5 D5:2 G4:2
Alleluia di Händel|100|C5:1.5 G4:.5 A4:.5 G4:.5 R C5:1.5 G4:.5 A4:.5 G4:.5 R:.5 C5:.25 C5:.25 C5:.5 C5:.5 R:.5 C5:.25 C5:.25 C5:.5 C5:.5 R:.5 C5:.5 B4:.5 C5 B4:.5 C5
Ave Maria di Schubert|66|C5:1.5 B4:.25 C5:.25 E5:1.75 D5:.25 C5 R D5 C5:.25 B4:.25 A4:.25 B4:.25 C5 R:.5 E5:.5 E5:.5 D5:.25 C5:.25 B4:.25 A4:.25 E5:.25 F#5:.25
Amazing Grace|95|G4 C5:2 E5:.5 C5:.5 E5:2 D5 C5:2 A4 G4:2 G4 C5:2 E5:.5 C5:.5 E5:2 D5:.5 E5:.5 G5:3
Glory, Glory, Hallelujah|100|G4 G4:.75 G4:.25 G4:.75 F4:.25 E4:.75 G4:.25 C5:.75 D5:.25 E5:.75 E5:.25 E5:.75 D5:.25 C5 C5:.75 C5:.25 A4:.75 A4:.25 A4:.75 B4:.25 C5:.75 C5:.25 B4:.75 A4:.25 G4:.75 A4:.25 G4:.75 E4:.25 G4 G4:.75 G4:.25
Santa Lucia|100|G4 G4:1.5 C5:.5 C5:.5 B4:.5 B4:2 F4 F4:1.5 A4:.5 A4:.5 G4:.5 G4:2 E4 A4 G4 G4:.5 F#4:.5 F4:2 F4 E4 D4 A4 G4:2
Gloria in excelsis Deo|130|C5:2 D5:.5 C5:.5 A#4:.5 A4:.5 A#4:2 C5:.5 A#4:.5 A4:.5 G4:.5 A4:2 A#4:.5 A4:.5 G4:.5 F4:.5 G4:1.5 C4:.5 C4:2 F4 G4 A4 A#4 A4:2 G4:2
Carol of the Bells|190|C5 B4:.5 C5:.5 A4 C5 B4:.5 C5:.5 A4 C5 B4:.5 C5:.5 A4 C5 B4:.5 C5:.5 A4 C5 B4:.5 C5:.5 A4 C5 B4:.5 C5:.5 A4 C5 B4:.5 C5:.5 A4 C5 B4:.5 C5:.5 A4
O Holy Night|80|E4:1.5 E4 E4:.5 G4:2.5 G4:.5 A4 A4:.5 F4 A4:.5 C5:3 G4 G4:.5 E4 D4:.5 C4:1.5 E4 F4:.5 G4:1.5 F4 D4:.5 C4:3
Tu scendi dalle stelle|110|D5:.5 D5 E5:.5 D5 C5:.5 C5:.5 B4 B4 A4:.5 B4:.5 C5:.5 D5:.5 D5:.5 C5:.5 B4:.5 A4:1.5 A4 B4:.5 A4 B4:.5 C5 B4:.5 A4:1.5 E5 E5:.5 D5:.5 E5:.5 D5:.5 C5:.5 B4:.5 A4:.5
God Save the King, l'inno inglese|100|G4 G4 A4 F#4:1.5 G4:.5 A4 B4 B4 C5 B4:1.5 A4:.5 G4 A4 G4 F#4 G4:3 D5 D5 D5 D5:1.5 C5:.5 B4
Fratelli d'Italia|116|D4 D4:.75 E4:.25 D4:2 B4 B4:.75 C5:.25 B4:2 B4 D5:.75 C5:.25 B4:2 A4 B4:.75 A4:.25 G4 R D4
Funiculì funiculà|150|G4:.5 C5:4 C5:.5 B4 B4:.5 G4 G4:.5 A4 A4:.5 E4:1.5 E4:2.5 E4:.5 D4 C4:.5 C4:3.5 R:.5 E4:.5 D4 C4:.5 C4:3
L'inno degli Stati Uniti|100|G4:.75 E4:.25 C4 E4 G4 C5:2 E5:.75 D5:.25 C5 E4 F#4 G4:2 G4:.5 G4:.5 E5:1.5 D5:.5 C5 B4:2 A4:.5 B4:.5 C5 C5 G4
L'inno tedesco|92|F4:1.5 G4:.5 A4 G4 A#4 A4 G4:.5 E4:.5 F4 D5 C5 A#4 A4 G4 A4:.5 F4:.5 C5:2 F4:1.5 G4:.5
Perché è un bravo ragazzo|150|D4:.5 B4 B4:.5 B4:.5 A4:.5 B4:.5 C5:1.5 B4 B4:.5 A4 A4:.5 A4:.5 G4:.5 A4:.5 B4:1.5 G4 G4:.5 B4 B4:.5 B4:.5 A4:.5 B4:.5 C5:1.5 E5 E5:.5 D5 D5:.5 C5 A4:.5 G4:2
Torna a Surriento|105|D4:.5 E4:.5 F4:.5 G4:.5 A4:.5 F4:.5 A4 A4:2 G4:.5 A4:.5 A#4:.5 G4:.5 A#4:.5 G4:.5 D5 D5:2 D5:.5 E5:.5 F5:.5 E5:.5 D5:.5 E5:.5 A4 A4:2 G4:.5 A4:.5 G4:.5 F4:.5 E4:.5 F4:.5 D4:2
Kalinka|130|A4 G4 E4:.5 F4:.5 G4 E4:.5 F4:.5 G4 F4:.5 E4:.5 D4 A4:.5 A4:.5 G4:.75 F4:.25 E4:.5 F4:.5 G4 E4:.5 F4:.5 G4 F4:.5 E4:.5
La musica del Tetris|150|E5 B4:.5 C5:.5 D5 C5:.5 B4:.5 A4 A4:.5 C5:.5 E5 D5:.5 C5:.5 B4:1.5 C5:.5 D5 E5 C5 A4 A4:2 R:.5 D5 F5:.5 A5 G5:.5 F5:.5 E5:1.5 C5:.5 E5 D5:.5 C5:.5 B4 B4:.5 C5:.5 D5 E5 C5 A4 A4:2
Ninna nanna di Brahms|84|G4:.5 G4:.5 A#4:1.5 G4:.5 G4 A#4:2 G4:.5 A#4:.5 D#5 D5:1.5 C5:.5 C5 A#4 F4:.5 G4:.5 G#4 F4 F4:.5 G4:.5 G#4:2 F4:.5 G#4:.5 D5:.5 C5:.5 A#4 D5 D#5:3
Hava Nagila|150|E4 E4:1.5 G#4:.5 F4:.5 E4:.5 G#4 G#4:1.5 B4:.5 A4:.5 G#4:.5 A4 A4:1.5 C5:.5 B4:.5 A4:.5 G#4 F4:.5 G#4:.5 E4:2
La stangata (The Entertainer)|84|D4:.25 D#4:.25 E4:.25 C5:.5 E4:.25 C5:.5 E4:.25 C5:1.5 C5:.25 D5:.25 D#5:.25 E5:.25 C5:.25 D5:.25 E5:.5 B4:.25 D5:.5 C5:1.5
2001: Odissea nello spazio|100|C4:3 G4:3 C5:5 E5:.5 D#5:4
Il volo del calabrone|160|E6:.25 D#6:.25 D6:.25 C#6:.25 D6:.25 C#6:.25 C6:.25 B5:.25 C6:.25 B5:.25 A#5:.25 A5:.25 G#5:.25 G5:.25 F#5:.25 F5:.25 E5:.25 D#5:.25 D5:.25 C#5:.25 D5:.25 C#5:.25 C5:.25 B4:.25 C5:.25 B4:.25 A#4:.25 A4:.25 G#4:.25 G4:.25 F#4:.25 F4:.25 E4:.25 D#4:.25 D4:.25 C#4:.25 D4:.25 C#4:.25 C4:.25 B3:.25 A3:2`.split('\n').map(r => {
  const [t, bpm, n] = r.split('|');
  return { t, bpm: +bpm, note: n.split(' ').map(x => { const [k, d] = x.split(':'), m = /^([A-G])(#?)(\d)$/.exec(k); return [m ? 440 * 2 ** (({ C: -9, D: -7, E: -5, F: -4, G: -2, A: 0, B: 2 })[m[1]] / 12 + (m[2] ? 1 / 12 : 0) + (m[3] - 4)) : 0, d ? +d : 1]; }) };
});
