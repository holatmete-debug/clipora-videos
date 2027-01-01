# clipora-videos

KI-Story-Videos im Klötzchen-Stil mit Milo und Lia. Fertige Videos: `videos/`, Quellcode je Folge: `studio/folge-XX/`.

## Neue Folge bauen
1. Letzten Folgen-Ordner kopieren, darin `npm i three @fontsource/lilita-one` und `pip install piper-tts soundfile scipy`
2. Stimmen: `sherpa-onnx-supertonic-3-tts-int8-2026-05-11` (Release `tts-models`, MIT) und zur Kontrolle `sherpa-onnx-nemo-fast-conformer-ctc-be-de-en-es-fr-hr-it-pl-ru-uk-20k` (Release `asr-models`) von k2-fsa/sherpa-onnx nach `tts/` entpacken, dazu `pip install sherpa-onnx`
3. Sätze (`L`) und Pausen (`GAP`) in `say.py`, dann `python3 voice.py`: erzeugt `voice.wav` und `timing.json` und zeigt je Satz die Verständlichkeit (Ziel über 0.9; sonst Satz umformulieren). Milo = Stimme 5, Lia = Stimme 1. Die alten Piper-Stimmen nicht mehr verwenden.
4. Szenen je Satz in `film.js` (`scene(t)`), Sounds in `mix.py`, dann `python3 mix.py`
5. `mkdir -p frames test`; Testbilder: `node render.cjs test 1,5,10`; alles: `node render.cjs full` (dauert mehrere Minuten)
6. `ffmpeg -framerate 30 -i frames/%05d.jpg -i mix.wav -c:v libx264 -crf 17 -pix_fmt yuv420p -c:a aac -b:a 192k -af loudnorm=I=-14:TP=-1.5 -ar 44100 -shortest -movflags +faststart folge.mp4`

## Folgen
| Nr. | Regel der Stadt | Pointe |
|---|---|---|
| 1 | Jedes Wort kostet 10 Euro | Lias drei Wörter: Du hast Mundgeruch |
| 2 | Du wächst mit jeder Lüge | Auch Lia ist riesig: "Milo, du duftest super" |
| 3 | Jeder sieht deine Gedanken | Milo denkt an Käse, Lia: "Daher kommt der Geruch!" |
| 4 | Wer lacht, fliegt davon | Auf dem Mond wartet der Lehrer mit dem Mathetest |
| 5 | Zweiter Stil: dunkel, Strichmännchen (2D, rendert in 1 Minute, zusätzlich `npm i @fontsource/inter`), Erzähler = Stimme 6 | Du bist nicht faul, du bist müde |
