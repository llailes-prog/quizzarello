// "Viaggio nel tempo": da questi fatti datati il gioco compone le domande da solo.
// Gli anni negativi sono avanti Cristo.
const DATE = {
nato: `Alessandro Magno|-356
Annibale|-247
Giulio Cesare|-100
Cleopatra|-69
Nerone|37
Marco Aurelio|121
Maometto II|1432
Carlo V|1500
Federico II di Svevia|1194
San Francesco d'Assisi|1182
Marco Polo|1254
Dante Alighieri|1265
Giovanna d'Arco|1412
Cristoforo Colombo|1451
Leonardo da Vinci|1452
Michelangelo|1475
Martin Lutero|1483
Enrico VIII|1491
Caravaggio|1571
William Shakespeare|1564
Galileo Galilei|1564
Isaac Newton|1643
Johann Sebastian Bach|1685
George Washington|1732
Wolfgang Amadeus Mozart|1756
Maria Antonietta|1755
Napoleone Bonaparte|1769
Ludwig van Beethoven|1770
Giuseppe Garibaldi|1807
Charles Darwin|1809
Abraham Lincoln|1809
Giuseppe Verdi|1813
Regina Vittoria|1819
Vincent van Gogh|1853
Sigmund Freud|1856
Giacomo Puccini|1858
Marie Curie|1867
Gandhi|1869
Winston Churchill|1874
Albert Einstein|1879
Pablo Picasso|1881
Totò|1898
Charlie Chaplin|1889
Agatha Christie|1890
Walt Disney|1901
Frida Kahlo|1907
Madre Teresa di Calcutta|1910
Nelson Mandela|1918
Alberto Sordi|1920
Marilyn Monroe|1926
Elisabetta II|1926
Martin Luther King|1929
Sophia Loren|1934
Elvis Presley|1935
John Lennon|1940
Freddie Mercury|1946
Vasco Rossi|1952
Michael Jackson|1958
Madonna|1958
Diana Spencer|1961
Diego Armando Maradona|1960
Michael Jordan|1963
Leonardo DiCaprio|1974
Francesco Totti|1976
Valentino Rossi|1979
Roger Federer|1981
Lionel Messi|1987
Taylor Swift|1989`,
fatto: `La morte di Giulio Cesare|-44
L'eruzione che seppellì Pompei|79
La caduta dell'Impero romano d'Occidente|476
L'incoronazione di Carlo Magno|800
La battaglia di Hastings|1066
La Magna Carta|1215
La caduta di Costantinopoli|1453
L'arrivo di Colombo in America|1492
Le 95 tesi di Lutero|1517
La battaglia di Lepanto|1571
Il grande incendio di Londra|1666
L'indipendenza degli Stati Uniti|1776
La presa della Bastiglia|1789
La battaglia di Waterloo|1815
Le Cinque giornate di Milano|1848
La nascita del Regno d'Italia|1861
Roma capitale d'Italia|1871
L'inaugurazione della Torre Eiffel|1889
Il primo volo dei fratelli Wright|1903
Il terremoto di Messina|1908
Il naufragio del Titanic|1912
Lo scoppio della Prima guerra mondiale|1914
La Rivoluzione russa|1917
La marcia su Roma|1922
Il crollo di Wall Street|1929
Lo scoppio della Seconda guerra mondiale|1939
Lo sbarco in Normandia|1944
La nascita della Repubblica Italiana|1946
L'entrata in vigore della Costituzione italiana|1948
L'incoronazione di Elisabetta II|1953
I Trattati di Roma, inizio dell'Europa unita|1957
La costruzione del Muro di Berlino|1961
L'assassinio di John F. Kennedy|1963
L'alluvione di Firenze|1966
Lo sbarco sulla Luna|1969
Il rapimento di Aldo Moro|1978
Il disastro di Chernobyl|1986
La caduta del Muro di Berlino|1989
La liberazione di Nelson Mandela|1990
La nascita dell'Unione europea a Maastricht|1992
La morte di Lady Diana|1997
L'attacco alle Torri Gemelle|2001
L'arrivo delle monete in euro|2002
L'elezione di Barack Obama|2008
L'elezione di papa Francesco|2013
L'inizio della pandemia di Covid|2020`,
novita: `La stampa di Gutenberg|1455
La pila di Volta|1799
La prima ferrovia italiana, Napoli-Portici|1839
Il telefono di Bell|1876
La Coca-Cola|1886
La pizza Margherita, secondo la tradizione|1889
Il primo cinema dei Lumière|1895
La Fiat|1899
Il primo Giro d'Italia|1909
Topolino al cinema|1928
Biancaneve, il film Disney|1937
La Nutella|1964
La Vespa|1946
La Fiat 500 del dopoguerra|1957
La Barbie|1959
L'inizio della tv in Italia|1954
Il primo Festival di Sanremo|1951
Pac-Man|1980
Tetris|1984
Super Mario Bros.|1985
La prima PlayStation|1994
Il Game Boy|1989
I primi Pokémon per Game Boy|1996
Il film Titanic|1997
Il primo libro di Harry Potter|1997
Google|1998
Il primo Grande Fratello italiano|2000
Wikipedia|2001
Facebook|2004
YouTube|2005
Il primo iPhone|2007
Instagram|2010
Il film Frozen|2013
Fortnite|2017
E.T. al cinema|1982
Guerre stellari al cinema|1977
Lo squalo al cinema|1975
Il re leone al cinema|1994
La dolce vita al cinema|1960
Il cubo di Rubik|1974
La PlayStation 5|2020`,
sport: `Le prime Olimpiadi moderne, ad Atene|1896
Il primo Mondiale di calcio|1930
Il primo Mondiale vinto dall'Italia|1934
Il Mondiale di calcio vinto dall'Uruguay in Brasile|1950
Il primo Mondiale vinto dal Brasile|1958
Le Olimpiadi di Roma|1960
Il primo Europeo di calcio vinto dall'Italia|1968
Il primo Mondiale vinto dall'Argentina|1978
Il Mondiale dell'Italia in Spagna|1982
Il gol di mano di Maradona|1986
Le notti magiche di Italia '90|1990
Il primo Mondiale vinto dalla Francia|1998
Il Mondiale dell'Italia in Germania|2006
Il Triplete dell'Inter|2010
Le Olimpiadi invernali di Torino|2006
Il record di Bolt a 9 secondi e 58|2009
Il primo Mondiale vinto dalla Spagna|2010
L'oro di Jacobs nei 100 metri|2021
Il Mondiale di Messi in Qatar|2022
Lo scudetto del Napoli dopo 33 anni|2023
Il primo scudetto del Napoli con Maradona|1987
Lo scudetto del Verona|1985
Lo scudetto della Roma con Totti|2001
Lo scudetto della Sampdoria|1991
La doppietta di Pantani, Giro e Tour|1998
Il primo Mondiale vinto dalla Germania Ovest|1954
Il primo Mondiale vinto dall'Inghilterra|1966`
};
for (const k in DATE) DATE[k] = DATE[k].split('\n').map(r => { const [t, a] = r.split('|'); return { t, a: +a, k }; });
const annoIn = a => a < 0 ? -a + ' a.C.' : String(a);
