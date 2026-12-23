// Manche "Quanto mi conosci?": {n} è il nome di chi risponde in segreto.
// Formato: per chi|domanda|quattro risposte
// Per chi: 1 = tutti, 2 = non in modalità ragazzi, 3 = solo adulti
const PERSONALI = `1|Casa in fiamme, persone e animali già in salvo: che cosa salva {n}?|Il telefono|Le foto di famiglia|Il cibo nel frigo|I vestiti preferiti
1|Qual è la scusa preferita di {n} per non uscire?|Ho mal di testa|Domani mi sveglio presto|Non ho niente da mettermi|Nessuna: esce sempre
1|Che cosa fa {n} appena apre gli occhi?|Guarda il telefono|Rimanda la sveglia|Corre in cucina|Si lamenta
1|{n} vince un milione di euro: qual è il primo acquisto?|Una casa|Un viaggio enorme|Un'auto da sogno|Niente: mette tutto in banca
1|Quale superpotere sceglierebbe {n}?|Volare|Diventare invisibile|Leggere nel pensiero|Fermare il tempo
1|Che cosa fa innervosire di più {n}?|Chi arriva in ritardo|Chi mastica rumorosamente|Chi non risponde ai messaggi|Chi dà ordini
1|In quale programma finirebbe {n}?|Un talent di cucina|Un reality su un'isola|Un quiz|Un programma di ballo
1|Che cosa farebbe {n} in un'apocalisse zombie?|Guiderebbe il gruppo|Si chiuderebbe in casa con le provviste|Finirebbe in pasto agli zombie|Farebbe amicizia con gli zombie
1|Quale faccenda di casa odia di più {n}?|Stirare|Pulire il bagno|Lavare i piatti|Tutte allo stesso modo
1|Quanto ci mette {n} a prepararsi per uscire?|Cinque minuti|Mezz'ora|Un'ora buona|Lo stiamo ancora aspettando
1|Qual è la vacanza ideale di {n}?|Mare e ombrellone|Montagna e silenzio|Città e musei|Divano di casa
1|Quale regalo riciclerebbe {n} senza vergogna?|Una candela profumata|Un maglione brutto|Un libro mai aperto|Un soprammobile
1|Che cosa canta {n} sotto la doccia?|Un classico italiano|Un successo del momento|Una sigla dei cartoni|Niente: è una doccia seria
1|Che cosa non manca mai nel frigo di {n}?|Il formaggio|Qualcosa di dolce|Una bibita|Avanzi misteriosi
1|Che cosa fa {n} quando si perde per strada?|Chiede a un passante|Segue il navigatore|Dice "so io dove siamo"|Chiama qualcuno in panico
1|Qual è il punto debole di {n} a tavola?|La pasta|La pizza|I dolci|Le patatine
1|Se {n} fosse un animale, quale sarebbe?|Un gatto pigro|Un cane festoso|Una volpe furba|Un bradipo
1|Di che cosa ha più paura {n}?|Ragni e insetti|Altezza|Dentista|Batteria del telefono all'uno per cento
1|Che cosa fa {n} quando perde a un gioco?|Chiede la rivincita|Accusa gli altri di barare|Ride e basta|Tiene il muso
1|Quale messaggio manda più spesso {n}?|Arrivo!|Che si mangia?|Una faccina e basta|Un vocale di quattro minuti
1|Che cosa porterebbe {n} su un'isola deserta?|Un coltellino|Un libro|Il cuscino|Una persona da comandare
1|Quale epoca visiterebbe {n} con la macchina del tempo?|L'antica Roma|Gli anni Ottanta|Il futuro|L'epoca dei dinosauri
1|Che cosa fa {n} davanti a un film triste?|Piange subito|Finge un'allergia|Si addormenta|Commenta ad alta voce
1|A che ora andrebbe a letto {n}, se potesse scegliere?|Alle nove, senza rimpianti|Verso mezzanotte|Alle tre di notte|Non si alzerebbe mai
1|Che cosa pensa {n} dei regali di Natale?|Li compra a novembre|Li compra il 24 alle sette di sera|Dà i soldi in busta|Aspetta quelli degli altri
1|Quale lavoro farebbe {n} per un giorno?|Astronauta|Chef|Cantante|Investigatore privato
1|Che cosa fa {n} se trova un ragno in camera?|Lo libera con un bicchiere|Urla|Gli dà un nome|Cambia stanza per sempre
1|Come reagisce {n} a una festa a sorpresa?|Si commuove|L'aveva già capito|Vuole scappare|Cerca subito la torta
1|Quale abitudine di {n} fa impazzire gli altri?|Lascia le luci accese|Arriva in ritardo|Parla durante i film|Ruba il cibo dal piatto
1|Quante sveglie mette {n} al mattino?|Una e si alza|Due o tre|Più di cinque|Nessuna, si sveglia comunque
1|Che cosa fa {n} quando ospita qualcuno?|Cucina per venti|Ordina la pizza|Nasconde il disordine nell'armadio|Spera che vada via presto
1|Quale oggetto perde sempre {n}?|Le chiavi|Il telefono|Il portafoglio|La pazienza
1|Che cosa ordina {n} in pizzeria?|Sempre la stessa pizza|Una margherita|La più strana del menù|Quella che ha ordinato il vicino
1|Se {n} aprisse un locale, quale sarebbe?|Una pizzeria|Una pasticceria|Un bar sulla spiaggia|Una sala giochi
1|Quale titolo avrebbe un film sulla vita di {n}?|Mission impossible|Una commedia degli equivoci|La bella addormentata|Fast and furious
2|Dopo il cenone, che cosa fa {n}?|Dorme sul divano|Mangia ancora|Propone un gioco|Lava i piatti con aria da martire
2|Quale proposito di Capodanno non manterrà {n}?|La palestra|La dieta|Risparmiare|Arrivare puntuale
2|Che cosa fa {n} in una discussione di famiglia?|La inizia|Fa da paciere|Mangia in silenzio|Cambia argomento
2|Al volante, {n} è...|Un pilota di Formula 1|La prudenza in persona|Un commentatore degli altri|Meglio come passeggero
2|Che cosa dice {n} quando paga il conto?|Offro io!|Facciamo alla romana|Ho dimenticato il portafoglio|Io ho preso solo l'insalata
3|Qual è la tattica di conquista di {n}?|La simpatia|Lo sguardo misterioso|La cucina|Aspettare che l'altro si faccia avanti
3|Che cosa nota per primo {n} in una persona?|Gli occhi|Il sorriso|Il fondoschiena|Le scarpe
3|Qual è il peggior disastro possibile per {n} a un primo appuntamento?|Restare senza parole|Rovesciarsi il vino addosso|Parlare dell'ex|Incontrare un parente
3|Dopo due bicchieri, che cosa fa {n}?|Balla|Racconta segreti|Si addormenta|Scrive a chi non dovrebbe
3|Quale bugia direbbe {n} a un ex?|Sto benissimo senza di te|Ti ho dimenticato subito|Restiamo amici|Ho cancellato le tue foto
3|Dove darebbe {n} il bacio più bello?|Sotto la pioggia|Al tramonto in spiaggia|In ascensore|In cucina, col grembiule
3|Che cosa indossa {n} per dormire?|Un pigiamone di flanella|Una maglietta vecchia|Qualcosa di elegante|Il meno possibile
3|Qual è il messaggio più audace che manderebbe {n}?|Che fai stasera?|Una foto dal letto, ma sotto il piumone|Ho sognato te|Nessuno: arrossisce solo a pensarci
3|Che cosa conquista davvero {n}?|Una risata|Un complimento sfacciato|Una cena preparata bene|Un massaggio
3|In uno strip poker, {n}...|Bara per vincere|Perde apposta|Si presenta con sei maglioni|Scappa prima delle carte
3|Quanto durerebbe {n} senza baci?|Un giorno|Una settimana|Un mese|Chi li conta più`.split('\n').map(r => { const [e, q, ...o] = r.split('|'); return { e: +e, q, o }; });


// Manche "Chi tra voi...": si vota un giocatore, vince chi vota come la maggioranza.
// Formato: per chi|domanda. In modalità ragazzi restano solo quelle affettuose (1).
const TRA_VOI = `1|è la persona più intelligente
1|è la persona più sportiva
1|è la persona più coraggiosa
1|è la persona più golosa
1|è la persona più chiacchierona
1|è la persona più generosa
1|è la persona più creativa
1|se la cava meglio in cucina
1|farebbe carriera in TV
1|piange di più ai film
1|si addormenta per prima a Capodanno
1|racconta le barzellette migliori
1|dà gli abbracci più belli
1|sceglierebbe il karaoke ogni sera
1|sopravvivrebbe meglio su un'isola deserta
1|troverebbe l'uscita da un labirinto
2|è la persona più menefreghista
2|è la persona più parsimoniosa
2|è la persona più ritardataria
2|è la persona più permalosa
2|è la persona più pigra
2|è la persona più disordinata
2|è la persona più romantica
2|è la persona più testarda
2|litiga di più con la tecnologia
2|sopravvivrebbe meno su un'isola deserta
2|russa più forte
2|si perderebbe anche con il navigatore
2|direbbe "arrivo!" restando sul divano
2|spenderebbe un milione in una settimana
3|flirta di più
3|ha avuto più cotte
3|regge meno l'alcol
3|ha più segreti
3|scriverebbe a un ex alle due di notte
3|farebbe girare più teste in spiaggia
3|bacia meglio, a occhio e croce`.split('\n').map(r => { const [e, q] = r.split('|'); return { e: +e, q: 'Chi tra voi ' + q + '?' }; });
