# Quizzarello

Gioco a quiz in stile televisivo, da giocare in famiglia. Uno schermo (TV, tablet o telefono) mostra le domande, i telefoni rispondono.

- `domande.js`, `domande2.js`, `domande3.js`: tutte le domande
- `personali.js`, `personali2.js`: domande su di voi e votazioni
- `profili.js`: personaggi disegnati della famiglia (solo soprannomi, mai foto)
- `scenette.js`: siparietti a figura intera di fine partita
- `date.js`: fatti con le date; `melodie.js`: melodie di pubblico dominio
- `gioco.js`: regole, punti e pagine
- `rete.js`: collegamento fra i dispositivi, tramite i server MQTT pubblici di EMQX e HiveMQ
- `manifest.json`, `sw.js`, `icona-*.png`: app installabile (prima la rete, copia locale solo se manca)
- `battute.js`: le frasi del presentatore
- `disegni.js` e `stile.css`: personaggi e grafica

I messaggi passano da server pubblici: usare solo nomi o soprannomi.

Librerie incluse: [MQTT.js](https://github.com/mqttjs/MQTT.js) 5.10.1 e [qrcode-generator](https://github.com/kazuhikoarase/qrcode-generator) 1.4.4, entrambe con licenza MIT.

Si gioca qui: https://llailes-prog.github.io/quizzarello/
