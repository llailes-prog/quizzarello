// Terza raccolta. Stessi formati delle altre.
const righeIn = (dest, testo) => dest.push(...testo.split('\n').map(r => { const [e, q, ...o] = r.split('|'); return { e: +e, q, o }; }));
righeIn(PERSONALI, `1|Che cosa fa {n} con l'ultima fetta di torta?|La prende subito|La offre, sperando in un no|La divide in parti microscopiche|Di notte sparisce, chissà come
1|Come si comporta {n} davanti al buffet?|Assaggia tutto|Cerca solo i dolci|Fa tre giri e lo nega|Prende poco e ruba agli altri
1|Che cosa fa {n} con le istruzioni?|Le legge tutte|Guarda solo le figure|Le usa quando è troppo tardi|Le butta con la scatola
1|Qual è la colonna sonora della vita di {n}?|Una canzone allegra|Una ballata strappalacrime|Una marcia trionfale|La musichetta dell'attesa
1|Che cosa dice {n} appena vede i regali?|Non dovevate!|Qual è il mio?|C'è lo scontrino?|Niente: sta già scartando
1|Come scarta i regali {n}?|Strappa tutto in due secondi|Con calma, per salvare la carta|Prima li scuote|Indovina prima di aprire
1|Quale piatto delle feste non può mancare per {n}?|Il primo della tradizione|Gli antipasti|L'arrosto|Il dolce, anzi due
1|Dopo il pranzo di Natale {n}...|Crolla sul divano|Propone una passeggiata|Tira fuori i giochi|Chiede che cosa c'è per cena
1|Alla tombola {n}...|Vuole sempre il cartellone|Dimentica di segnare i numeri|Grida ambo per sbaglio|Compra cartelle come un investimento
1|Quale invenzione servirebbe a {n}?|Il teletrasporto|Un robot per le faccende|Il traduttore per animali|Un trova chiavi automatico
1|Che cosa fa {n} davanti a un cartello con scritto Non toccare?|Tocca subito|Controlla se qualcuno guarda|Rispetta la regola|Chiede perché
1|Come racconta una barzelletta {n}?|Benissimo|Ride prima della fine|Dimentica il finale|La spiega
1|Che cosa fa {n} se il cameriere sbaglia il piatto?|Lo mangia lo stesso|Lo fa notare con gentilezza|Fa finta di nulla e ne parla per mesi|Scambia il piatto con qualcuno
1|Quale sport vincerebbe {n} alle Olimpiadi della famiglia?|Lancio del telecomando|Maratona di serie|Salto della faccenda|Sollevamento forchetta
1|Che cosa scriverebbe {n} su un biscotto della fortuna?|Mangiane un altro|Andrà tutto bene|Dormici sopra|Te l'avevo detto
1|Come reagisce {n} a un film dell'orrore?|Copre gli occhi|Ride|Urla prima di tutti|Esce a prendere da bere e non torna
1|Che cosa fa {n} in ascensore con uno sconosciuto?|Parla del tempo|Fissa il telefono|Sorride e basta|Conta i piani
1|Che voto dà {n} al proprio senso dell'orientamento?|Dieci: sembra una bussola|Sette|Quattro|Dipende dal navigatore
1|Quale fila sceglie {n} alla cassa?|Sempre la più lenta|La più corta|Cambia tre volte|Manda avanti qualcun altro
1|Che cosa fa {n} con un cruciverba?|Lo finisce|Fa solo le facili|Guarda le soluzioni|Disegna i baffi alla foto
1|Quale elemento sarebbe {n}?|Fuoco|Acqua|Aria|Terra
1|Se {n} fosse un mezzo di trasporto, quale sarebbe?|Una vecchia bicicletta|Una fuoriserie|Un trattore|Un'astronave
1|Se {n} fosse un dolce, quale sarebbe?|Tiramisù|Torta di mele|Panettone|Un gelato con troppi gusti
1|Quale stagione rappresenta {n}?|Primavera|Estate|Autunno|Inverno
1|Che cosa fa {n} quando qualcuno starnutisce?|Dice salute|Fa un salto|Si allontana di tre metri|Starnutisce anche
1|Qual è il segreto di {n} per stare di buon umore?|Mangiare bene|Dormire|Stare in compagnia|Restare in pace
1|Che cosa fa {n} in spiaggia?|Dorme|Costruisce castelli|Non esce più dall'acqua|Si lamenta della sabbia
1|Con la neve {n}...|Lancia la prima palla|Fa il pupazzo|Guarda dalla finestra|Cade dopo due passi
1|Quale di questi premi meriterebbe {n}?|Miglior sorriso|Miglior scusa|Miglior appetito|Miglior pisolino
1|Che cosa fa {n} se un bambino chiede da dove viene la pioggia?|Lo spiega bene|Inventa una storia|Cerca su internet|Dice di chiedere a qualcun altro
1|Come sceglie un film {n}?|Dopo un'ora di ricerca|Rivede sempre gli stessi|Lascia decidere agli altri|Guarda solo la copertina
1|Che cosa fa {n} durante la pubblicità?|Va in cucina|La commenta|La canta|Cambia canale e perde il programma
1|Quale mestiere d'altri tempi farebbe {n}?|Il pirata|Il cantastorie|L'alchimista|L'oste
1|Con una macchina del tempo {n} cambierebbe...|Un taglio di capelli|Un acquisto|Una risposta mai data|Niente, va bene così
1|Che cosa pensa {n} dei selfie?|Mai abbastanza|Solo dal lato buono|Occhi sempre chiusi|Scappa appena vede il telefono
1|Quale emoji rappresenta meglio {n}?|Quella che ride alle lacrime|Il cuore|Quella con gli occhi al cielo|La fetta di pizza
1|Se {n} avesse un pappagallo, che cosa ripeterebbe?|Ho fame|Un attimo!|Chi ha preso le mie cose?|Che bella giornata!
1|Quanto dura la pazienza di {n} in coda?|Infinita|Dieci minuti|Tre secondi|Dipende da chi c'è davanti
1|Come saluta {n} quando va via da una cena?|In due secondi|Con un'ora di chiacchiere sulla porta|Sparisce in silenzio|Con gli avanzi in mano
1|Che cosa fa {n} quando ha ragione?|Lo ricorda per anni|Sorride e tace|Fa un piccolo ballo|Chiede di metterlo per iscritto
1|E quando ha torto {n}?|Lo ammette|Cambia argomento|Dice che era uno scherzo|Non è mai successo
1|Quale odore ama di più {n}?|Caffè|Pane appena sfornato|Pioggia sull'erba|Libri nuovi
1|Quale oggetto di scena userebbe {n} in teatro?|Una spada|Un mantello|Un cappello enorme|Un piatto di pasta vero
1|In una squadra di supereroi {n} sarebbe...|Il capo|Il genio|Chi fa ridere|Chi porta i panini
1|Che cosa fa {n} se vince a questo quiz?|Festeggia per ore|Resta umile, per finta|Chiede la foto|Vuole subito la rivincita
1|Dove metterebbe {n} una statua di sé?|In piazza|In cucina|In giardino, per i piccioni|Da nessuna parte, che vergogna
1|Quale record potrebbe battere {n}?|Più caffè in un giorno|Più ore di sonno|Più parole al minuto|Più calzini spaiati
1|Come porta le borse della spesa {n}?|Tutte in un viaggio, a costo delle dita|Una alla volta|Chiede aiuto|Trova un'altra cosa da fare
1|Che cosa fa {n} con le briciole?|Le raccoglie|Le nasconde sotto il piatto|Le fa cadere e guarda altrove|Quali briciole?
1|Quale canale TV sarebbe {n}?|Cucina, giorno e notte|Notizie in diretta|Cartoni|Televendite
2|Che cosa fa {n} quando arriva una bolletta?|La paga subito|La mette sotto una calamita|Cerca un colpevole|Spegne tutte le luci
2|Quale scusa usa {n} per un ritardo?|Il traffico|Non trovavo le chiavi|Pensavo fosse alle nove|Nessuna: arriva come se nulla fosse
2|Che cosa fa {n} in palestra?|Si allena davvero|Paga e non va|Fa le foto|Trova il bar
2|Come riceve {n} gli ospiti inattesi?|Con gioia|Finge di non essere in casa|Nasconde tutto in un armadio|In pigiama, con orgoglio
2|Quale litigio inutile vincerebbe {n}?|Finestra aperta o chiusa|Come si carica la lavastoviglie|La strada più breve|La temperatura del termosifone
2|Che cosa farebbe {n} con una settimana di ferie improvvisa?|Partenza in un'ora|Divano a oltranza|Tutti i lavori rimandati|Metà del tempo a decidere
2|Che tipo di collega è {n}?|Chi porta i dolci|Chi sa sempre tutto di tutti|Chi risolve i problemi|Chi è sempre in pausa
2|Quale mania ha {n} in cucina?|Sale a occhio, troppo|Pulire mentre cucina|Usare tutte le pentole|Assaggiare fino a finire il piatto
2|Come parla {n} dopo mezzanotte?|Di filosofia|Di cibo|Solo a monosillabi|Dorme da ore
2|Che cosa fa {n} nella chat di famiglia?|Manda buongiorno con i fiori|Legge e non risponde|Sbaglia chat|Manda audio di cinque minuti
2|Che cosa pensa {n} dei saldi?|Una missione|Una trappola|Compra e poi restituisce|Quali saldi? Compra tutto l'anno
2|Quale frase dice {n} al ristorante?|Prendo quello che prendi tu|Assaggio solo un po' del tuo|Facciamo un dolce in due?|Offro io, la prossima volta
3|Come bacia {n}, secondo {n}?|Da film|Con dolcezza|Con entusiasmo|Servono altre prove
3|Quale canzone metterebbe {n} per creare atmosfera?|Un lento anni Ottanta|Un ritmo latino|Un jazz soffuso|Una a caso, sbagliando playlist
3|Che cosa trova irresistibile {n}?|La voce|Il profumo|Le mani|La sicurezza
3|Come flirta {n} per messaggio?|Con battute|Con emoji ambigue|Con risposte dopo ore, apposta|Con foto del cibo
3|Che cosa farebbe {n} con un massaggio in regalo?|Lo usa subito|Lo ricambia|Si addormenta dopo un minuto|Ride per il solletico
3|Quale travestimento sceglierebbe {n} per una serata piccante?|Pompiere|Vampiro|Agente segreto|Babbo Natale, siamo in tema
3|Dove preferisce le coccole {n}?|Sul divano|A letto fino a tardi|In cucina|Sotto le stelle
3|Quanto ci mette {n} a capire che qualcuno ci prova?|Un secondo|Una serata|Un anno|Lo scoprirà stasera
3|Dopo una serata romantica {n}...|Scrive subito|Aspetta tre giorni|Racconta tutto agli amici|Si addormenta felice
3|Che cosa non confesserebbe mai {n}?|Il numero degli ex|Una cotta segreta|Un messaggio imbarazzante|Di avere già spiato un profilo
3|Quale regola infrangerebbe {n} per un bacio?|La dieta|L'orario|La dignità|Tutte
3|Quale biancheria c'è nel cassetto di {n}?|Comoda e basta|Elegante per le occasioni|Con le renne|Un museo di epoche diverse`);
TRA_VOI.push(...`1|ha il sorriso più bello
1|sarebbe la spia perfetta
1|vincerebbe una gara di torte
1|cadrebbe per prima sulla pista di ghiaccio
1|parlerebbe con gli animali
1|troverebbe il tesoro dei pirati
1|farebbe il miglior discorso a un matrimonio
1|saprebbe aggiustare qualsiasi cosa
1|sarebbe la voce perfetta per un cartone
1|andrebbe a vivere nello spazio
1|farebbe la foto più bella
1|sceglie i regali migliori
1|conosce più canzoni a memoria
1|vincerebbe un campionato di videogiochi
1|sarebbe un ottimo Babbo Natale
1|sarebbe la Befana più simpatica
1|farebbe ridere anche una statua
1|mangerebbe un panettone intero
1|resterebbe più a lungo senza parlare
1|scapperebbe per prima da un film dell'orrore
1|inventerebbe una lingua nuova
1|vincerebbe a braccio di ferro
1|è la persona su cui contare sempre
1|farebbe la capanna più bella nel bosco
1|si commuoverebbe per un cucciolo
1|direbbe la verità anche sotto tortura del solletico
1|ha più pazienza con i puzzle
1|diventerebbe famosa per un ballo
1|riuscirebbe a dormire ovunque
1|farebbe la domanda più strana a uno scienziato
2|riciclerebbe un regalo ricevuto da qualcuno in questa stanza
2|direbbe che bello! davanti a un regalo orribile
2|controlla il conto del ristorante tre volte
2|sparisce quando è ora di lavare i piatti
2|ha più scarpe di quante ne servano
2|manda gli audio più lunghi
2|farebbe finta di dormire per non rispondere
2|inizia una dieta ogni lunedì
2|arriverebbe tardi anche al proprio compleanno
2|litigherebbe con un assistente vocale
2|toglierebbe il saluto per una partita a carte
2|metterebbe l'ananas sulla pizza senza vergogna
2|si vanterebbe per un mese di aver vinto stasera
2|direbbe un segreto entro cinque minuti
2|comprerebbe casa solo per la cucina
2|sbaglierebbe il nome di qualcuno a questo tavolo
2|si crede più giovane di quanto dica la carta d'identità
2|terrebbe il termosifone acceso ad agosto
2|risponderebbe male a un vigile
2|chiederebbe lo sconto anche in farmacia
2|ha il cassetto più misterioso
2|si perderebbe la prenotazione delle vacanze
2|vince sempre le discussioni per sfinimento
2|farebbe amicizia con tutta la fila alle poste
2|finirebbe su tutti i giornali per una figuraccia
3|manderebbe un messaggio piccante alla persona sbagliata
3|andrebbe a una spiaggia per nudisti
3|ha dato il primo bacio più imbarazzante
3|farebbe innamorare un bagnino
3|poserebbe per un calendario
3|farebbe la mossa giusta al primo appuntamento
3|ha rubato più cuori
3|finirebbe a ballare in un locale fino all'alba
3|direbbe una bugia per un appuntamento
3|ha la battuta a doppio senso sempre pronta
3|aspetta tutto l'anno il bacio sotto il vischio
3|perderebbe apposta a strip poker
3|ha la collezione di ex più interessante
3|si spoglierebbe per una scommessa
3|avrebbe un flirt con una persona famosa`.split('\n').map(r => { const [e, ...q] = r.split('|'); return { e: +e, q: 'Chi tra voi ' + q.join('|') + '?' }; }));
const DOMANDE_ANCORA = {
6: `1|Che cosa si appende al camino per i dolci della Befana?|Una calza|Un cappello|Un guanto|Una sciarpa
1|Quale animale traina la slitta di Babbo Natale?|La renna|Il cavallo|Il lupo|L'orso
1|Sotto quale pianta ci si bacia, secondo la tradizione?|Il vischio|Il pino|L'edera|Il cipresso
1|Quale pianta con le foglie rosse si regala a Natale?|La stella di Natale|Il geranio|Il tulipano|La primula
1|Quanti numeri ci sono nel gioco della tombola?|90|75|100|60
1|Di che cosa è fatto il naso classico del pupazzo di neve?|Una carota|Un peperone|Una patata|Un bottone
1|Quali animali scaldano Gesù nella grotta del presepe?|Il bue e l'asino|La pecora e il cane|Il cammello e il cavallo|Il gatto e la mucca
2|Quanti sono i numeri su ogni cartella della tombola italiana?|15|10|12|20
2|In quale regione finlandese si trova il villaggio di Babbo Natale?|Lapponia|Carelia|Savonia|Botnia
2|Nella smorfia napoletana che cosa indica il 90?|La paura|La mano|Il morto che parla|Il Natale
2|Nella smorfia napoletana che cosa indica il 77?|Le gambe delle donne|L'acqua|La fortuna|Il sangue
2|Quale spezia dà il nome ai biscotti a forma di omino?|Zenzero|Cannella|Zafferano|Anice
2|Quanti acini d'uva si mangiano in Spagna allo scoccare di Capodanno?|12|7|10|24
2|Con quale festa finisce, secondo il proverbio, il periodo natalizio?|L'Epifania|Santo Stefano|Capodanno|San Silvestro
2|Quale santo si ricorda il 31 dicembre?|San Silvestro|Santo Stefano|San Nicola|Sant'Antonio
2|In Una poltrona per due, quale attore recita con Eddie Murphy?|Dan Aykroyd|Bill Murray|Tom Hanks|Steve Martin
2|Quale animale non troverai mai libero in Lapponia?|Il pinguino|La renna|La volpe|L'alce
2|Quale dolce a forma di tronco è tipico del Natale francese?|Bûche de Noël|Crêpe|Macaron|Tarte tatin
3|Quale paese celebra Santa Lucia con ragazze che portano corone di candele?|Svezia|Grecia|Portogallo|Irlanda
3|Come si chiama il dolce natalizio tedesco con uvetta e zucchero a velo?|Stollen|Strudel|Brezel|Sachertorte
2|In quale città si trova il grande albero del Rockefeller Center?|New York|Chicago|Boston|Londra
3|Quale regista ha diretto La vita è meravigliosa?|Frank Capra|Billy Wilder|John Ford|Alfred Hitchcock
3|Quale isola nell'oceano Indiano porta il nome del Natale?|Christmas Island|Île Noël|Santa Island|Boxing Island
3|Chi ha scritto la commedia Natale in casa Cupiello?|Eduardo De Filippo|Luigi Pirandello|Dario Fo|Carlo Goldoni
3|Di quale regione è tipico il pandolce?|Liguria|Sicilia|Lazio|Molise
3|In Die Hard, in quale periodo dell'anno si svolge la storia?|La vigilia di Natale|Halloween|Capodanno|Il Ringraziamento`,
8: `2|Quale dea romana corrisponde ad Afrodite?|Venere|Minerva|Giunone|Diana
2|Quale figlio alato di Venere scocca frecce d'amore?|Cupido|Mercurio|Vulcano|Bacco
2|Quale quartiere di Amsterdam è noto per le vetrine?|Il quartiere a luci rosse|Il quartiere latino|Soho|Pigalle
2|Con quale attore balla abbracciata Jennifer Grey in Dirty Dancing?|Patrick Swayze|Richard Gere|Tom Cruise|Kevin Bacon
2|In Ghost, quale oggetto lavorano insieme nella scena sensuale?|Un vaso di argilla|Una torta|Un quadro|Una chitarra
2|Quale attrice recita la parte di Vivian in Pretty Woman?|Julia Roberts|Demi Moore|Meg Ryan|Sandra Bullock
2|In quale film Marilyn Monroe ha la gonna bianca sollevata dall'aria?|Quando la moglie è in vacanza|A qualcuno piace caldo|Gli uomini preferiscono le bionde|Niagara
2|In quale film Meg Ryan finge un orgasmo al ristorante?|Harry, ti presento Sally...|C'è posta per te|Insonnia d'amore|French Kiss
2|Come si chiama il protagonista di Cinquanta sfumature?|Christian Grey|Edward Cullen|Mister Big|Don Draper
2|Quale frutto offrì il serpente a Eva, secondo la tradizione popolare?|Una mela|Una pera|Un fico|Una ciliegia
2|Quale fiore rosso è simbolo della passione?|La rosa|Il girasole|La margherita|Il giglio
2|Quale regista italiano ha firmato La chiave?|Tinto Brass|Pupi Avati|Ettore Scola|Dino Risi
2|Quale attrice è la protagonista de La chiave di Tinto Brass?|Stefania Sandrelli|Sophia Loren|Claudia Cardinale|Ornella Muti
2|Quale attrice emerge dal mare con un bikini bianco nel primo film di James Bond?|Ursula Andress|Sophia Loren|Brigitte Bardot|Raquel Welch
2|Chi è il cantante di Sexual Healing?|Marvin Gaye|Barry White|Stevie Wonder|Prince
2|Quale danza nata a Buenos Aires era considerata scandalosa?|Il tango|Il valzer|La polka|Il flamenco
2|Quale attore interpreta il gigolò in American Gigolo?|Richard Gere|Al Pacino|Mel Gibson|John Travolta
3|Quale imperatrice romana ha fama di grande seduttrice, moglie di Claudio?|Messalina|Livia|Poppea|Agrippina maggiore
3|In quale città antica si visita ancora il Lupanare?|Pompei|Paestum|Ostia|Selinunte
3|Chi ha scritto L'amante di Lady Chatterley?|D. H. Lawrence|Oscar Wilde|James Joyce|Henry James
3|Chi ha scritto L'arte di amare nell'antica Roma?|Ovidio|Virgilio|Seneca|Cicerone
3|Da quale scrittore prende il nome il sadismo?|Il marchese de Sade|Sacher-Masoch|Casanova|Voltaire
3|Da quale scrittore prende il nome il masochismo?|Sacher-Masoch|Il marchese de Sade|Baudelaire|Balzac
3|Chi ha dipinto La maja desnuda?|Francisco Goya|Diego Velázquez|Pablo Picasso|El Greco
3|Come si chiamavano le colte cortigiane dell'antica Grecia?|Etere|Vestali|Baccanti|Sibille
3|Quale re di Francia ebbe come favorita Madame de Pompadour?|Luigi XV|Luigi XIV|Luigi XVI|Francesco I`
};
for (const c in DOMANDE_ANCORA) DOMANDE_PIU[c] = (DOMANDE_PIU[c] ? DOMANDE_PIU[c] + '\n' : '') + DOMANDE_ANCORA[c];
