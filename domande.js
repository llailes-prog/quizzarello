// Formato: difficoltà|domanda|risposta giusta|sbagliata|sbagliata|sbagliata
// Difficoltà: 1 = facile, anche per bambini; 2 = media; 3 = tosta
const CATEGORIE = ['Geografia', 'Storia', 'Scienza e natura', 'Arte e libri', 'Cinema, tv e musica', 'Sport e cucina', 'Speciale Natale', 'Casa nostra', 'Dopo le undici'];

const DOMANDE_TESTO = [
// Geografia
`1|Qual è la capitale della Francia?|Parigi|Lione|Marsiglia|Bruxelles
1|In quale città si trova il Colosseo?|Roma|Napoli|Verona|Milano
1|Quale paese ha la forma di uno stivale?|Italia|Spagna|Grecia|Norvegia
1|Qual è il fiume più lungo d'Italia?|Po|Tevere|Adige|Arno
1|In quale città ci si sposta in gondola?|Venezia|Genova|Torino|Bari
1|In quale continente si trova l'Egitto?|Africa|Asia|Europa|Oceania
1|Qual è la montagna più alta del mondo?|Everest|K2|Monte Bianco|Kilimangiaro
1|Quale isola è una regione italiana?|Sardegna|Elba|Capri|Ischia
1|Qual è l'oceano più grande?|Pacifico|Atlantico|Indiano|Artico
1|In quale paese vivono i canguri allo stato selvatico?|Australia|Brasile|Canada|India
1|Quale vulcano si trova vicino a Napoli?|Vesuvio|Etna|Stromboli|Vulcano
1|Quale di questi stati si trova dentro la città di Roma?|Città del Vaticano|San Marino|Monaco|Andorra
2|Quante sono le regioni italiane?|20|18|21|22
2|Qual è la capitale dell'Australia?|Canberra|Sydney|Melbourne|Perth
2|Qual è la capitale del Canada?|Ottawa|Toronto|Montréal|Vancouver
2|Qual è il lago più grande d'Italia?|Lago di Garda|Lago Maggiore|Lago di Como|Lago Trasimeno
2|Quale stretto separa la Sicilia dalla Calabria?|Stretto di Messina|Stretto di Gibilterra|Canale d'Otranto|Bocche di Bonifacio
2|Qual è il capoluogo della Basilicata?|Potenza|Matera|Campobasso|Cosenza
2|In quale paese si trova Machu Picchu?|Perù|Messico|Cile|Bolivia
2|Quale fiume attraversa Londra?|Tamigi|Senna|Danubio|Reno
2|Su quanti continenti si estende la città di Istanbul?|Due|Uno|Tre|Quattro
2|Qual è il paese più esteso del mondo?|Russia|Canada|Cina|Stati Uniti
2|In quale regione si trovano i trulli di Alberobello?|Puglia|Calabria|Campania|Molise
2|Qual è la capitale del Portogallo?|Lisbona|Porto|Madrid|Coimbra
3|Qual è la capitale della Mongolia?|Ulan Bator|Astana|Tashkent|Bishkek
3|Quale di questi paesi non ha sbocco sul mare?|Paraguay|Uruguay|Ecuador|Suriname
3|Qual è la capitale della Nuova Zelanda?|Wellington|Auckland|Christchurch|Hamilton
3|Quale stato è interamente circondato dal Sudafrica?|Lesotho|Botswana|Namibia|Zimbabwe
3|In quale mare si trova l'isola di Gotland?|Mar Baltico|Mare del Nord|Mar Nero|Mar Egeo
3|Qual è il capoluogo del Molise?|Campobasso|Isernia|Termoli|Avellino
3|Qual è il fiume più lungo d'Europa?|Volga|Danubio|Reno|Dnepr
3|Qual è la capitale del Kazakistan?|Astana|Almaty|Tashkent|Baku
3|Quale paese ha per capitale Reykjavík?|Islanda|Groenlandia|Finlandia|Estonia
3|Quale stretto separa l'Asia dall'America?|Stretto di Bering|Stretto di Magellano|Stretto di Malacca|Stretto di Hormuz
3|Qual è il lago più profondo del mondo?|Bajkal|Tanganica|Superiore|Caspio
3|In quale paese si trova il deserto di Atacama?|Cile|Perù|Argentina|Messico
3|Qual è la capitale del Marocco?|Rabat|Casablanca|Marrakech|Fès
3|Quale regione italiana non confina con il mare?|Umbria|Molise|Basilicata|Marche
3|Qual è l'isola più grande del mondo?|Groenlandia|Madagascar|Borneo|Nuova Guinea
3|Qual è la capitale della Turchia?|Ankara|Istanbul|Smirne|Antalya
3|Quale catena montuosa separa la Francia dalla Spagna?|Pirenei|Alpi|Carpazi|Vosgi
3|A quale stato appartiene la Transilvania?|Romania|Ungheria|Bulgaria|Ucraina`,
// Storia
`1|Chi arrivò in America nel 1492?|Cristoforo Colombo|Marco Polo|Amerigo Vespucci|Giulio Cesare
1|Secondo la leggenda, chi fondò Roma?|Romolo|Nerone|Ulisse|Annibale
1|Quale animale allattò Romolo e Remo?|Una lupa|Un'orsa|Una mucca|Una leonessa
1|Come si chiamavano i re dell'antico Egitto?|Faraoni|Imperatori|Zar|Sultani
1|Chi combatteva nel Colosseo?|I gladiatori|I samurai|I vichinghi|I moschettieri
1|Quale popolo costruì le piramidi di Giza?|Gli Egizi|I Romani|I Greci|I Vichinghi
1|Come si chiamavano le case fortificate dei signori nel Medioevo?|Castelli|Igloo|Grattacieli|Palafitte
1|Chi camminò per primo sulla Luna?|Neil Armstrong|Jurij Gagarin|Albert Einstein|Samantha Cristoforetti
1|Quale lingua parlavano gli antichi Romani?|Latino|Inglese|Francese|Arabo
1|Quale città romana fu sepolta dal Vesuvio?|Pompei|Ostia|Aosta|Ravenna
1|Con quale inganno i Greci entrarono a Troia?|Un cavallo di legno|Un tunnel|Una nave invisibile|Un ponte
1|Che cosa si festeggia in Italia il 2 giugno?|La Repubblica|La Liberazione|L'Unità d'Italia|I lavoratori
2|In che anno fu proclamato il Regno d'Italia?|1861|1848|1870|1915
2|In che anno cadde il Muro di Berlino?|1989|1979|1991|1985
2|Chi guidò la spedizione dei Mille?|Giuseppe Garibaldi|Giuseppe Mazzini|Camillo Cavour|Carlo Alberto
2|In che anno le donne italiane votarono al referendum tra monarchia e repubblica?|1946|1922|1968|1935
2|Quale nave affondò nel 1912 dopo aver colpito un iceberg?|Titanic|Lusitania|Britannic|Andrea Doria
2|Chi era il condottiero cartaginese che attraversò le Alpi con gli elefanti?|Annibale|Spartaco|Attila|Pirro
2|In quale anno iniziò la Rivoluzione francese?|1789|1815|1689|1848
2|In quale isola morì Napoleone?|Sant'Elena|Elba|Corsica|Malta
2|Chi fu il primo presidente degli Stati Uniti?|George Washington|Abraham Lincoln|Thomas Jefferson|Benjamin Franklin
2|Quale regina britannica regnò dal 1837 al 1901?|Vittoria|Elisabetta I|Anna|Maria Stuarda
2|In che anno finì la Seconda guerra mondiale?|1945|1918|1939|1950
2|Chi inventò la stampa a caratteri mobili in Europa?|Johannes Gutenberg|Leonardo da Vinci|Galileo Galilei|Alessandro Volta
3|In che anno, per convenzione, cadde l'Impero romano d'Occidente?|476|1453|313|800
3|Quale città cadde in mano agli Ottomani nel 1453?|Costantinopoli|Atene|Vienna|Gerusalemme
3|Chi fu incoronato imperatore a Roma la notte di Natale dell'800?|Carlo Magno|Federico Barbarossa|Ottone I|Giustiniano
3|Chi fu il primo presidente della Repubblica Italiana?|Enrico De Nicola|Luigi Einaudi|Alcide De Gasperi|Giovanni Gronchi
3|Quale trattato pose fine alla guerra tra gli Alleati e la Germania nel 1919?|Versailles|Vienna|Utrecht|Lateranensi
3|Quale città fu la prima capitale del Regno d'Italia?|Torino|Firenze|Roma|Milano
3|In che anno Roma divenne ufficialmente capitale d'Italia?|1871|1861|1866|1882
3|Quale battaglia del 1815 segnò la sconfitta definitiva di Napoleone?|Waterloo|Austerlitz|Lipsia|Marengo
3|Chi era il re d'Italia all'inizio della Prima guerra mondiale?|Vittorio Emanuele III|Umberto I|Vittorio Emanuele II|Umberto II
3|Quale dinastia regnava in Russia allo scoppio della rivoluzione del 1917?|Romanov|Asburgo|Hohenzollern|Borbone
3|Quale accordo segreto portò l'Italia nella Prima guerra mondiale?|Il Patto di Londra|Il Patto d'Acciaio|I Patti Lateranensi|La Triplice Alleanza
3|Chi scrisse le 95 tesi del 1517?|Martin Lutero|Giovanni Calvino|Erasmo da Rotterdam|Thomas More
3|Quale imperatore romano concesse la libertà di culto ai cristiani nel 313, con Licinio?|Costantino|Nerone|Traiano|Diocleziano
3|Chi era il doge veneziano della Quarta crociata?|Enrico Dandolo|Marino Faliero|Francesco Foscari|Ludovico Manin
3|In che anno fu concesso lo Statuto Albertino?|1848|1861|1815|1796
3|Quale civiltà costruì Machu Picchu?|Inca|Maya|Aztechi|Olmechi
3|Quale città fu divisa in quattro settori dopo la Seconda guerra mondiale, oltre a Berlino?|Vienna|Praga|Budapest|Varsavia
3|Chi era a capo del governo inglese per gran parte della Seconda guerra mondiale?|Winston Churchill|Neville Chamberlain|Clement Attlee|Anthony Eden`,
// Scienza e natura
`1|Quante zampe ha un ragno?|8|6|10|4
1|Qual è il pianeta più grande del sistema solare?|Giove|Saturno|Terra|Marte
1|Che cosa producono le api?|Miele|Latte|Seta|Burro
1|Qual è l'animale terrestre più veloce?|Ghepardo|Leone|Cavallo|Lepre
1|Come si chiama il cucciolo della rana?|Girino|Puledro|Pulcino|Bruco
1|A che temperatura bolle l'acqua al livello del mare?|100 gradi|50 gradi|80 gradi|200 gradi
1|Quale pianeta è chiamato il pianeta rosso?|Marte|Venere|Mercurio|Nettuno
1|In che cosa si trasforma il bruco?|Farfalla|Ape|Ragno|Lucertola
1|Quale organo pompa il sangue?|Il cuore|Il fegato|I polmoni|Il cervello
1|Quale animale ha la proboscide?|Elefante|Giraffa|Ippopotamo|Zebra
1|Quale stella illumina la Terra di giorno?|Il Sole|Sirio|La Stella Polare|Vega
1|Quale di questi animali è un mammifero?|Delfino|Squalo|Tonno|Polpo
2|Qual è il simbolo chimico dell'oro?|Au|Ag|Or|Fe
2|Quante ossa ha di solito un adulto?|206|106|306|406
2|Quale gas assorbono le piante per la fotosintesi?|Anidride carbonica|Ossigeno|Azoto|Elio
2|Qual è l'animale più grande mai conosciuto sulla Terra?|Balenottera azzurra|Elefante africano|Capodoglio|Calamaro gigante
2|Quanti cuori ha un polpo?|Tre|Uno|Due|Otto
2|Qual è l'organo più esteso del corpo umano?|La pelle|Il fegato|L'intestino|I polmoni
2|Chi formulò la teoria della relatività?|Albert Einstein|Isaac Newton|Galileo Galilei|Charles Darwin
2|Quale pianeta è il più vicino al Sole?|Mercurio|Venere|Marte|Terra
2|Quale scienziata vinse due premi Nobel?|Marie Curie|Rita Levi-Montalcini|Margherita Hack|Ada Lovelace
2|Quale vitamina produce la pelle con la luce del sole?|Vitamina D|Vitamina C|Vitamina A|Vitamina K
2|Quale strumento misura i terremoti?|Sismografo|Barometro|Anemometro|Igrometro
2|Di che cosa è fatto soprattutto il corno del rinoceronte?|Cheratina|Osso|Avorio|Cartilagine
3|Qual è l'elemento più abbondante nell'universo?|Idrogeno|Ossigeno|Carbonio|Elio
3|Quale parte della cellula contiene il DNA nucleare?|Il nucleo|Il ribosoma|La membrana|Il vacuolo
3|Quale metallo è liquido a temperatura ambiente?|Mercurio|Piombo|Stagno|Zinco
3|Qual è l'osso più piccolo del corpo umano?|La staffa|La rotula|L'incudine|La falange
3|Quale pianeta ruota praticamente coricato su un fianco?|Urano|Saturno|Giove|Nettuno
3|Chi inventò la pila elettrica?|Alessandro Volta|Luigi Galvani|Guglielmo Marconi|Antonio Meucci
3|Qual è il simbolo chimico del potassio?|K|P|Po|Pt
3|Quale scienziato propose la tavola periodica nel 1869?|Dmitrij Mendeleev|Antoine Lavoisier|John Dalton|Niels Bohr
3|Quale organo produce l'insulina?|Il pancreas|Il fegato|La milza|La tiroide
3|Quale gas è il più abbondante nell'atmosfera terrestre?|Azoto|Ossigeno|Argon|Anidride carbonica
3|In quale parte del corpo si trova il muscolo soleo?|Nel polpaccio|Nel braccio|Nella schiena|Nel collo
3|Chi scoprì la penicillina?|Alexander Fleming|Louis Pasteur|Robert Koch|Edward Jenner
3|Quale mammifero depone le uova?|Ornitorinco|Koala|Armadillo|Pipistrello
3|Quale unità misura la resistenza elettrica?|Ohm|Volt|Ampere|Watt
3|Qual è la luna più grande del sistema solare?|Ganimede|Titano|Europa|La nostra Luna
3|Come si chiama lo studio dei funghi?|Micologia|Entomologia|Ornitologia|Ittiologia
3|Quanto vale il numero romano MCM?|1900|1100|2100|1400
3|Quale sostanza dà il colore verde alle foglie?|Clorofilla|Emoglobina|Melanina|Carotene`,
// Arte e libri
`1|Chi ha creato Pinocchio?|Carlo Collodi|Gianni Rodari|Emilio Salgari|Italo Calvino
1|A quale personaggio cresce il naso quando dice bugie?|Pinocchio|Peter Pan|Pollicino|Aladino
1|Chi dipinse la Gioconda?|Leonardo da Vinci|Michelangelo|Raffaello|Caravaggio
1|Quale scuola frequenta Harry Potter?|Hogwarts|Narnia|Nimbus|Camelot
1|Che cosa perde Cenerentola al ballo?|Una scarpetta|Un anello|Un guanto|La corona
1|Mescolando blu e giallo si ottiene...|Verde|Viola|Arancione|Marrone
1|Chi incontra Cappuccetto Rosso nel bosco?|Il lupo|L'orso|La strega|Il drago
1|Quanti sono i nani di Biancaneve?|Sette|Cinque|Sei|Nove
1|Quale animale segue Alice prima di arrivare nel Paese delle Meraviglie?|Un coniglio bianco|Un gatto nero|Una volpe|Un topo grigio
1|Quale torre famosa pende in Toscana?|La Torre di Pisa|La Torre degli Asinelli|La Mole Antonelliana|Il Campanile di San Marco
1|Che cosa usa lo scultore per lavorare il marmo?|Lo scalpello|Il pennello|La matita|Il pastello
1|Quale colore si ottiene mescolando rosso e bianco?|Rosa|Viola|Arancione|Grigio
2|Chi ha scritto la Divina Commedia?|Dante Alighieri|Francesco Petrarca|Giovanni Boccaccio|Ludovico Ariosto
2|Chi ha scritto I promessi sposi?|Alessandro Manzoni|Giovanni Verga|Ugo Foscolo|Luigi Pirandello
2|Chi affrescò la volta della Cappella Sistina?|Michelangelo|Raffaello|Botticelli|Giotto
2|Chi ha dipinto La notte stellata?|Vincent van Gogh|Claude Monet|Pablo Picasso|Paul Gauguin
2|In quale museo si trova la Gioconda?|Louvre|Uffizi|Prado|British Museum
2|Chi ha scritto Romeo e Giulietta?|William Shakespeare|Charles Dickens|Oscar Wilde|Molière
2|Chi ha dipinto La nascita di Venere?|Botticelli|Tiziano|Leonardo da Vinci|Caravaggio
2|In quale città è ambientato Romeo e Giulietta?|Verona|Venezia|Mantova|Firenze
2|Chi ha scritto Il nome della rosa?|Umberto Eco|Italo Calvino|Primo Levi|Alberto Moravia
2|Quale investigatore vive al 221B di Baker Street?|Sherlock Holmes|Hercule Poirot|Jules Maigret|Padre Brown
2|Chi ha scritto Il piccolo principe?|Antoine de Saint-Exupéry|Jules Verne|Victor Hugo|Alexandre Dumas
2|Qual è il cognome delle quattro sorelle di Piccole donne?|March|Bennet|Dashwood|Earnshaw
3|Chi ha dipinto Guernica?|Pablo Picasso|Salvador Dalí|Joan Miró|Francisco Goya
3|Chi ha scritto Cent'anni di solitudine?|Gabriel García Márquez|Jorge Luis Borges|Isabel Allende|Pablo Neruda
3|Chi ha scolpito Apollo e Dafne?|Gian Lorenzo Bernini|Antonio Canova|Donatello|Michelangelo
3|Quale scrittrice italiana vinse il Nobel per la letteratura del 1926?|Grazia Deledda|Elsa Morante|Matilde Serao|Natalia Ginzburg
3|Chi progettò la cupola del Duomo di Firenze?|Filippo Brunelleschi|Giotto|Leon Battista Alberti|Donato Bramante
3|Quanti sono i canti della Divina Commedia?|100|99|33|120
3|Chi ha scritto Il fu Mattia Pascal?|Luigi Pirandello|Italo Svevo|Giovanni Verga|Gabriele D'Annunzio
3|Chi ha scritto La coscienza di Zeno?|Italo Svevo|Luigi Pirandello|Cesare Pavese|Carlo Emilio Gadda
3|Chi ha dipinto La ragazza con l'orecchino di perla?|Johannes Vermeer|Rembrandt|Rubens|Jan van Eyck
3|In quale città si trova il Museo del Prado?|Madrid|Barcellona|Siviglia|Lisbona
3|Chi ha scritto Delitto e castigo?|Fëdor Dostoevskij|Lev Tolstoj|Anton Čechov|Nikolaj Gogol'
3|Come si chiama il cavallo di Don Chisciotte?|Ronzinante|Bucefalo|Pegaso|Babieca
3|Chi ha scritto Il Gattopardo?|Giuseppe Tomasi di Lampedusa|Leonardo Sciascia|Andrea Camilleri|Federico De Roberto
3|Chi ha dipinto L'urlo?|Edvard Munch|Gustav Klimt|Egon Schiele|Vasilij Kandinskij
3|Quale pittore dipinse La persistenza della memoria, con gli orologi molli?|Salvador Dalí|René Magritte|Joan Miró|Giorgio de Chirico
3|Chi affrescò la Cappella degli Scrovegni a Padova?|Giotto|Masaccio|Cimabue|Beato Angelico
3|Chi accompagna Dante nell'Inferno?|Virgilio|Beatrice|Omero|San Bernardo
3|Quale architetto progettò la Sagrada Família nella forma che conosciamo?|Antoni Gaudí|Santiago Calatrava|Le Corbusier|Renzo Piano`,
// Cinema, tv e musica
`1|Che animale è Nemo?|Un pesce pagliaccio|Uno squalo|Un delfino|Una tartaruga
1|Come si chiama il cowboy di Toy Story?|Woody|Buzz|Andy|Rex
1|Quale personaggio dei videogiochi è un idraulico coi baffi?|Super Mario|Sonic|Pac-Man|Link
1|Come si chiama la regina delle nevi di Frozen?|Elsa|Anna|Ariel|Belle
1|Di che colore sono i Minion?|Gialli|Verdi|Blu|Rossi
1|Chi è il migliore amico di Shrek?|Ciuchino|Il Gatto con gli stivali|Pinocchio|Lord Farquaad
1|Quante corde ha di solito una chitarra classica?|6|4|8|12
1|Come si chiama il papà di Simba nel Re Leone?|Mufasa|Scar|Timon|Rafiki
1|In che cosa abita SpongeBob?|In un ananas|In una zucca|In una conchiglia|In un cocco
1|Chi vive nella giungla con l'orso Baloo?|Mowgli|Tarzan|Aladdin|Hercules
1|Quale topo cucina in un ristorante di Parigi?|Remy|Topolino|Jerry|Stuart Little
1|Come si chiama la sorella di Bart Simpson che suona il sassofono?|Lisa|Maggie|Marge|Patty
2|Chi ha diretto La vita è bella?|Roberto Benigni|Nanni Moretti|Gabriele Salvatores|Federico Fellini
2|In quale città si tiene il Festival della canzone italiana?|Sanremo|Rimini|Napoli|Viareggio
2|Chi cantava Bohemian Rhapsody?|Queen|Beatles|Rolling Stones|Pink Floyd
2|Chi compose Le quattro stagioni?|Antonio Vivaldi|Giuseppe Verdi|Gioachino Rossini|Giacomo Puccini
2|Chi portò al successo la canzone Azzurro nel 1968?|Adriano Celentano|Gianni Morandi|Lucio Dalla|Domenico Modugno
2|Chi rese famosa Nel blu dipinto di blu, detta Volare?|Domenico Modugno|Claudio Villa|Mina|Tony Renis
2|Da quale città venivano i Beatles?|Liverpool|Londra|Manchester|Dublino
2|Chi interpretava Jack in Titanic?|Leonardo DiCaprio|Brad Pitt|Johnny Depp|Matt Damon
2|Quale compositore ha scritto le musiche di Il buono, il brutto, il cattivo?|Ennio Morricone|Nino Rota|Ludovico Einaudi|Nicola Piovani
2|Come si chiama il pianeta su cui cresce Luke Skywalker?|Tatooine|Endor|Naboo|Hoth
2|Chi cantava Thriller?|Michael Jackson|Prince|Madonna|Stevie Wonder
2|Quanti tasti ha un pianoforte moderno standard?|88|76|66|100
3|Quale film di Fellini racconta la Rimini della sua infanzia?|Amarcord|La strada|Otto e mezzo|I vitelloni
3|Chi compose Il barbiere di Siviglia del 1816?|Gioachino Rossini|Gaetano Donizetti|Vincenzo Bellini|Giuseppe Verdi
3|Chi ha diretto Psyco?|Alfred Hitchcock|Stanley Kubrick|Orson Welles|Billy Wilder
3|In quale opera si canta Nessun dorma?|Turandot|Tosca|La bohème|Madama Butterfly
3|Con quale canzone i Måneskin vinsero l'Eurovision 2021?|Zitti e buoni|Torna a casa|I wanna be your slave|Coraline
3|Chi ha diretto Nuovo Cinema Paradiso?|Giuseppe Tornatore|Ettore Scola|Vittorio De Sica|Paolo Sorrentino
3|Chi ha diretto La dolce vita?|Federico Fellini|Luchino Visconti|Michelangelo Antonioni|Roberto Rossellini
3|Chi ha diretto Pulp Fiction?|Quentin Tarantino|Martin Scorsese|Francis Ford Coppola|Brian De Palma
3|Quanti Oscar vinse La vita è bella?|Tre|Uno|Due|Cinque
3|Chi compose l'Aida?|Giuseppe Verdi|Giacomo Puccini|Gioachino Rossini|Pietro Mascagni
3|Chi ha diretto 2001: Odissea nello spazio?|Stanley Kubrick|Ridley Scott|Steven Spielberg|George Lucas
3|Quale gruppo ha inciso The Dark Side of the Moon?|Pink Floyd|Led Zeppelin|Genesis|Deep Purple
3|Quale cantautore ha scritto La guerra di Piero?|Fabrizio De André|Francesco Guccini|Francesco De Gregori|Giorgio Gaber
3|Chi compose il Bolero del 1928?|Maurice Ravel|Claude Debussy|Georges Bizet|Erik Satie
3|Chi ha diretto La grande bellezza?|Paolo Sorrentino|Matteo Garrone|Ferzan Özpetek|Marco Bellocchio
3|Quale attrice vinse l'Oscar per La ciociara?|Sophia Loren|Anna Magnani|Gina Lollobrigida|Claudia Cardinale
3|Quale strumento suonava Miles Davis?|Tromba|Sassofono|Pianoforte|Contrabbasso
3|Come si intitola il primo film della saga di James Bond, del 1962?|Licenza di uccidere|Goldfinger|Dalla Russia con amore|Thunderball`,
// Sport e cucina
`1|Quanti giocatori di una squadra di calcio sono in campo all'inizio?|11|10|9|12
1|Con quale ingrediente si fa il pesto alla genovese?|Basilico|Prezzemolo|Menta|Spinaci
1|In quale sport si usa la racchetta?|Tennis|Pallanuoto|Rugby|Judo
1|Quale formaggio va sulla pizza margherita?|Mozzarella|Gorgonzola|Emmental|Feta
1|Quanti anelli ha il simbolo olimpico?|Cinque|Quattro|Sei|Tre
1|Da che cosa si ricava il vino?|Uva|Mele|Pomodori|Olive
1|In quale sport si fa canestro?|Pallacanestro|Pallavolo|Hockey|Baseball
1|Di che colore è la maglia della nazionale italiana di calcio?|Azzurra|Rossa|Verde|Gialla
1|Con che cosa si prepara la frittata?|Uova|Riso|Patate|Pane
1|Che cosa mostra l'arbitro di calcio per espellere un giocatore?|Il cartellino rosso|Il cartellino giallo|Il cartellino verde|La bandierina
1|Da quale ortaggio si fanno le patatine fritte?|Patata|Carota|Zucchina|Cipolla
1|Quale pezzo degli scacchi si muove a L?|Il cavallo|La torre|L'alfiere|Il pedone
2|Quale formaggio vuole la ricetta tradizionale della carbonara?|Pecorino romano|Mozzarella|Gorgonzola|Fontina
2|In che anno l'Italia vinse il Mondiale di calcio in Germania?|2006|1982|1990|2010
2|Quale spezia colora di giallo il risotto alla milanese?|Zafferano|Curcuma|Curry|Paprica
2|Di che colore è la maglia del primo in classifica al Giro d'Italia?|Rosa|Gialla|Verde|A pois
2|Quanti giocatori per squadra sono in campo nella pallavolo?|6|5|7|8
2|Quale cittadina ligure è famosa per la focaccia col formaggio?|Recco|Cuneo|Pisa|Parma
2|Quanto misura circa una maratona?|42 km|21 km|35 km|50 km
2|Da quale regione viene l'arancino, o arancina?|Sicilia|Lazio|Veneto|Umbria
2|Quale velocista giamaicano ha il record mondiale dei 100 metri?|Usain Bolt|Carl Lewis|Yohan Blake|Asafa Powell
2|Con quale farina si prepara la polenta gialla?|Mais|Frumento|Castagne|Ceci
2|Come si chiamava il campione di ciclismo detto il Pirata?|Marco Pantani|Fausto Coppi|Gino Bartali|Vincenzo Nibali
2|Quale crema si usa nel tiramisù?|Mascarpone|Ricotta|Panna acida|Yogurt
3|In che anno Marcell Jacobs vinse l'oro olimpico nei 100 metri?|2021|2016|2012|2019
3|Quale formaggio si gratta sulla pasta alla norma?|Ricotta salata|Pecorino romano|Grana padano|Provolone
3|Quante volte l'Italia ha vinto il Mondiale di calcio maschile fino al 2022?|Quattro|Tre|Cinque|Due
3|Di quale regione è tipica la bagna cauda?|Piemonte|Toscana|Marche|Puglia
3|Quanti punti vale una meta nel rugby a 15?|5|3|7|2
3|Quale pesce si usa per il vitello tonnato, oltre alle acciughe?|Tonno|Salmone|Merluzzo|Sgombro
3|In che anno l'Italia vinse il Mondiale di calcio in Spagna?|1982|1978|1986|1990
3|Quale tennista ha vinto più volte il Roland Garros maschile?|Rafael Nadal|Björn Borg|Roger Federer|Novak Djokovic
3|In quale città si svolsero le Olimpiadi del 1960?|Roma|Tokyo|Melbourne|Helsinki
3|Quanti giocatori per squadra sono in acqua nella pallanuoto, portiere compreso?|7|6|8|9
3|Quale liquore all'anice è tipico della Grecia?|Ouzo|Raki|Pastis|Sambuca
3|Qual è l'ingrediente principale dell'hummus?|Ceci|Lenticchie|Fave|Melanzane
3|Da quale regione viene la 'nduja?|Calabria|Sardegna|Abruzzo|Umbria
3|Con quale uva si produce il Barolo?|Nebbiolo|Sangiovese|Barbera|Montepulciano
3|Quante buche ha un percorso di golf regolamentare?|18|9|21|15
3|In quale sport si assegna la Coppa Davis?|Tennis|Golf|Vela|Rugby
3|Quale pasta è tipica della Valtellina, condita con verza, patate e formaggio?|Pizzoccheri|Bigoli|Trofie|Strozzapreti
3|Quale nazione ha vinto il primo Mondiale di calcio, nel 1930?|Uruguay|Brasile|Argentina|Italia`,
// Speciale Natale
`1|Come si chiama la renna di Babbo Natale con il naso rosso?|Rudolph|Olaf|Bambi|Sven
1|In quale giorno arriva la Befana?|6 gennaio|1 gennaio|25 dicembre|8 dicembre
1|Che cosa porta la Befana ai bambini birichini?|Carbone|Patate|Sassi|Cipolle
1|Su che cosa vola la Befana?|Una scopa|Una slitta|Un tappeto|Una renna
1|Che cosa si mette in cima all'albero di Natale?|Una stella|Una scarpa|Una zucca|Un ombrello
1|Quale giorno viene subito dopo Natale?|Santo Stefano|San Silvestro|L'Epifania|Ferragosto
1|Quale verdolino dispettoso vuole rubare il Natale?|Il Grinch|Shrek|Hulk|Yoda
1|Che cosa manca al pandoro rispetto al panettone classico?|Uvetta e canditi|Burro|Zucchero|Uova
2|Di quale città è originario il panettone?|Milano|Verona|Napoli|Torino
2|Di quale città è originario il pandoro?|Verona|Milano|Siena|Genova
2|Chi, secondo la tradizione, realizzò il primo presepe a Greccio?|San Francesco|San Nicola|San Benedetto|Sant'Antonio
2|Chi ha scritto Canto di Natale, con il vecchio Scrooge?|Charles Dickens|Mark Twain|Hans Christian Andersen|Lewis Carroll
2|Come si chiama il bambino dimenticato a casa in Mamma, ho perso l'aereo?|Kevin|Harry|Marvin|Buzz
2|Quale via di Napoli è famosa per i presepi?|San Gregorio Armeno|Via Toledo|Via Chiaia|Spaccanapoli
2|Quale legume si mangia con il cotechino a Capodanno?|Lenticchie|Ceci|Piselli|Fave
2|A quale santo è ispirata la figura di Babbo Natale?|San Nicola|San Martino|San Valentino|San Giuseppe
3|Quale paese regala ogni anno un albero di Natale a Londra per Trafalgar Square?|Norvegia|Svezia|Canada|Finlandia
3|Chi scrisse Tu scendi dalle stelle?|Sant'Alfonso Maria de' Liguori|San Filippo Neri|Giuseppe Verdi|San Francesco
3|In quale paese fu cantata per la prima volta Stille Nacht, nel 1818?|Austria|Germania|Svizzera|Norvegia
3|In quale balletto di Čajkovskij Clara riceve un dono la vigilia di Natale?|Lo schiaccianoci|Il lago dei cigni|La bella addormentata|Giselle
3|Quale di questi è un dolce natalizio di Siena?|Panforte|Struffoli|Cartellate|Pandolce
3|Quale paese festeggia il Natale nell'estate dell'emisfero sud?|Australia|Canada|Islanda|Giappone
3|Di quale regione sono tipici gli struffoli?|Campania|Piemonte|Liguria|Friuli-Venezia Giulia
3|Quale dono dei Magi è una resina profumata, oltre all'incenso?|Mirra|Ambra|Cannella|Zafferano`,
// Casa nostra: le scrive la famiglia dentro il gioco
``,
// Dopo le undici: solo in modalità adulti, maliziose ma non esplicite
`2|Quale celebre seduttore veneziano scrisse le proprie memorie?|Giacomo Casanova|Carlo Goldoni|Marco Polo|Antonio Vivaldi
2|Quale cibo, ritenuto afrodisiaco, si dice che Casanova divorasse a colazione?|Ostriche|Tartufi|Fragole|Cioccolato
2|Da quale paese viene il Kamasutra?|India|Cina|Giappone|Egitto
2|Di quale colore è la pillola del Viagra?|Blu|Rossa|Verde|Gialla
3|Per quale problema fu studiato all'inizio il principio attivo del Viagra?|L'angina pectoris|L'insonnia|Il mal di testa|L'allergia
2|Quale attrice accavalla le gambe nella scena più famosa di Basic Instinct?|Sharon Stone|Kim Basinger|Demi Moore|Michelle Pfeiffer
2|Chi è la protagonista femminile di 9 settimane e mezzo?|Kim Basinger|Sharon Stone|Julia Roberts|Meg Ryan
2|Quale distillato c'è nel cocktail Sex on the Beach?|Vodka|Gin|Rum|Tequila
2|Quante sono, nel titolo, le sfumature di grigio?|Cinquanta|Quaranta|Sessanta|Cento
2|Quale animale è il simbolo di Playboy?|Un coniglio|Un gatto|Una volpe|Un cigno
2|Che cosa si inventano i disoccupati di Full Monty per fare soldi?|Uno spogliarello|Una rapina|Un ristorante|Una band rock
2|Quale ballo scandaloso rese celebre il Moulin Rouge?|Il can-can|Il valzer|Il tango|Il charleston
2|Da che cosa prende il nome il bikini?|Da un atollo|Da una ballerina|Da uno stilista|Da un cocktail
3|Per le strade di quale città cavalcò nuda, secondo la leggenda, Lady Godiva?|Coventry|Londra|York|Oxford
3|Chi scolpì Paolina Borghese seminuda come Venere vincitrice?|Antonio Canova|Gian Lorenzo Bernini|Donatello|Auguste Rodin
3|Chi dipinse il quadro scandalo L'origine del mondo?|Gustave Courbet|Édouard Manet|Edgar Degas|Gustav Klimt
2|Quale raccolta di Boccaccio è famosa anche per le novelle piccanti?|Decameron|Canzoniere|Filostrato|Convivio
2|Quale ormone è soprannominato l'ormone delle coccole?|Ossitocina|Adrenalina|Insulina|Melatonina
3|Che cosa teme chi soffre di filemafobia?|I baci|Il matrimonio|La nudità|Le suocere
2|In quale opera di Mozart il servo elenca le conquiste del padrone?|Don Giovanni|Il flauto magico|Così fan tutte|Idomeneo
2|Come si chiama la giornalista protagonista di Sex and the City?|Carrie|Samantha|Charlotte|Miranda
2|Quale attrice è la protagonista di Malèna di Tornatore?|Monica Bellucci|Sabrina Ferilli|Maria Grazia Cucinotta|Sophia Loren
2|In quale animale è il maschio a portare avanti la gravidanza?|Il cavalluccio marino|Il pinguino|Il canguro|Il cigno
2|Quale dea greca dell'amore tradiva il marito Efesto con Ares?|Afrodite|Atena|Era|Artemide
3|Quale artista del burlesque è famosa per il bagno in una coppa di champagne gigante?|Dita Von Teese|Josephine Baker|Bettie Page|Mata Hari
2|Quale spia e ballerina fu fucilata in Francia nel 1917?|Mata Hari|Lola Montez|Coco Chanel|Isadora Duncan`
];

// vero o falso: [affermazione, è vera?, spiegazione]
const VERO_FALSO = [
['I pipistrelli sono uccelli.', 0, 'Sono mammiferi.'],
['Il pomodoro è arrivato in Europa dalle Americhe.', 1, 'Arrivò nel Cinquecento.'],
['Venere è il pianeta più caldo del sistema solare.', 1, 'Merito, o colpa, del suo effetto serra.'],
['La Torre Eiffel si trova a Lione.', 0, 'È a Parigi.'],
['San Marino è una repubblica.', 1, 'Una delle più antiche del mondo.'],
['Gli struzzi nascondono la testa sotto la sabbia quando hanno paura.', 0, 'È una leggenda: abbassano la testa o scappano.'],
['Il miele ben conservato può durare moltissimi anni.', 1, 'Ha poca acqua ed è acido: i batteri non ci vivono.'],
['Napoleone nacque in Corsica.', 1, 'Ad Ajaccio, nel 1769.'],
['Gli squali sono mammiferi.', 0, 'Sono pesci.'],
['La Sicilia è l\'isola più grande del Mediterraneo.', 1, 'Seconda è la Sardegna.'],
['I pinguini vivono al Polo Nord.', 0, 'Vivono nell\'emisfero sud.'],
['Leonardo da Vinci era mancino.', 1, 'E scriveva spesso da destra a sinistra.'],
['Il sole gira intorno alla Terra.', 0, 'È la Terra che gira intorno al Sole.'],
['Le banane contengono potassio.', 1, 'Per questo piacciono agli sportivi.'],
['Giulio Cesare fu il primo imperatore romano.', 0, 'Il primo fu Augusto.'],
['Un gruppo di lupi si chiama branco.', 1, 'E uno di pesci, banco.'],
['Il cavallo dorme sempre e solo sdraiato.', 0, 'Può sonnecchiare in piedi.'],
['L\'Etna è un vulcano attivo.', 1, 'È tra i più attivi d\'Europa.'],
['Gli scacchi si giocano su 64 caselle.', 1, 'Otto per otto.'],
['Il violino ha sei corde.', 0, 'Ne ha quattro.'],
['Beethoven compose musica anche da sordo.', 1, 'La Nona Sinfonia, per esempio.'],
['In Brasile si parla soprattutto spagnolo.', 0, 'Si parla portoghese.'],
['Il cuore umano ha quattro cavità.', 1, 'Due atri e due ventricoli.'],
['La Mole Antonelliana si trova a Milano.', 0, 'È a Torino.'],
['Le lumache hanno le gambe.', 0, 'Strisciano su un unico piede muscoloso.'],
['Il fulmine arriva prima del tuono.', 1, 'La luce viaggia molto più veloce del suono.'],
['Una partita di calcio dura 80 minuti, recupero escluso.', 0, 'Dura 90 minuti.'],
['Il Nilo sfocia nel Mediterraneo.', 1, 'Con un grande delta, in Egitto.'],
['Gli esseri umani hanno 28 paia di cromosomi.', 0, 'Ne hanno 23 paia.'],
['Il Molise era unito all\'Abruzzo fino agli anni Sessanta.', 1, 'La separazione è del 1963.'],
['Il Monte Rosa si trova in Appennino.', 0, 'È sulle Alpi, tra Italia e Svizzera.'],
['Su Venere un giorno dura più di un anno.', 1, 'Ruota su sé stesso più lentamente di quanto giri intorno al Sole.'],
['La Grande Muraglia si vede bene a occhio nudo dalla Luna.', 0, 'È una leggenda molto diffusa.'],
['Cleopatra visse più vicina allo sbarco sulla Luna che alla costruzione della Piramide di Cheope.', 1, 'La piramide è più antica di circa 2.500 anni.'],
['La banana, per i botanici, è una bacca.', 1, 'La fragola invece no.'],
['Mozart nacque a Vienna.', 0, 'Nacque a Salisburgo, nel 1756.'],
['Il cuore di un gamberetto si trova nella zona della testa.', 1, 'Più precisamente nel cefalotorace.'],
['Il Canada confina con un solo stato via terra.', 0, 'Dal 2022 confina anche con la Danimarca, sull\'isola di Hans.'],
['Il Monte Bianco è la cima più alta delle Alpi.', 1, 'Supera i 4.800 metri.']
];
