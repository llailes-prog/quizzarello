// "Chi l'ha detto?": difficoltà | frase | chi l'ha detta | tre risposte sbagliate
const DETTI = `1|Veni, vidi, vici|Giulio Cesare|Nerone|Annibale|Ottaviano Augusto
1|Verso l'infinito e oltre!|Buzz Lightyear|Capitan America|Darth Vader|Peter Pan
1|Che la Forza sia con te|Obi-Wan Kenobi|Gandalf|Silente|Morpheus
1|Hakuna Matata|Timon e Pumbaa|Baloo e Mowgli|Aladdin e Abu|Stanlio e Ollio
1|Eureka!|Archimede|Pitagora|Galileo Galilei|Newton
1|Specchio, servo delle mie brame, chi è la più bella del reame?|La regina di Biancaneve|Malefica|Crudelia De Mon|La matrigna di Cenerentola
1|È un piccolo passo per un uomo, un balzo gigantesco per l'umanità|Neil Armstrong|Jurij Gagarin|Cristoforo Colombo|Samantha Cristoforetti
1|Mitico!|Homer Simpson|Peter Griffin|Fred Flintstone|SpongeBob
1|Elementare, Watson!|Sherlock Holmes|Hercule Poirot|Il tenente Colombo|James Bond
1|Fatti non foste a viver come bruti|Dante Alighieri|Giacomo Leopardi|Francesco Petrarca|Alessandro Manzoni
1|Da grandi poteri derivano grandi responsabilità|Lo zio Ben a Spider-Man|Alfred a Batman|Yoda a Luke|Mufasa a Simba
1|Shakerato, non mescolato|James Bond|Sherlock Holmes|Indiana Jones|Tony Stark
2|Penso, dunque sono|Cartesio|Socrate|Kant|Platone
2|So di non sapere|Socrate|Aristotele|Epicuro|Seneca
2|Essere o non essere, questo è il problema|Amleto|Romeo|Macbeth|Otello
2|Eppur si muove|Galileo Galilei|Niccolò Copernico|Leonardo da Vinci|Isaac Newton
2|Il dado è tratto|Giulio Cesare|Marco Antonio|Traiano|Pompeo
2|I have a dream|Martin Luther King|Barack Obama|Malcolm X|Nelson Mandela
2|Datemi una leva e vi solleverò il mondo|Archimede|Ercole|Euclide|Leonardo da Vinci
2|M'illumino d'immenso|Giuseppe Ungaretti|Eugenio Montale|Salvatore Quasimodo|Umberto Saba
2|Dio non gioca a dadi con l'universo|Albert Einstein|Stephen Hawking|Niels Bohr|Isaac Newton
2|Gli farò un'offerta che non potrà rifiutare|Don Vito Corleone|Tony Montana|Al Capone|Tony Soprano
2|Francamente, me ne infischio|Rhett Butler in Via col vento|Rick in Casablanca|James Bond|Jack in Titanic
2|Nessuno può mettere Baby in un angolo|Patrick Swayze in Dirty Dancing|Richard Gere in Pretty Woman|John Travolta in Grease|Tom Cruise in Top Gun
2|La vita è come una scatola di cioccolatini|Forrest Gump|Willy Wonka|Rocky Balboa|Mr. Bean
2|Houston, abbiamo un problema|Tom Hanks in Apollo 13|Matt Damon in The Martian|Bruce Willis in Armageddon|Sandra Bullock in Gravity
2|Hasta la vista, baby|Terminator|Rambo|Robocop|Rocky
2|Ho visto cose che voi umani non potreste immaginarvi|Il replicante di Blade Runner|L'agente Smith di Matrix|Terminator|HAL 9000
2|Domani è un altro giorno|Rossella O'Hara|Scarlett Johansson|Mary Poppins|Anna Karenina
2|Sempre caro mi fu quest'ermo colle|Giacomo Leopardi|Ugo Foscolo|Giovanni Pascoli|Giosuè Carducci
2|Maccarone, m'hai provocato e io ti distruggo!|Alberto Sordi|Totò|Aldo Fabrizi|Carlo Verdone
2|E io pago!|Totò|Peppino De Filippo|Paolo Villaggio|Nino Manfredi
2|Com'è umano lei!|Fantozzi|Totò|Mr. Bean|Lino Banfi
3|Panta rei: tutto scorre|Eraclito|Parmenide|Talete|Democrito
3|L'uomo è ciò che mangia|Ludwig Feuerbach|Karl Marx|Friedrich Nietzsche|Sigmund Freud
3|Dio è morto|Friedrich Nietzsche|Karl Marx|Voltaire|Arthur Schopenhauer
3|Carpe diem|Orazio|Virgilio|Ovidio|Catullo
3|Odi et amo|Catullo|Orazio|Cicerone|Seneca
3|Obbedisco|Giuseppe Garibaldi|Camillo Cavour|Giuseppe Mazzini|Nino Bixio
3|L'inferno sono gli altri|Jean-Paul Sartre|Albert Camus|Dante Alighieri|Charles Baudelaire
3|Lo Stato sono io (gli viene attribuita)|Luigi XIV|Napoleone|Luigi XVI|Carlo Magno
3|Non ho nulla da offrire se non sangue, fatica, lacrime e sudore|Winston Churchill|Charles de Gaulle|Franklin Roosevelt|Dwight Eisenhower
3|Ich bin ein Berliner|John Kennedy|Ronald Reagan|Winston Churchill|Barack Obama
3|A pensare male degli altri si fa peccato, ma spesso si indovina (la ripeteva spesso)|Giulio Andreotti|Bettino Craxi|Sandro Pertini|Indro Montanelli
3|Qui si fa l'Italia o si muore|Giuseppe Garibaldi|Vittorio Emanuele II|Giuseppe Mazzini|Goffredo Mameli
3|Timeo Danaos et dona ferentes: temo i Greci anche quando portano doni|Laocoonte|Ettore|Enea|Cassandra
3|Stay hungry, stay foolish|Steve Jobs|Bill Gates|Elon Musk|Mark Zuckerberg
3|Vola come una farfalla, pungi come un'ape|Muhammad Ali|Mike Tyson|Bruce Lee|Rocky Marciano`.split('\n').map(r => { const [d, q, ...o] = r.split('|'); return { d: +d, c: 22, q: `«${q}» Chi l'ha detto?`, o }; });
// "Continua tu": ognuno scrive il finale che vuole
const INIZI = {
  tutti: ['Rosso di sera...', 'Chi dorme non piglia pesci, ma...', 'Chi va piano...', 'Can che abbaia...', 'A Natale siamo tutti più...', 'Se fossi invisibile per un giorno...', 'Non ci sono più le mezze...', 'Una mela al giorno...', 'Caro Babbo Natale, quest\'anno vorrei...', 'Quando sarò milionario...', 'Chi trova un amico...', 'Tanto va la gatta al lardo che...', 'Nel mio frigorifero non manca mai...', 'La prima cosa che faccio la mattina è...', 'Chi di spada ferisce...', 'Il segreto della felicità è...', 'Se comandassi io in questa casa...', 'A Capodanno prometto che...', 'Non è tutto oro...', 'Meglio un uovo oggi che...', 'Quando Lucifero va a dormire...', 'Il lupo perde il pelo ma...', 'La scusa migliore per non lavare i piatti è...', 'Ho mangiato così tanto che...', 'Chi la fa...', 'L\'ultima volta che ho detto una bugia...', 'Se il gatto di casa potesse parlare direbbe...', 'Su un\'isola deserta porterei...', 'Il mio superpotere segreto è...', 'Gallina vecchia...'],
  grandi: ['L\'amore è bello finché...', 'Moglie e buoi...', 'In vino veritas, e infatti...', 'La suocera è come...', 'Al primo appuntamento mai...', 'Tra moglie e marito...']
};
