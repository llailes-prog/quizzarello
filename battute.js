// Le battute di Gino Lustrini. {n} diventa il nome del giocatore: niente maschili o femminili riferiti a {n}.
const FRASI = Object.fromEntries(`
@inizio
Buonasera e benvenuti a Casa Quiz! Io sono Gino Lustrini, e questa giacca brilla più di me.
Signore e signori, spegnete il forno e accendete il cervello: si gioca!
Benvenuti! Il regolamento è semplice: chi sa risponde, chi non sa fa finta.
Che bella famiglia! E quello chi è? Ah, il telecomando.
Buonasera dal divano più famoso d'Italia!
Luci, musica, sipario! E qualcuno abbassi il volume del vicino.
Eccoci qua! Ho stirato la giacca apposta per voi.
Benvenuti a Casa Quiz, dove l'unica cosa seria è il mio nodo alla cravatta.
Allacciate le ciabatte: si parte!
Signore e signori, il quiz che fa litigare le famiglie da oggi!
Buonasera! Mi dicono che qui vive gente preparatissima. Vedremo.
Pubblico in piedi! Va bene, anche seduto. Va bene, anche sdraiato.
Sono emozionato come la prima volta. Che poi era ieri.
Benvenuti! Vi avverto: io so tutte le risposte. Me le scrivono.
@apre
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
Bene chi ha risposto giusto. Agli altri, un panettone di consolazione.
C'è chi sa e c'è chi tira a caso. Funziona uguale!
Che tensione, mi si scollano i baffi!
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
Solo {n} ci ha preso! Applauso!
{n} contro tutti, e la spunta!
Una voce sola, quella giusta: {n}!
{n} salva l'onore della famiglia.
Tutti di là, {n} di qua. Aveva ragione {n}.
E {n} saluta la compagnia!
Punti in esclusiva per {n}.
Solo {n}! Gli altri prendano appunti.
{n} brilla nel buio. Più della mia giacca.
Colpo solitario di {n}!
Questa la sapeva solo {n}. E si vede.
In mezzo al disastro, spunta {n}.
@soloSi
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
{n}, scegli la categoria. Con saggezza, o almeno con stile.
Tocca a {n}: chi è in coda sceglie. È la dura legge del varietà.
{n}, il destino è nel tuo pollice.
Sceglie {n}. Gli altri incrocino le dita.
{n}, prendi quella che gli altri odiano.
La parola a {n}. Categoria?
{n}, è il momento della rimonta: scegli bene.
Decide {n}. Vietato corrompere.
@punta
È la finale! Quanto rischiate? Chi non risica non rosica.
Ultima domanda. Puntate, ma non la casa.
Si decide tutto adesso. Coraggio o prudenza?
Gran finale! Le dita tremano, lo vedo.
Una domanda, una puntata, zero scuse.
Chi è indietro osi, chi è avanti sudi.
Fuori i punti! È l'ultima occasione.
@fine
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
Urne aperte! Il voto è segreto, le facce no.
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
Prima di cominciare: chi vincerà stasera? Scommettete!
Fuori i pronostici! Vietato puntare su di sé.
Chi ha la faccia da vittoria? Puntate!
Annusate l'aria: su chi puntate?
Scommessa segreta! Acqua in bocca fino alla fine.
Guardatevi bene intorno e scegliete un cavallo. Un parente, volevo dire.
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
{n} è al verde: fate una colletta!
{n} ha finito gli spiccioli, ma non lo stile.
A {n} resta il barile. Panoramico, però.
{n} accetta offerte, anche in torrone.
Il portafoglio di {n} fa l'eco.
{n} ha investito tutto in simpatia.
Per {n} niente soldi, ma un posto fisso a tavola.
{n} torna a casa nel barile. Con dignità!
@palio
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
