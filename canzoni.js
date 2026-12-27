// "La canzone in emoji": difficoltà | faccine | titolo giusto | tre titoli sbagliati. Solo titoli, niente testi né musica.
const EMOJI = `1|🌋|Vulcano|Soldi|Zitti e buoni|Cenere
1|🔵🎨🔵|Nel blu dipinto di blu|Azzurro|Il cielo in una stanza|Acqua azzurra, acqua chiara
1|🟦☀️🚂|Azzurro|Sapore di sale|Una rotonda sul mare|Il ragazzo della via Gluck
1|💧🔵💧✨|Acqua azzurra, acqua chiara|Acqua e sale|Il mare d'inverno|Sotto il segno dei pesci
1|🧂🌊👅|Sapore di sale|Abbronzatissima|Vamos a la playa|Luglio
1|🤫👍|Zitti e buoni|Bravi ragazzi|I wanna be your slave|Silenzio
1|🐈‍⬛🐈‍⬛🐈‍⬛🎶|Volevo un gatto nero|Quarantaquattro gatti|Il coccodrillo come fa?|La gatta
1|🐊❓|Il coccodrillo come fa?|Il ballo del qua qua|Il pulcino Pio|La papera
1|🦆🦆💃|Il ballo del qua qua|Il coccodrillo come fa?|Il pulcino Pio|Nella vecchia fattoria
1|🐥🐥📻|Il pulcino Pio|Il ballo del qua qua|Volevo un gatto nero|La canzone del sole
1|4️⃣4️⃣🐱|Quarantaquattro gatti|Volevo un gatto nero|La gatta|Cicale
1|🏖️🏖️☢️|Vamos a la playa|Un'estate al mare|L'estate addosso|Sotto questo sole
1|👁️🐯|Eye of the Tiger|The Lion Sleeps Tonight|Wild Thing|Roar
1|💃👑🎹|Dancing Queen|Mamma Mia|Killer Queen|Waterloo
1|👶🦈|Baby Shark|Il pulcino Pio|Under the Sea|Baby One More Time
1|🚢🌊❤️|My Heart Will Go On|Total Eclipse of the Heart|I Will Always Love You|La mer
1|👻👮☎️|Ghostbusters|Thriller|Somebody's Watching Me|Smooth Criminal
1|🐴🇰🇷😎|Gangnam Style|Old Town Road|Macarena|Dragostea din tei
1|❄️👸🙌|Let It Go (All'alba sorgerò)|Ice Ice Baby|Il mondo è mio|Cold as Ice
1|🐻🐜🍯|Lo stretto indispensabile|Il cerchio della vita|Hakuna Matata|In fondo al mar
1|🦁🔄🌅|Il cerchio della vita|Lo stretto indispensabile|In fondo al mar|Un amico in me
1|🤠🤝🚀|Un amico in me|Il mondo è mio|Lo stretto indispensabile|Siamo una squadra fortissimi
1|🦀🌊🎶|In fondo al mar|Il mare d'inverno|Un'estate al mare|Hakuna Matata
1|👴🏖️💼❌|Una vita in vacanza|Vado al massimo|Andiamo a comandare|Un'estate al mare
1|🎄❤️🎁🫵|All I Want for Christmas Is You|Last Christmas|Jingle Bell Rock|White Christmas
1|⏪🎄💔|Last Christmas|All I Want for Christmas Is You|Happy Xmas|Blue Christmas
2|👆👆💃🇮🇹|Tuca tuca|La cicala|Stayin' Alive|Felicità
2|🇮🇹🎸👨|L'italiano|Viva l'Italia|Una vita da mediano|Ma il cielo è sempre più blu
2|☁️🔵⬆️|Ma il cielo è sempre più blu|Il cielo in una stanza|Nel blu dipinto di blu|Azzurro
2|⚽🏃‍♂️🥵|Una vita da mediano|La leva calcistica del '68|Notti magiche|Urlando contro il cielo
2|🌙✨⚽🏆|Un'estate italiana (Notti magiche)|La leva calcistica del '68|Una vita da mediano|Azzurro
2|☀️🎵👧|La canzone del sole|Sole spento|Il sole esiste per tutti|Luce
2|🍯🥄2️⃣5️⃣|Marmellata n. 25|Una zolletta di zucchero|Pane e coraggio|Un'emozione per sempre
2|🌹🌹🔴|Rose rosse|Un'emozione per sempre|Spaccacuore|La vie en rose
2|🌸🌸🍑|Fiori rosa, fiori di pesco|Rose rosse|Un'emozione per sempre|Pensieri e parole
2|🐟⭐|Sotto il segno dei pesci|Il pescatore|La canzone del sole|Acqua azzurra, acqua chiara
2|🎣👴🌅|Il pescatore|Sotto il segno dei pesci|Il vecchio e il mare|Caruso
2|🌧️🟣|Purple Rain|Singin' in the Rain|Umbrella|November Rain
2|☔️🎤💎|Umbrella|Purple Rain|Diamonds|It's Raining Men
2|🌧️🤵🤵🤵|It's Raining Men|Umbrella|YMCA|Macho Man
2|🏨🌴🇺🇸|Hotel California|California Dreamin'|Hotel Supramonte|Born in the U.S.A.
2|🟡🚢🌊|Yellow Submarine|Yellow|My Heart Will Go On|Octopus's Garden
2|🛣️🔥😈|Highway to Hell|Route 66|Burning Down the House|Ring of Fire
2|🪜☁️|Stairway to Heaven|Knockin' on Heaven's Door|Tears in Heaven|Highway to Hell
2|✊🚪☁️|Knockin' on Heaven's Door|Stairway to Heaven|Tears in Heaven|Another Brick in the Wall
2|🧱🧱🏫|Another Brick in the Wall|Wonderwall|We Don't Need Another Hero|School's Out
2|🧟🌕🕺|Thriller|Ghostbusters|Bad Moon Rising|Zombie
2|🗣️🧟‍♀️|Zombie|Thriller|Ghostbusters|Highway to Hell
2|🔟9️⃣8️⃣🚀|The Final Countdown|Space Oddity|Highway to Hell|Rocket Man
2|🚶🌕|Walking on the Moon|Moonlight Shadow|Space Oddity|Fly Me to the Moon
2|💡💡😵‍💫🚗|Blinding Lights|Shut Up and Drive|Diamonds|Umbrella
2|🎲🌐🧊|Rolling in the Deep|Ice Ice Baby|Poker Face|Like a Rolling Stone
2|🃏😐|Poker Face|Bad Romance|The Joker|Queen of Hearts
2|🛞💍👩‍🎤|Single Ladies|Marry You|Wannabe|Diamonds
2|😃😃👏|Happy|Smile|Good Life|Don't Worry, Be Happy
2|😟❌😀✅|Don't Worry, Be Happy|Happy|Hakuna Matata|I Will Survive
3|🕯️💨|Candle in the Wind|Dust in the Wind|Fire and Rain|Light My Fire
3|🐎🚫📛🏜️|A Horse with No Name|Wild Horses|Old Town Road|House of the Rising Sun
3|💨💧🎸|Smoke on the Water|Dust in the Wind|Bridge over Troubled Water|Riders on the Storm
3|🐺🐺🍽️|Hungry Like the Wolf|She Wolf|Werewolves of London|Eye of the Tiger
3|👓🕶️🌃|Sunglasses at Night|Night Fever|Boys of Summer|Blinding Lights
3|🌉💦😢|Bridge over Troubled Water|Smoke on the Water|Under the Bridge|Purple Rain
3|🇬🇧☎️📍|London Calling|Hanging on the Telephone|Englishman in New York|Call Me
3|🎩☂️🇬🇧🗽|Englishman in New York|London Calling|Empire State of Mind|New York, New York
3|🚶‍♀️☀️😁|Walking on Sunshine|Here Comes the Sun|Walk of Life|Walk This Way
3|⚠️🐺|Attenti al lupo|Il gatto e la volpe|La gatta|Hungry Like the Wolf
3|🎖️👨‍✈️⭐|Generale|Capitani coraggiosi|Il disertore|Soldi
3|🗺️🚫📍|L'isola che non c'è|Messico e nuvole|Il mio nome è mai più|Vengo dalla luna
1|💰💰💰|Soldi|Quando i bambini fanno oh|Money, Money, Money|Rolls Royce
1|👩👉🙋🇮🇹🤌|Mamma Mia|Bella ciao|L'italiano|Felicità
1|🐒🕺🧘|Occidentali's Karma|Andiamo a comandare|Vulcano|Una vita in vacanza
1|👶👶👶😮|I bambini fanno "oh"|Baby Shark|Girotondo|Il pulcino Pio
1|⬇️☀️🚲|Sotto questo sole|Vamos a la playa|Il cielo in una stanza|Un'estate al mare
1|👫🍷🥪😊|Felicità|Sarà perché ti amo|Una vita in vacanza|Ci sarà
1|☂️🏖️🌊👙|Un'estate al mare|Sapore di sale|Azzurro|Vacanze romane
2|🛵5️⃣0️⃣|50 Special|Vado al massimo|Marmellata n. 25|Vengo dalla luna
2|⛅🚪🛋️|Il cielo in una stanza|Ma il cielo è sempre più blu|Nel blu dipinto di blu|Tutti al mare
2|👨‍🚀🌌📻|Space Oddity|Rocket Man|The Final Countdown|Walking on the Moon
2|3️⃣🐦🐦🐦|Three Little Birds|Freebird|Blackbird|Fly Me to the Moon
2|🌍🌧️🥁|Africa|Purple Rain|Waka Waka|Shape of You
2|🐱🦊🤝💰|Il gatto e la volpe|La gatta|Volevo un gatto nero|Attenti al lupo
2|🏛️🛵💑🍦|Vacanze romane|Roma capoccia|L'italiano|Un'estate al mare
3|🏠🌅|House of the Rising Sun|Here Comes the Sun|Our House|Walking on Sunshine
3|👠👠🔵|Blue Suede Shoes|Blue Moon|Dancing Queen|Blueberry Hill
3|🔥🎹🔥|Great Balls of Fire|Light My Fire|Piano Man|Ring of Fire
3|💍🔥|Ring of Fire|Great Balls of Fire|Single Ladies|Light My Fire
3|🎹👨|Piano Man|Rocket Man|Tiny Dancer|Great Balls of Fire
3|💃🤏|Tiny Dancer|Dancing Queen|Piano Man|Billie Jean
3|🚀👨|Rocket Man|Space Oddity|Piano Man|Starman
3|⭐👨|Starman|Rocket Man|Piano Man|Superman
3|🌊🌊🛹🇺🇸|Surfin' U.S.A.|Born in the U.S.A.|California Gurls|Hotel California`.split('\n').map(r => { const [d, q, ...o] = r.split('|'); return { d: +d, c: 24, q, o }; });
