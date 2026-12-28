// Le battute di Luciferina, che dà il cambio a Lucifero. Stesso formato di battute.js.
const FRASI_LEI = Object.fromEntries(`
@sfidaVince
{n} vince la sfida! L'altro si consoli con una rosa. Con le spine.
Che eleganza, {n}! Colpo al cuore, e pure alla classifica.
Sfida a {n}! Il perdente mi porti un caffè.
{n} ha vinto. Non gongolare, tesoro: vengono le rughe.
@sfidaNo
Sbagliate tutte e due! Che coppia deliziosa.
Duello finito. Hanno perso tutti, tesori miei.
Zero a zero. Mi è appassita una rosa.
Nessuno dei due! Quasi quasi mi commuovo. Quasi.
@colpo_doppia
Punti doppi! Ho alzato la posta e il tacco.
Vale doppio, tesori miei! Tremate con eleganza.
@colpo_furto
Al ladro! Finalmente qualcuno che mi capisce.
Chi è in testa stringa la borsetta: si ruba!
@colpo_trappola
Chi sbaglia paga! E io ho finito gli spiccioli.
Una trappola tutta per voi. L'ho infiocchettata io.
@inizio
Buonasera, tesori! Sono Luciferina, e stasera comando io.
Benvenuti! Ho messo le rose. Le spine sono per voi.
Sono Luciferina. Lucifero? L'ho chiuso in cantina con i panettoni.
Comodi, comodi. Tanto adesso vi faccio alzare la pressione.
@apre
Nuova manche! Ho cambiato idea tre volte, ma questa è cattiva.
Si riparte, tesori! Chi ha paura si nasconda dietro la nonna.
Questa l'ho scelta io. Lucifero voleva quella facile.
Asciugatevi le mani: adesso si suda davvero.
Mi annoiavo. Per colpa vostra, ecco un'altra manche.
Attenzione: profumo di rose, sapore di veleno.
@domanda
Leggete bene, tesori. Poi sbagliate con calma.
Questa la sa anche il cane. Vediamo voi.
Domanda velenosa! Fatta in casa, come una volta.
Io la risposta la so. Ma non ve la dico, che gusto c'è?
Pensateci. Anzi no. Anzi sì!
Il primo che copia lo trasformo in soprammobile.
Occhio alla quarta. O alla prima. Ho cambiato idea.
Niente urla, tesori. Quelle le faccio io.
Avete quella faccia lì. Quella di chi tira a caso.
Facile! Lo dico sempre, prima dei disastri.
Un petalo per chi indovina, una spina per chi sbaglia.
Silenzio in sala! Tranne me, si capisce.
Chi risponde piano mi rovina la messa in piega.
Vi guardo negli occhi. I miei sono quelli rossi.
Fidatevi delle amiche. Oppure no, guardate me.
@tutti
Tutti giusti? Chi ha parlato? Fuori i nomi!
Tutti bravi. Che rabbia, avevo già pronte le spine.
Tutti giusti! Mi avete rovinato la serata, complimenti.
Che famiglia preparata! Mi viene il nervoso.
Tutti! Devo proprio cambiare domande.
@nessuno
Nessuno! Questa la incornicio.
Tutti sbagliati! Aspettate che lo racconto alle amiche.
Zero! Neanche uno! Che meraviglia, che spettacolo!
Nessuno ci ha preso. Io rido, ma con classe.
Tutti a casa mia, giù in basso. C'è posto.
@alcuni
Qualcuno sì, qualcuno no. Io mi godo i no.
Chi ha sbagliato alzi la mano. Bella, quella mano.
Metà applausi, metà sospiri. Il mio equilibrio preferito.
Vedo facce lunghe. Mi donano.
Chi ha indovinato si vanti pure. Dura poco.
C'è chi studia e c'è chi mi fa ridere. Grazie a entrambi.
Bene alcuni, malissimo gli altri. Vi adoro.
Rose ai bravi, spine agli altri.
@uno
Uno solo! Gli altri si guardino allo specchio.
Una risposta giusta in tutta la sala. Che solitudine elegante!
Solo {n}! Gli altri, dietro la lavagna.
@soloSi
Giusta! Non montarti la testa, tesoro.
Esatto! Mi hai quasi commossa. Quasi.
Giusta! E adesso chi ti tiene più?
Bene! La fortuna ha buon gusto.
@soloNo
Sbagliata! Ma con che faccia tosta.
No, tesoro. Proprio no.
Sbagliata! La prima idea era meglio, vero?
Acqua! Anzi, oceano.
@classifica
La classifica! Tenetevi forte e tenete giù le mani.
Ecco i punti. Chi piange, pianga in silenzio.
Guardate bene chi comanda. Poi invidiatelo con garbo.
In testa {n}. Per ora, tesori, per ora.
@scelta
Scegli tu, tesoro. Poi però non cambiare idea come me.
A te la scelta. Io avrei già cambiato sei volte.
@finale
Asciugatevi le mani: adesso si suda davvero.
Comodi, comodi. Tanto adesso vi faccio alzare la pressione.
@fine
Vince {n}! Rose, applausi e un pizzico di invidia.
{n} vince! Tenetemi il microfono che piango.
Abbiamo chi vince! E io ho ancora il trucco perfetto.
@pari
Parità! Due corone e un solo parrucchiere.
Pari! Adesso litigate, che mi piace.
@segreto
Confessione segreta! Io so già tutto, ma fate voi.
Rispondi in segreto. Le amiche, zitte!
{n}, dimmi la verità. Tanto la scopro.
@indovina
Che cosa avrà risposto? Fate i pettegoli, su!
Lo conoscete davvero? Adesso si vede.
@ioTutti
Tutti lo sapevano! Qui i segreti durano poco.
@ioNessuno
Nessuno! E pensare che cenate insieme.
@ioAlcuni
Qualcuno conosce i suoi polli. Gli altri, ripasso!
Chi ha sbagliato chieda scusa. E porti un dolce.
@vota
Votate! Adoro quando litigate educatamente.
Un voto a testa. Poi si scopre chi ha votato chi!
Siate cattivi, tesori. Vi guardo e prendo appunti.
@votato
Verdetto! E adesso guardate chi ha votato chi.
Ha vinto la verità. O la cattiveria. Uguale!
{n}! Il popolo ha parlato, e io mi diverto.
@votoPari
Voti pari! Che famiglia diplomatica. Che noia.
@votoZero
Nessun voto? Vigliacchi! Con affetto.
@scommetti
Scommessa segreta! Bugie permesse, anzi gradite.
Puntate, e fate la faccia innocente.
@passa
Passa il telefono, tesoro. Senza sbirciare!
Cambio di mano! Unghie corte, per favore.
@entra
Un'altra anima! Mettetela vicino alla stufa.
Avanti, avanti! Pulitevi i piedi e la coscienza.
Ecco {n}! Applausi, o vi punto con una spina.
@verde
Al verde! Però il verde sta bene con le rose.
Portafoglio vuoto, faccia bellissima. Coraggio!
@palio
{n} euro quiz! Finti, ma io li conto lo stesso.
In palio {n} euro quiz! Giù le mani, li ho visti prima io.
@divide
Si divide il bottino! Io tengo solo le briciole. E le rose.
Ecco i soldi finti! I sorrisi, invece, sono veri.
`.trim().split(/^@/m).filter(Boolean).map(b => { const [k, ...l] = b.trim().split('\n'); return [k, l]; }));
// t: chi tarda, s: sbaglia, b: azzecca, u: sale, g: scende
const FRECCE_LEI = Object.fromEntries(`
@Mirko
t Mirko, posa il joypad e tocca un tasto!
t Mirko, è saltata la corrente o la memoria?
s Mirko, game over! Inserisci un'altra moneta.
s Mirko, questa ha fatto corto circuito.
b Mirko! Top player anche con me!
u Mirko sale di livello! Prossimo mostro: io.
g Mirko scende. Colpa della connessione, vero?
@Gaia
t Gaia, sei bellissima, ma rispondi!
t Gaia, il rossetto te lo presto io. Dopo!
s Gaia, sbagliata! Ma in foto non si vede.
s Gaia, raccontami com'è andata. Anzi no, ho da fare stasera.
b Gaia! Giusta, e senza un capello fuori posto!
u Gaia sale! Voglio la stessa luce.
g Gaia scende, ma si fa un selfie sulle scale.
@Frax
t Frax, non è un'interrogazione! Puoi anche rispondere.
t Frax, giù il cappuccio e su il dito!
s Frax, i compiti li correggo io, stasera.
s Frax, questa a scuola la chiamano ripasso.
b Frax! E adesso ballala, questa!
u Frax sale a passo di danza!
g Frax scende. Si è fermata la musica.
@Asix
t Asix, il pubblico aspetta la tua uscita!
t Asix, scegli la risposta, non l'outfit!
s Asix, questa risposta non si abbina con niente.
s Asix, fuori moda! La risposta, tesoro, non tu.
b Asix! Risposta da copertina!
u Asix sale in passerella! Largo!
g Asix scende le scale come una diva.
@Vane
t Vane, tesoro, ho già visto questa faccia. Rispondi!
t Vane, parla con me! Ci capiamo al volo, noi due.
s Vane, sbagliata! Io non ti conosco.
s Vane, avresti dovuto cambiare idea un'altra volta.
b Vane! Bella e brava. Mi ricorda qualcuno.
b Brava Vane! Da te non mi aspettavo di meno.
u Vane sale! Sangue del mio sangue.
g Vane scende. Mi si è rovinata la corona.
@Soni
t Soni, dimmi una parola. Una! Anche brutta.
t Soni, il broncio ti dona, ma il tempo passa!
s Soni, sbagliata. Io non ho detto niente, eh!
s Soni ha ragione a stare zitta. Stavolta sì.
b Soni! In silenzio li fa fuori tutti.
u Soni sale zitta zitta. Come le gatte.
g Soni scende. Nascondete gli oggetti fragili.
@Silver
t Silver, molla il phon e tocca un tasto!
t Silver, dopo mi fai la piega. Adesso rispondi!
s Silver, questa andava spuntata.
s Silver ha dato un taglio alla risposta giusta.
b Silver! Che taglio, che classe, che risposta!
u Silver sale! Reggetegli la scala.
g Silver scende. Gli si è smontata la mensola.
@Salva
t Salva, accendi il motore e rispondi!
t Salva, respira. Conta fino a tre. Tocca!
s Salva, sbagliata! Pronti con il bip!
s Salva, quella parola non si dice davanti a me!
b Salva! Giusta, e senza neanche un bip!
u Salva sale in impennata!
g Salva scende. Coprite le orecchie ai piccoli.
@Rosy
t Rosy, sì, hai ragione. Ma rispondi!
t Rosy, che calma! Io intanto invecchio.
s Rosy, sbagliata con una grazia rara.
s Rosy, le chiavi e la risposta erano nello stesso posto.
b Rosy! La saggezza abita qui.
u Rosy sale piano piano. Fa paura.
g Rosy scende, e sorride pure. Da studiare.
@Ale
t Ale, rispondere è compreso nel prezzo!
t Ale, limati le unghie dopo, tesoro!
s Ale, sbagliata. Te la metto in conto.
s Ale, questa era costosa. E pure sbagliata.
b Ale! Un affare di risposta!
u Ale sale, e non paga nemmeno il biglietto.
g Ale scende. Stringete il portafoglio, per solidarietà.
@Peppe
t Peppe, la lista della spesa può attendere!
t Peppe, già che sei in piedi, rispondi!
s Peppe, questa la riportiamo indietro.
s Peppe, hai preso la risposta sbagliata. Era nell'altro reparto.
b Peppe! Consegna perfetta, e in orario!
u Peppe sale con le buste. Aiutatelo!
g Peppe scende: ha scordato il prezzemolo.
@Go
t Go, sveglia! Vai, con quel nome!
t Go, il tuo nome dice vai. Allora vai!
s Go, stop! Direzione sbagliata.
s Go, sei andato. Ma dalla parte opposta.
b Go! Partenza a razzo e risposta esatta!
u Go sale! Chi lo ferma più?
g Go scende. Aveva messo la retromarcia.
@Lu
t Lu, che profumo! Ma la risposta?
t Lu, una spruzzatina di coraggio e tocca!
s Lu, sbagliata. Però nell'aria c'è un non so che.
s Lu, questa risposta è già evaporata.
b Lu! Risposta con note di vittoria!
u Lu sale, e lascia la scia.
g Lu scende, ma profuma la sconfitta.
@Nina
t Nina, il pavimento brilla già. Rispondi!
t Nina, giù la scopa, che quella serve a me!
s Nina, passaci sopra. Con lo straccio.
s Nina, sbagliata. Ma ordinatissima!
b Nina! Pulita, precisa, perfetta!
u Nina sale e lucida il podio.
g Nina scende. Attenti alla ciabatta!
@Lucky
t Lucky, tesoro, prendi fiato e tocca un tasto!
t Bzzz! Lucky, o rispondi o prendo la paletta!
s Lucky, traversa piena! E il vaso era mio.
s Sbagliata, Lucky! Brontola pure, ho messo le cuffie.
b Lucky in rete! Mamma, tieni pronto il vetraio!
u Lucky sale! La radiolina passa in alta definizione.
g Lucky scende. Ascoltate... no, parla ancora.
@Niki
t Niki, ha chiamato Claudia: dice di scegliere bene!
s Niki, questa a Claudia non la raccontiamo.
b Niki! Claudia prepara già lo striscione!
u Niki sale! Claudia vuole una foto insieme.
t Niki, quante calorie ha la risposta B? Zero, tesoro!
t Niki, il bagno è libero, ma prima rispondi!
s Niki, errore pesante. Il pandoro giura che non c'entra.
s Sbagliata! Niki, niente sensi di colpa: quelli li vendo io.
b Niki! Una risposta così vale due fette. Va bene, mezza!
b Niki scatta come dopo il tiramisù!
u Niki sale! Si è pesata la domanda prima di rispondere.
g Niki scende. Il torrone festeggia, che perfido!
@Roby
t Roby, tesoro, guardami negli occhi. Non nello schermo!
t Roby, tre telefoni e nessuna risposta?
s Roby, sbagliata! Questa non la salva neanche un filtro.
s Errore, Roby! Dot fa finta di non conoscerti.
b Roby! Bella, nitida e pure giusta!
b Giusta, Roby! Un bacio a te e una presa di corrente a Dot!
u Roby sale, e da lassù la foto viene benissimo.
g Roby scende. Dot sta già cercando le istruzioni.
@Vilma
t Vilma, scegli tu, che io mi fido!
t Vilma, una risposta e poi la torta. Affare fatto?
s Vilma, sbagliata? Ma chi l'ha scritta, questa domanda!
s Vilma, facciamo che ho visto male io.
b Vilma! Standing ovation e doppia porzione!
u Vilma sale! In piedi, tutti!
g Vilma scende con più stile di me. Uffa!
@Lailes
t Lailes, Lucifero ti somiglia, ma è più veloce!
t Lailes, ciak! Si risponde! Buona la prima?
s Lailes, taglia! Questa scena non la montiamo.
s Lailes, hai inventato tutto tu e sbagli lo stesso!
b Lailes! Il regista conosce il copione!
u Lailes sale. Truccato? No, solo pettinato bene.
g Lailes scende. Licenziate gli sceneggiatori!
@ospite
t Tic tac, tesoro! Quel tasto non morde.
t Manca qualcuno! Non faccio nomi, ma guardo.
s Sbagliata, ma con un certo coraggio.
b Però! Questa non me l'aspettavo.
u Che rimonta! Mi si arricciano le rose.
g Attenti, si scivola! E io ho dato la cera.
`.trim().split(/^@/m).filter(Boolean).map(b => { const [k, ...l] = b.trim().split('\n'); return [k, l]; }));
