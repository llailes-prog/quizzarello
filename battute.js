// Le battute di Lucifero. {n} diventa il nome del giocatore: niente maschili o femminili riferiti a {n}.
const FRASI = Object.fromEntries(`
@colpo_doppia
Questa vale doppio! Adesso si suda.
Punti doppi! Vi voglio avidi.
Il doppio dei punti, il doppio dei guai.
Raddoppio io. Tanto pagate voi.
@colpo_furto
Mani in tasca! Qualcuno sta per essere derubato.
Il furto! Finalmente un gioco educativo.
Chi è in testa tenga stretto il portafoglio.
Rubare è peccato. Per questo mi piace.
@colpo_trappola
Chi sbaglia paga! Le mie quattro parole preferite. Anzi, tre.
Domanda con trappola. L'ho messa io, con affetto.
Attenti: qui l'errore costa caro.
Chi sbaglia finanzia chi indovina. Si chiama famiglia.
@inizio
Buonasera, anime mie! Io sono Lucifero, e stasera si scherza col fuoco.
Benvenuti! Fa caldo qui, o sono arrivato io?
Che bella famiglia! Quasi quasi vi porto tutti giù da me.
Spegnete i telefoni. Anzi no, vi servono per peccare di presunzione.
Buonasera e benvenuti a Quizzarello! Io sono Lucifero, ma stasera faccio il bravo. Forse.
Signore e signori, spegnete il forno e accendete il cervello: si gioca!
Benvenuti! Il regolamento è semplice: chi sa risponde, chi non sa fa finta.
Che bella famiglia! E quello chi è? Ah, il telecomando.
Buonasera dal divano più famoso d'Italia!
Luci, musica, sipario! E qualcuno abbassi il volume del vicino.
Eccoci qua! Ho provato il sorriso perfido allo specchio. Funziona.
Benvenuti a Quizzarello, dove l'unica cosa seria è il mio nodo alla cravatta.
Allacciate le ciabatte: si parte!
Questo è Quizzarello, il quiz simpatico come un tarzanello!
Signore e signori, il quiz che fa litigare le famiglie da oggi!
Buonasera! Mi dicono che qui vive gente preparatissima. Vedremo.
Pubblico in piedi! Va bene, anche seduto. Va bene, anche sdraiato.
Sono emozionato come la prima volta. Che poi era ieri.
Benvenuti! Vi avverto: io so tutte le risposte. Me le scrivono.
@apre
Alzo un po' le fiamme: si riparte!
Nuova manche. Ho affilato il forcone.
Questa l'ho preparata di notte, ridendo da solo.
Vi vedo troppo tranquilli. Rimedio subito.
Scaldate i pollici!
Silenzio in studio, anche la zia.
Chi sbaglia porta il caffè.
Nuova manche, nuove figuracce.
Si cambia musica!
Posate il torrone e guardate qui.
Questa manche l'ho scelta io. Male.
Giro nuovo, vita nuova!
Tutti pronti? Fingerò di sì.
Mi raccomando, eleganza anche nella sconfitta.
Adesso si fa sul serio. Più o meno.
Schiena dritta e dita calde!
Chi era indietro può sperare, chi era avanti può tremare.
La regia mi dice di sbrigarmi. La regia non ha cuore.
Un respiro profondo, e via!
Ci siamo riposati? No? Pazienza.
Questa vi piacerà. O forse no.
Allungate le braccia, sgranchite i neuroni.
Cambio di scena! Voi restate pure lì.
Se qualcuno dorme, è il momento di svegliarlo.
Attenzione, qui si guadagnano punti pesanti.
Il bello comincia adesso. L'ho detto anche prima, lo so.
Riempite i bicchieri, poi si riparte.
Chi ha il telefono scarico alzi la mano. Anzi, corra.
Occhi allo schermo, orecchie a me.
@domanda
Questa è una domanda diabolica. Prego!
Ditemi, che cosa desiderate davvero? I punti, lo so.
Vi tento: la risposta giusta è la prima. O forse no.
Sento odore di bruciato. È qualcuno che pensa.
Il diavolo fa le pentole. Voi pensate ai coperchi.
Guardatemi negli occhi. No, meglio di no: leggete.
Per un aiutino accetto anime usate, in buono stato.
Attenzione alla domanda.
Questa la sapeva pure mia nonna.
Qui si vede chi ha studiato.
Mani sui telefoni!
Vietato chiedere al vicino di divano.
Pensateci bene, ma in fretta.
Leggete con calma. Non troppa.
La prima idea è spesso quella giusta. Spesso.
Questa è bella, ve lo dico io.
Non guardate me, io leggo e basta.
Chi la sa non faccia quella faccia.
Domanda fresca di giornata!
E ora vi voglio concentrati.
Qui casca l'asino. O si alza.
Una facile. Per chi la sa.
Niente suggerimenti, vi vedo!
Il tempo corre, e io non corro mai.
Questa ha fatto cadere giganti.
Occhio alla trappola.
Vi do un indizio: la risposta è una delle quattro.
Fidatevi dell'istinto. Il vostro, non del cugino.
Respirate dal naso e rispondete col dito.
Questa me la sono scritta sul polsino.
Se la sbagliate, resta fra noi.
Un attimo di raccoglimento.
A scuola quel giorno eravate assenti?
Ecco una domanda che divide le famiglie.
Dai, che questa è vostra!
Io avrei già sbagliato.
Drizzate le antenne.
Chi risponde per primo fa un figurone.
Chi esita è perduto. Chi sbaglia pure.
Forza, il panettone può aspettare.
Questa sembra facile. Sembra.
Mi piace vedervi pensare. Fate tenerezza.
Il dito trema? È normale.
Una domanda da intenditori.
Vediamo chi bluffa.
Tenete coperto lo schermo, qui si copia.
La sapete, la sapete. La sapete?
Niente panico, è solo la vostra reputazione.
Questa la dedico a chi sta sbadigliando.
Rullo di tamburi, immaginatelo.
Chi legge fino in fondo parte avvantaggiato.
Nel dubbio, sorridete.
Ecco, questa ce l'avevo sulla punta della lingua.
Una domanda coi fiocchi.
Aguzzate la vista e l'ingegno.
Qualcuno qui sta già gongolando.
Concentrazione, siamo in diretta. Dal salotto.
Alla prossima non sarò così buono.
Avete tutto quello che serve: due pollici.
Questa la chiedono sempre alle cene.
Se indovinate a caso, vale lo stesso.
Ditemi che la sapete, vi prego.
Domanda numero non ricordo, ma bellissima.
Qui serve sangue freddo. E una coperta.
Non tutte le risposte che luccicano sono d'oro.
Prego, stupitemi.
Il cervello è un muscolo: riscaldatelo.
@tutti
Tutti giusti? Che noia, preferivo un po' di caos.
Angioletti! Tutti giusti. Mi viene l'orticaria.
Tutti giusti! Ma chi siete, un'enciclopedia?
Che squadra! Mi commuovo, e si rovina il trucco.
En plein! La regia controlla se c'è un trucco.
Tutti! Proprio tutti! Chiamate i giornali.
Così mi finiscono le domande difficili.
Un coro perfetto. Stonato, ma perfetto.
Bravissimi! La prossima ve la faccio in greco antico.
Nessun errore. Mi sento inutile.
Famiglia di geni! E io che mi preoccupavo.
Cento su cento. Adesso però non montatevi la testa.
Tutti esatti! Qui si copia con classe.
Che spettacolo! Offro da bere. L'acqua.
Avete risposto all'unanimità, come per il dolce.
Applausi a tutti, anche al divano.
Impeccabili. Era troppo facile, dite la verità.
@nessuno
Nessuno! Oh, che serata meravigliosa.
Tutti sbagliati! Mi scalda il cuore, ammesso di averne uno.
Nessuno?! Fingiamo che non sia successo.
Silenzio imbarazzante. Lo adoro.
Zero su tutta la linea. La regia piange.
Nessuno l'ha presa. Però che convinzione!
Sbagliare insieme rafforza i legami.
Ho visto risposte migliori da un gatto sulla tastiera.
Tutti fuori strada. Rifacciamo il navigatore.
Questa la rivediamo a settembre.
Un disastro corale, eseguito benissimo.
Vi voglio bene lo stesso.
Zero! Almeno siete pari.
Nessuno ci è andato vicino. Neanche per sbaglio.
Il pubblico a casa si copre gli occhi.
Coraggio, peggio di così si può sempre fare.
La risposta giusta si sente molto sola.
Pazienza! La cultura è sopravvalutata. No, non è vero.
Niente da fare. Passiamo al dolce?
Uniti nell'errore, come una vera famiglia.
@alcuni
C'è chi sale in paradiso e c'è chi mi fa compagnia.
Chi ha sbagliato venga pure giù: ho tenuto il posto al caldo.
{n} mi ha venduto l'anima? Non ricordo la firma.
Qualche errore qua e là. Sono di ottimo umore.
Bene chi ha risposto giusto. Agli altri, un panettone di consolazione.
C'è chi sa e c'è chi tira a caso. Funziona uguale!
Che tensione! Adoro vedervi soffrire.
{n} ringrazia e incassa.
La più veloce delle risposte giuste? Quella di {n}.
Metà studio esulta, metà guarda il soffitto.
{n} non ha avuto dubbi. Gli altri sì.
Qualcuno festeggia, qualcuno dà la colpa al telefono.
Punti belli per chi li ha presi.
{n} risponde in un lampo!
Chi ha sbagliato dirà che aveva premuto l'altra.
Eh sì, era proprio quella.
Si allarga il divario. E pure il divano.
{n}, che riflessi!
Ho visto un pugno sul cuscino. Coraggio.
Giusto per alcuni, istruttivo per gli altri.
Il ditone ha colpito ancora.
{n} fa sul serio stasera.
Qualcuno aveva la faccia di chi la sapeva. Non la sapeva.
Sorrisi da una parte, bronci dall'altra.
Era facile, adesso che la vedete.
A {n} i complimenti della regia.
Nessuna polemica, il giudice sono io.
Chi ha indovinato a caso non lo confessi.
La classifica si muove, tenetevi forte.
{n} mette il turbo.
Gli esperti di casa si dividono.
Bel colpo per qualcuno. Bel tonfo per altri.
{n} aveva la risposta in tasca.
Sento odore di rimonta.
Chi ha sbagliato può sempre dare la colpa a me.
Un applauso a chi ci ha preso, una pacca agli altri.
Ragionamento impeccabile. O fortuna sfacciata.
{n} non lascia briciole.
Il cugino che sa tutto, stavolta, non sapeva.
Qui le strade si separano.
Che bagarre! Parola bellissima, bagarre.
{n} colpisce ancora!
Alcuni volano, altri fanno rullaggio.
Mi segno i nomi di chi ha sbagliato. Scherzo. Forse.
@uno
Solo {n}! Gli altri, un girone tutto per voi.
Solo {n} ci ha preso! Applauso!
{n} contro tutti, e la spunta!
Una voce sola, quella giusta: {n}!
{n} salva l'onore della famiglia.
Tutti di là, {n} di qua. Aveva ragione {n}.
E {n} saluta la compagnia!
Punti in esclusiva per {n}.
Solo {n}! Gli altri prendano appunti.
{n} brilla nel buio. Più dei miei occhi.
Colpo solitario di {n}!
Questa la sapeva solo {n}. E si vede.
In mezzo al disastro, spunta {n}.
@soloSi
Giusto! Diabolicamente giusto.
Esatto! Il pubblico impazzisce, cioè il gatto.
Giusto! E senza battere ciglio.
Risposta perfetta. Mi inchino, piano, per la schiena.
Esatto! Qui c'è della stoffa.
Proprio così! Punti in cassaforte.
Giusta! L'avevo detto che era facile. Non è vero.
Centro pieno!
Esatto! Chiamate la zia, deve saperlo.
Che classe! Anche la regia applaude.
Giustissimo! Lo scriviamo sul frigo.
Bersaglio colpito!
Esatto! Così mi rovini la reputazione di cattivo.
Risposta da campioni!
Sì! E con un certo stile, aggiungo.
Giusta! Il divano approva.
Esatto! Ancora un paio così e ti cedo il microfono.
Impeccabile! Come la piega dei miei pantaloni.
Sì sì sì! Scusate l'entusiasmo.
Giusto! La cultura abita qui.
Esatto, al primo colpo!
@soloNo
Sbagliata! Ah, che soddisfazione. Scusa, mi è scappato.
Peccato! Ma con che stile.
No, ma ci hai messo il cuore.
Sbagliata! Succede ai migliori. E anche agli altri.
Acqua! Anzi, oceano.
Ahi! La risposta giusta era lì accanto.
Niente da fare. Però bella convinzione.
No! Diamo la colpa alla luce dello studio.
Fuori! Come un balcone.
Non era quella, ma ho apprezzato il coraggio.
Eh no. La prossima è tua, me lo sento.
Mancata di un soffio. Un soffio lungo.
Sbagliata. Fingiamo un problema tecnico?
Peccato, avevo già aperto lo spumante.
No, ma il gesto del dito era elegantissimo.
Errore! Capita anche a me, ogni dieci minuti.
Questa volta no. Su la testa!
Risposta creativa. Purtroppo sbagliata.
Ops! Giriamo pagina in fretta.
No. Però adesso la sai per sempre.
Sfuggita! Come il telecomando fra i cuscini.
@classifica
Comanda {n}. L'invidia è un peccato, ma stasera vale.
{n} in vetta. Superbia? Io la adoro.
In testa c'è {n}. Gli altri facciano finta di niente.
{n} guida la classifica, ma il divano è lungo.
Occhio a {n}, che oggi vola!
{n} davanti a tutti. Per ora.
La vista migliore ce l'ha {n}: dall'alto.
{n} al comando! Si accettano reclami, ma non li leggo.
Chi ferma {n}? Domanda aperta.
{n} detta il passo, gli altri inseguono con le ciabatte.
In vetta {n}. L'aria lassù è fredda.
Se finisse adesso vincerebbe {n}. Ma non finisce adesso.
{n} sorride. Qualcuno prenda provvedimenti.
Classifica corta, nervi lunghi. Comanda {n}.
Prima posizione per {n}, ultima posizione per la modestia.
{n} ha messo la freccia.
Tutti contro {n}! Sportivamente, s'intende.
A {n} il primo posto. A me il microfono.
Comanda {n}, ma ho visto rimonte incredibili.
Il nome in cima è {n}. Lo leggo senza occhiali.
{n} fa l'andatura.
Signore e signori, {n} non scherza.
{n} in fuga! Il gruppo reagisce?
Guida {n}. Agli altri consiglio una camomilla.
Ecco i numeri, e i numeri dicono {n}.
In testa {n}, a ruota tutti gli altri.
@scelta
{n}, cedi alla tentazione: quale categoria?
{n}, scegli la categoria. Con saggezza, o almeno con stile.
Tocca a {n}: chi è in coda sceglie. È la dura legge del varietà.
{n}, il destino è nel tuo pollice.
Sceglie {n}. Gli altri incrocino le dita.
{n}, prendi quella che gli altri odiano.
La parola a {n}. Categoria?
{n}, è il momento della rimonta: scegli bene.
Decide {n}. Vietato corrompere.
@finale
Gran finale! Le dita tremano, lo vedo.
Fuori i punti! È l'ultima occasione.
Attenzione, qui si guadagnano punti pesanti.
Adesso si fa sul serio. Più o meno.
@fine
Vince {n}! Per festeggiare, stasera niente fiamme.
Vince {n}! Musica, luci, coriandoli!
E il campione di stasera è... {n}! Che serata!
Trionfa {n}! Fate spazio sul divano.
{n} vince! Le interviste dopo il dolce.
Signore e signori, in piedi per {n}!
La coppa va a {n}! Lucidarla spetta agli altri.
Che finale! {n} davanti a tutti!
{n} entra nella storia di questo salotto!
@pari
Finale in parità! Che eleganza.
Pari! Nessuno lava i piatti da solo.
Due corone, stessa testa. Cioè, il contrario.
@segreto
{n}, rispondi in segreto. Gli altri, guardate il soffitto!
Ora si scopre chi conosce davvero {n}.
{n} al centro della scena! Sincerità, mi raccomando.
Tocca a {n} confessare. In silenzio.
{n}, la verità, nient'altro che la verità.
Riflettori su {n}! Gli altri tacciano.
{n}, scegli senza ridere, che si capisce.
Segreto di stato: lo conosce solo {n}.
Vediamo quanto siete attenti a {n}.
{n}, copri lo schermo e dì il vero.
Un minuto di sincerità con {n}.
{n} pensa, gli altri sospettano.
@indovina
Che cosa avrà risposto {n}?
Pensate a {n}. No, non così intensamente.
Guardate {n} negli occhi. Ecco, non serve a niente.
Conoscete {n} da una vita. O no?
Chi vive con {n} parte avvantaggiato.
Leggete nel pensiero di {n}!
La faccia di {n} dice tutto. O niente.
Entrate nella testa di {n}. Pulitevi le scarpe.
Cosa direbbe {n}? Cosa direbbe davvero?
Attenti, {n} potrebbe stupirvi.
@ioTutti
Per voi {n} è un libro aperto!
Tutti giusti! {n} non ha più segreti.
Conoscete {n} meglio di chi fa il censimento.
{n}, ti leggono come il giornale.
Tutti sapevano. {n}, cambia qualche abitudine!
@ioNessuno
Nessuno ha indovinato! {n} è un mistero.
Ma con chi avete vissuto finora? {n} vi ha fregati tutti.
{n} custodisce segreti profondi. Tipo questo.
Zero! {n}, presentati alla famiglia.
Dovete parlare di più con {n}.
@ioAlcuni
C'è chi conosce {n} e chi fa finta.
Qualcuno qui deve più attenzioni a {n}!
{n} prende nota di chi ha sbagliato.
Metà conosce {n}, metà ci abita soltanto vicino.
Chi ha sbagliato offra un caffè a {n}.
{n} sorride a qualcuno. Solo a qualcuno.
Stasera a tavola se ne riparla con {n}.
Per qualcuno {n} resta un enigma.
@vota
Votate in segreto. Niente calci sotto il tavolo!
Qui vince la maggioranza, non la verità.
Votate! E dopo, amici come prima.
Siate onesti. Siate spietati. Siate rapidi.
Un voto a testa, rancori esclusi.
Avete già in mente un nome, vero?
Votate con il cuore. O con la memoria.
Non guardate nessuno, si capisce tutto.
Il popolo del divano è sovrano.
@votato
La giuria ha deciso: {n}! Nessun ricorso.
{n}, il pubblico ti ha riconosciuto!
E il titolo va a {n}. Applausi!
Il verdetto è chiaro: {n}!
{n} non se l'aspettava. Gli altri sì.
Plebiscito per {n}!
Il popolo ha parlato, e ha detto {n}.
{n}, qualcosa da dichiarare?
Targa in arrivo per {n}.
Chi, se non {n}?
@votoPari
Voti divisi! Se ne parlerà fino a Pasqua.
Parità! La famiglia è spaccata.
Pareggio! Serve un tavolo di pace.
Voti pari: vi dividete la gloria.
@votoZero
Nessun voto? Avete paura delle conseguenze!
Urne vuote. Che diplomatici.
Tutti astenuti. Che prudenza.
@scommetti
Una scommessa col diavolo? Che cosa può andare storto?
Prima di cominciare: chi vincerà stasera? Scommettete!
Fuori i pronostici! Vietato sbirciare.
Chi ha la faccia da vittoria? Puntate!
Annusate l'aria: su chi puntate?
Scommessa segreta! Acqua in bocca fino alla fine.
Guardatevi bene intorno e scegliete un cavallo. Un parente, volevo dire.
@sfidaVince
{n} vince la sfida! L'altro studi, per la prossima.
Sfida a {n}! E chi ci credeva... passa alla cassa.
Colpo secco di {n}. Al tappeto, con affetto.
{n} non perdona. Mi ricorda qualcuno... me.
@sfidaNo
Sbagliate tutte e due! Una sfida al ribasso.
Non vince nessuno. Che duello... di cuscini.
Due risposte, zero giuste. Le avete concordate?
Punti a nessuno. Il livello mi commuove.
@passa
Passate il telefono a {n}. Con delicatezza!
Tocca a {n}. Gli altri, muti come pesci.
Il telefono vola da {n}. Non letteralmente!
{n}, è il tuo momento.
Fate largo a {n}.
Avanti {n}, senza spingere.
{n}, mani asciutte e idee chiare.
Prego {n}, il palco è tuo.
Cambio! Entra {n}.
Largo ai pollici di {n}.
Turno di {n}. Silenzio in tribuna.
Il testimone passa a {n}.
@entra
Ecco {n}! Un'anima nuova, che delizia.
{n} varca la soglia dell'inferno! Cioè, del salotto.
Ecco {n}! Fate spazio sul divano.
Entra {n}, e lo studio si illumina!
Un applauso per {n}! Anche due.
{n} è fra noi. Nascondete i pasticcini.
Guardate che ingresso, {n}!
Signore e signori, {n}! In carne, ossa e telefono.
Arriva {n}, con la faccia di chi vuole vincere.
{n} in studio! La regia si agita.
Largo a {n}! Che portamento!
Finalmente {n}! Senza, non si poteva cominciare.
Ed ecco {n}, direttamente dalla cucina!
Occhio, c'è {n}. La gara si fa dura.
{n}! Il pubblico in delirio, il gatto un po' meno.
Che eleganza, {n}! Le ciabatte donano.
Attenzione: {n} ha portato pure i rinforzi.
Una leggenda varca la soglia: {n}!
@verde
{n} è al verde. Posso offrire un contratto?
{n} è al verde: fate una colletta!
{n} ha finito gli spiccioli, ma non lo stile.
A {n} resta il barile. Panoramico, però.
{n} accetta offerte, anche in torrone.
Il portafoglio di {n} fa l'eco.
{n} ha investito tutto in simpatia.
Per {n} niente soldi, ma un posto fisso a tavola.
{n} torna a casa nel barile. Con dignità!
@palio
{n} euro quiz! Soldi finti, tentazione vera.
In palio ci sono {n} euro quiz. Finti, ma pesantissimi.
Montepremi di {n} euro quiz! Il notaio è il gatto.
Sul piatto {n} euro quiz. Il piatto, dopo, si lava.
Si gioca per {n} euro quiz! La banca centrale tace.
{n} euro quiz in palio. Vietato scappare con la cassa.
@divide
Ecco come si divide il montepremi!
Si aprono i cordoni della borsa!
Il ragioniere ha finito i conti.
Soldi finti, soddisfazione vera.
Alla cassa, senza spingere!
`.trim().split(/^@/m).filter(Boolean).map(b => { const [k, ...l] = b.trim().split('\n'); return [k, l]; }));

// Frecciatine per soprannome. t: ci mette troppo (corte: si leggono mentre si gioca), s: sbaglia, b: azzecca, u: sale, g: scende.
// Con + davanti: mai in modalità Ragazzi. "ospite" vale per chi non ha le sue.
const FRECCE = Object.fromEntries(`
@Mirko
t Mirko, accendi la lampadina!
t Mirko, dai corrente a quel dito!
s Corto circuito, Mirko! Riattacca il contatore.
b Mirko fa scintille! Lampadina accesa!
t Mirko, ancora un livello e poi rispondi? No, adesso!
t Mirko, stacco il wifi in tre, due, uno...
t Mirko, muoviti a rispondere o ti vendo la PlayStation!
t Mirko, metti in pausa il gioco e tocca un tasto!
t Mirko, togli le cuffie: tocca a te!
t Mirko, qui non c'è il salvataggio automatico!
s Mirko, su questa ci voleva il tutorial.
s Livello non superato, Mirko. Riprova alla prossima!
s Mirko ha premuto il tasto sbagliato del joypad.
b Mirko! Livello superato, e senza trucchi!
b Punteggio record per Mirko. Senza togliere le cuffie!
b Mirko risponde come gioca: velocissimo.
u Mirko sale di livello! Chi lo ferma più?
g Mirko perde una vita, ma ne ha altre di scorta.
@Gaia
t Gaia, non pensare a truccarti: dammi una risposta!
t Gaia, ti nascondo il mascara! Rispondi!
t Gaia, ti butto via i trucchi se non ti muovi!
t Gaia, il rossetto dopo: prima la risposta!
t Gaia, posa lo specchio e tocca un tasto!
t Gaia, il selfie può aspettare. Io no!
s Gaia, quattrocentomila parole e proprio quella no!
s Gaia, sbagliata. Però che luce, in quella foto!
s Questa non la pubblichiamo, vero Gaia?
b Gaia! Risposta giusta e trucco perfetto!
b Brava Gaia! Adesso raccontacelo in meno di un'ora.
b Gaia azzecca, e il selfie della vittoria è già pronto.
u Gaia in salita! I follower esultano.
g Gaia scende, ma con che stile!
@Frax
t Frax, muoviti! Non stai mica facendo i compiti!
t Frax, guarda che ti metto a fare i compiti!
t Frax, qui non prendi nessun voto: rispondi!
t Frax, non sei interrogato, ma muoviti!
t Frax, è suonata la campanella! Tocca un tasto!
t Frax, alza gli occhi dal telefono! Ah no, serve quello.
t Frax, troppo silenzio: controllo il vaso.
t Frax, che cosa stai combinando? Rispondi!
s Tranquillo Frax, questa non finisce sul registro.
s Frax, stavolta sei stato proprio tu!
s Frax, niente nota. Però il BIP l'ho sentito.
b Frax! Altro che compiti: qui si vince!
b Interrogazione superata, Frax! Dieci e lode!
b Giusta! Chi è stato? Frax! E stavolta lo ammette.
b Bravo Frax, e senza rompere niente!
u Frax sale zitto zitto. Primo della classe!
g Frax scende. Dice che non è stato lui.
@Asix
t Asix, hai stile da vendere: ora una risposta!
t Asix, la risposta va di moda: toccala!
s Asix, brava in tutto, e poi a farti penare è proprio la moda!
b Asix! Risposta su misura, cucita perfetta!
t Asix, i piatti ti aspettano. Meglio rispondere!
t Asix, metti un cuore a una risposta, dai!
t Asix, molla i social e tocca un tasto!
t Asix, o rispondi o apparecchi. Scegli tu!
t Asix, sbrigati, o apro l'aceto!
t Asix, sei online? Allora rispondi!
s Asix, per penitenza stasera apparecchi tu.
s Sbagliata! Asix fa la faccia di chi sente l'aceto.
s Asix, questa niente cuoricini.
b Asix! Esonero dai piatti per una sera!
b Brava Asix, questa merita mille cuori.
b Asix azzecca senza staccare gli occhi dal telefono. Talento!
u Asix sale: sono i vantaggi di non apparecchiare.
g Asix scende. Qualcuno ha aperto l'aceto?
@Vane
t Vane, non sparisce niente! Cerca bene la risposta!
s Vane non trova più la risposta giusta. Chi l'ha spostata?
t Vane, rispondi, che il locale dei gemelli non scappa!
t Vane, aspetti che ti rispondano le amiche?
t Vane, l'unghia può aspettare: rispondi!
s Vane, cambia amiche: ti hanno consigliato male!
b Vane! Le amiche avevano ragione!
t Vane, silenzio sospetto! Stai cambiando idea?
t Vane, urla pure, ma tocca un tasto!
t Vane, hai cambiato idea già tre volte: tocca!
t Vane, decidi! Anzi no. Anzi sì!
t Vane, rispondi col dito, non con la voce!
t Vane, la prima idea! La prima, non la quinta!
s Vane, scommetto che la prima idea era quella giusta.
s Sbagliata! Copritevi le orecchie: adesso Vane commenta.
s Vane voleva cambiare risposta. Per la sesta volta.
b Vane! Giusta! Lo sanno già anche i vicini.
b Vane ci prende, e non ha nemmeno cambiato idea!
b Brava Vane! Ora esulta piano. Piano, ho detto!
u Vane sale! Si sente l'urlo fino in piazza.
g Vane scende. Anzi no. Anzi sì, scende.
@Soni
t Soni, non fare il muso proprio adesso! Dai, rispondi!
t Soni, il broncio dopo: adesso un tasto!
t Soni, mi basta un puntino. Sul tasto giusto.
t Soni, basta un tasto: non devi neanche parlare!
t Soni, capisco il silenzio, ma tocca a te.
t Soni, un cenno! Anche un sopracciglio.
s Soni, sbagliata. Niente muso, dai! Troppo tardi.
s Soni non commenta. Quel silenzio fa rumore.
s Nessuno parli a Soni per i prossimi dieci minuti.
b Soni! Giusta! Ho visto un sorriso, giuro.
b Soni parla poco e azzecca molto.
b Zitta zitta, Soni la mette in tasca.
u Soni sale in silenzio. Occhio, che è la più furba.
g Soni scende. Non chiedetele come sta.
@Silver
t Silver, muoviti o ti faccio montare una mensola!
t Silver, ti tocca il cambio del pannolino, se non rispondi!
t Silver, c'è un armadio da montare. O rispondi?
t Silver, è un tasto: non devi montare niente!
t Silver, una risposta si dà anche senza cacciavite!
t Silver, su! La poltrona del salone può aspettare.
s Silver, cadono le mensole e pure le risposte!
s Mannaggia, Silver! Passami il phon che è meglio.
s Silver l'ha montata al contrario.
b Silver! Un taglio netto, risposta perfetta!
b Silver azzecca. E non è crollato niente!
b Che piega, Silver! E che risposta!
u Silver sale. Sulla scala? No, per carità, in classifica!
g Silver scende. Come la mensola.
@Salva
t Salva, muoviti che i funghi se ne vanno!
t Salva, i porcini non ti aspettano: rispondi!
t Salva, metti in moto e tocca un tasto!
s Salva ha preso la curva larga.
s Salva, questo fungo non era buono.
b Salva! Porcino da un chilo, risposta perfetta!
b Salva taglia il traguardo in moto!
t Salva, conta fino a dieci. Anzi, fino a tre!
t Salva, prima del BIP, la risposta!
t Salva, non fissarlo male: toccalo!
t Salva, calma: il tasto funziona, basta toccarlo!
t Salva, il telefono non si lancia: si tocca!
t Salva, le pile ci sono, ho controllato!
s Salva, respira! Regia, pronto il BIP!
s BIP! Scusate, era Salva.
s Allontanate il telecomando da Salva, subito.
b Salva sorride! Fate una foto, presto!
b Giusta, Salva! Niente BIP, solo applausi.
b Salva azzecca e il telecomando è salvo.
u Salva sale, e la casa resta intera.
g Salva scende. Mettete al sicuro i soprammobili.
@Rosy
t Rosy, le chiavi? Dove le hai lasciate tu! Rispondi!
s Rosy, la risposta giusta? Sarà finita nel solito cassetto.
t Rosy, chiedi pure in giro, ma poi decidi tu!
t Rosy, hanno tutti ragione, ma serve un tasto!
t Rosy, il tè dopo: adesso la risposta!
t Rosy, stavolta non puoi dire "decidi tu"!
t Rosy, hai ragione tu! Ma rispondi!
t Rosy, con calma sì, ma non così tanta!
s Rosy, avevi ragione lo stesso. A modo tuo.
s Rosy annuisce anche quando sbaglia. Che signora!
s Rosy, hai dato ragione alla risposta sbagliata.
b Rosy ha ragione! Una volta tanto lo dico io a lei.
b Rosy zitta zitta aveva già deciso tutto.
b Brava Rosy! La calma dei forti.
u Rosy sale sorridendo. Tremate.
g Rosy scende e dice che va benissimo così.
@Ale
t Ale, il telecomando è sotto il cuscino. Rispondi!
s Ale, in quella casa non si trova mai niente. Nemmeno la risposta!
t Ale, muoviti, che presto si gioca in due!
t Ale, il consulto a due è ammesso, ma in fretta!
b Ale! Qui c'è già un piccolo tifoso che applaude!
t Ale, limati la risposta, ma in fretta!
t Ale, lo smalto è asciutto: tocca un tasto!
b Ale, risposta laccata e lucidissima!
t Ale, se non rispondi stasera paghi tu!
t Ale, chi arriva tardi offre da bere a tutti!
t Ale, tocca a te! Non pensare al bilancio!
t Ale, rispondere è gratis, giuro!
t Ale, il tempo è denaro: lo stai spendendo!
t Ale, trattieni il tuono e tocca un tasto!
s Ale, sbagliata. E non si accettano rimborsi!
s Un rumore? È stato il divano o l'errore di Ale?
s Ale, questa ti è costata cara. Respira!
b Ale! Punti gratis, i tuoi preferiti!
b Giusta! Ale incassa e chiude il lucchetto.
b Brava Ale! Festeggia pure, ma apriamo la finestra.
u Ale sale con un boato. Letteralmente.
g Ale scende. Chi tocca il suo portafoglio adesso?
@Peppe
t Peppe, se non rispondi ti mando a fare la spesa!
t Peppe, c'è un pacco da ritirare. O rispondi?
t Peppe, aggiungi alla lista: rispondere!
t Peppe, le commissioni dopo: adesso rispondi!
t Peppe, posa le buste e tocca un tasto!
t Peppe, sei ancora in fila alla posta?
s Peppe, questa non era sulla lista.
s Peppe torna a casa con la risposta sbagliata. E il pane.
s Peppe, da cambiare! Hai ancora lo scontrino?
b Peppe, commissione svolta! Risposta consegnata!
b Peppe la porta a casa, come sempre.
+b Bravo Peppe! Questa vale un limoncello.
u Peppe sale di corsa, con sei buste in mano.
g Peppe scende: aveva dimenticato il latte.
@Go
+t Go, se non ti muovi la birra diventa calda!
+t Go, ti annacquo il boccale! Rispondi!
t Go, muoviti o ti lascio a bocca asciutta!
+t Go, posa il boccale e tocca un tasto!
t Ajò, Go, che facciamo notte!
t Go, un sorso dopo: prima la risposta!
t Go, tutti hanno risposto e tu sei così rilassato?
s Go sbaglia e resta fresco come una rosa.
s Ajò, Go! La prossima è tua.
+s Go, dai la colpa alla schiuma?
b Ajò! Go la prende al volo!
b Go azzecca senza posare il bicchiere. Chapeau!
+b Un altro giro per Go! Offre la regia. Forse.
u Go sale, e il bicchiere è ancora pieno.
g Go scende, ma non si scompone di un millimetro.
@Lu
t Lu, se aspetti ancora i profumi evaporano!
t Lu, muoviti o ti faccio evaporare i profumi!
t Lu, regalo un flacone ad Asix se non rispondi!
t Lu, il profumo lo scegli dopo: rispondi!
t Lu, una spruzzata e via, tocca un tasto!
t Lu, le risposte sono quattro, non cinquecentomila!
s Lu, sbagliata. Però che scia!
s Lu ha seguito il naso. Stavolta l'ha tradita.
s Lu si consola: stasera se ne compra un altro.
b Lu ha fiuto! Giustissima!
b Lu, questa è un'essenza rara: risposta esatta!
b Sento profumo di vittoria. O è solo Lu?
u Lu sale, e la classifica profuma di gelsomino.
g Lu scende. Asix, tieni d'occhio i suoi flaconi!
@Nina
t Nina, la polvere può attendere!
s Nina cercava la risposta. Era dove l'aveva messa lei!
t Nina, se non rispondi mi tolgo le scarpe sul tappeto!
t Nina, ho visto una briciola! Rispondi, presto!
t Nina, lascio le impronte sul vetro, eh!
t Nina, la polvere dopo: adesso la risposta!
t Nina, lascia il panno e tocca un tasto!
t Nina, lo schermo è pulito, puoi toccarlo!
s Nina, sbagliata! Colpa della polvere sul tasto.
s Un errore! Nina lo lucida e non si vede più.
s Nina, qui bisogna ripassare. Con lo straccio.
b Nina! Risposta pulita pulita!
b Che lucidità, Nina! In tutti i sensi.
b Neanche un granello di dubbio: brava Nina!
u Nina sale, e intanto spolvera i gradini.
g Nina scende. Dice che la classifica è sporca.
@Lucky
t Lucky, meno bla bla e più lettere: A, B, C o D?
t Lucky, radiolina di casa, cambia stazione e rispondi!
t Bzzz... Lucky, posati su una risposta!
t Lucky, molla il telefono! Ah no, serve. Allora usalo!
t Lucky, l'arbitro guarda l'orologio: tira!
s Lucky, palla in tribuna!
s Sbagliata. Lucky adesso brontola fino a domattina.
s Lucky, protestare non cambia il risultato. Però continua, è bello.
s Lucky ha combinato un casino. Come da programma!
s Interferenze sulla radiolina di Lucky!
b GOL di Lucky! E adesso chi lo zittisce più?
b Giusta! La radiolina Lucky trasmette a tutto volume!
b Lucky punge ancora: zanzara uno, domanda zero!
b Lucky di nome e di fatto!
u Lucky sale, e lo racconterà per tre settimane.
g Lucky scende. Preparate i tappi per le orecchie.
@Niki
t Niki, dai che Claudia sta tifando per te!
t Niki, Claudia avrebbe già risposto. Dico solo questo!
t Niki, rispondi: Claudia ti guarda da casa con i popcorn!
s Niki, tranquilla: Claudia ti vuole bene anche così.
s Sbagliata, Niki. Ci vorrebbe un abbraccio di Claudia!
b Niki! Dopo questa, Claudia non vede l'ora di abbracciarti!
b Giusta! Claudia si è alzata in piedi ad applaudire, Niki!
u Niki sale! Chi lo dice a Claudia? Lo dico io!
g Niki scende. Claudia ha già mandato un cuoricino.
t Niki, la domanda ha zero calorie: mordila!
t Niki, è una risposta, non un panettone: prendila tutta!
t Niki, le calorie le contiamo dopo. Tocca un tasto!
t Niki, sei ancora fra noi o sei già in bagno?
t Niki, il tiramisù ti distrae apposta!
s Niki, questa ti resta sullo stomaco. Bagno in fondo a destra!
s Sbagliata, Niki. Colpa di quel mezzo cioccolatino di ieri.
s Niki, ti ha tradito il torrone. Di nuovo!
s Niki si è pentita della risposta. E pure del pandoro.
b Niki! Leggera, leggerissima, e centra il bersaglio!
b Giusta! Niki si è meritata una fettina. Sottile, lo so.
b Niki uno, panettone zero!
b Niki risponde veloce come quando cerca il bagno!
u Niki sale! Tranquilla, solo in classifica.
g Niki scende. Di posizione: la linea non c'entra.
@Roby
t Roby, metti giù un telefono! Anche tutti e tre!
t Roby, la risposta non serve in alta definizione: tocca!
t Roby, stai mettendo a fuoco? La domanda è già scaduta!
t Roby, Dot non può giocare al posto tuo. O forse sì?
t Roby, non chiedere a Dot: sta aspettando te!
s Roby, foto mossa! E pure la risposta.
s Sbagliata! Roby dà la colpa a Dot. Dot dà la colpa alla rete.
s Roby, questa cancellala subito dalla galleria!
s Roby fuori fuoco. Capita ai migliori obiettivi!
s Dot si era tanto raccomandato, Roby!
b Clic! Roby ha centrato l'inquadratura!
b Giusta! Roby, dimmi la verità: chi ha risposto, tu o Dot?
b Risposta da copertina, Roby!
b Roby e Dot battono il cinque. Dot non ha le mani, ma apprezza!
u Roby sale! E ha già fotografato la classifica.
g Roby scende. Tranquilli, con un filtro sembra primo.
@Vilma
t Vilma, il tavolo è pronto: manca la tua risposta!
t Vilma, una A, una B, o una fetta di torta?
t Vilma, scegli tu, che scegli sempre bene!
t Vilma, il bis dopo: adesso la risposta!
t Vilma, ti aspettiamo volentieri. Tocca un tasto!
t Vilma, quale scegli? Offro io il panettone!
s Vilma, la tua risposta però era più bella!
s Vilma ne aveva una migliore. La mettiamo agli atti.
s Sbagliata? Per me Vilma ha comunque vinto la serata.
b Vilma! Bis! Bis! Bis!
b Giusta! Vilma ne sa una più del diavolo.
b Brava Vilma! Aragosta per tutti!
u Vilma sale! Il pubblico chiede il bis.
g Vilma scende a prendere un'altra fetta. Torna subito.
@Lailes
t Lailes, rispondi, o Vane ti porta al locale dei gemelli!
t Lailes, guarda lo schermo, non chi fa ridere Vane!
s Lailes, sbagliata! Vane rideva a una battuta mia, vero?
t Lailes, il pubblico paga il biglietto: rispondi!
t Lailes, ti rubo la sedia da regista!
t Lailes, il sopracciglio non vale come risposta!
t Lailes, anche la regia risponde come tutti gli altri!
t Lailes, non puoi rifare la scena: tocca!
t Lailes, quello sguardo perfido lascialo a me!
s Lailes, il quiz è tuo e lo sbagli pure?
s Stop! Lailes chiede di rifarla. Richiesta respinta.
s Lailes, il sopracciglio era sicuro. La risposta no.
b Lailes azzecca. Qualcuno controlli che non abbia le risposte!
b Buona la prima, Lailes! Ma il conduttore resto io.
b Lailes alza il sopracciglio: tutto previsto, dice.
u Lailes sale. Verifica in corso della commissione. Cioè io.
g Lailes scende. Nel copione non c'era.
@ospite
t {n}, tocca a te! Il divano aspetta.
t {n}, un tasto qualsiasi! Meglio se quello giusto.
t {n}, ti servono i sottotitoli? Rispondi!
t {n}, la risposta non arriva per posta!
s {n}, diciamo che era una prova.
s {n}, la giuria apprezza la fantasia.
s {n}, ci hai messo il cuore. La prossima volta anche il dito giusto.
b {n}, ma allora qui si studia!
b {n} non sbaglia un colpo. Quasi.
b Complimenti {n}! Qui c'è un talento.
u {n} in rimonta! Si salvi chi può.
g {n} scivola. Attenti alla cera.
`.trim().split(/^@/m).filter(Boolean).map(b => { const [k, ...l] = b.trim().split('\n'); return [k, l]; }));
