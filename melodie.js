// "Indovina il motivetto": solo melodie di pubblico dominio, suonate con suoni sintetizzati.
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
Greensleeves|150|A4 C5:2 D5 E5:1.5 F5:.5 E5 D5:2 B4 G4:1.5 A4:.5 B4 C5:2 A4 A4:1.5 G#4:.5 A4 B4:2 G#4 E4:2
Valzer delle candele|110|C4 F4:1.5 F4:.5 F4 A4 G4:1.5 F4:.5 G4 A4 F4:1.5 F4:.5 A4 C5 D5:3 D5 C5:1.5 A4:.5 A4 F4 G4:1.5 F4:.5 G4 A4 F4:1.5 D4:.5 D4 C4 F4:3
Nell'antro del re della montagna|140|A3:.5 B3:.5 C4:.5 D4:.5 E4:.5 C4:.5 E4 D#4:.5 B3:.5 D#4 D4:.5 A#3:.5 D4 A3:.5 B3:.5 C4:.5 D4:.5 E4:.5 C4:.5 E4:.5 A4:.5 G4:.5 E4:.5 C4:.5 E4:.5 G4:2
La Cucaracha|180|C4:.5 C4:.5 C4:.5 F4:1.5 A4 C4:.5 C4:.5 C4:.5 F4:1.5 A4:1.5 F4 F4:.5 E4:.5 E4:.5 D4:.5 D4:.5 C4:2
Oh! Susanna|180|C4:.5 D4:.5 E4 G4 G4:1.5 A4:.5 G4 E4 C4:1.5 D4:.5 E4 E4 D4 C4 D4:2
When the Saints Go Marching In|180|C4 E4 F4 G4:5 C4 E4 F4 G4:5 C4 E4 F4 G4:2 E4:2 C4:2 E4:2 D4:4
Toccata e fuga di Bach|80|A5:.2 G5:.2 A5:2 R:.5 G5:.25 F5:.25 E5:.25 D5:.25 C#5 D5:2
Il lago dei cigni|100|E5:2 A4:.5 B4:.5 C5:.5 D5:.5 E5:1.5 C5:.5 E5:1.5 C5:.5 E5:1.5 A4:.5 C5:.5 A4:.5 F4:.5 C5:.5 A4:2
O Tannenbaum, l'albero di Natale|110|G3 C4:.75 C4:.25 C4 D4 E4:.75 E4:.25 E4:1.5 E4:.5 D4:.5 E4:.5 F4 B3 D4 C4:2
Joy to the World|130|C5:2 B4:1.5 A4:.5 G4:3 F4 E4:2 D4:2 C4:3 G4 A4:3 A4 B4:3 B4 C5:3`.split('\n').map(r => {
  const [t, bpm, n] = r.split('|');
  return { t, bpm: +bpm, note: n.split(' ').map(x => { const [k, d] = x.split(':'), m = /^([A-G])(#?)(\d)$/.exec(k); return [m ? 440 * 2 ** (({ C: -9, D: -7, E: -5, F: -4, G: -2, A: 0, B: 2 })[m[1]] / 12 + (m[2] ? 1 / 12 : 0) + (m[3] - 4)) : 0, d ? +d : 1]; }) };
});
