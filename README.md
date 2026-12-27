# clipora-videos

KI-Story-Videos im Klötzchen-Stil mit Milo und Lia. Fertige Videos: `videos/`, Quellcode je Folge: `studio/folge-XX/`.

## Neue Folge bauen
1. Letzten Folgen-Ordner kopieren, darin `npm i three @fontsource/lilita-one` und `pip install piper-tts soundfile scipy`
2. Stimmen (CC0) nach `tts/` entpacken: `vits-piper-de_DE-thorsten-high` und `vits-piper-de_DE-kerstin-low` (`.tar.bz2`, Release `tts-models` von k2-fsa/sherpa-onnx)
3. Sätze in `say.py`, `python3 say.py` erzeugt `voice.wav` und `timing.json`
4. Szenen je Satz in `film.js` (`scene(t)`), Sounds in `mix.py`, dann `python3 mix.py`
5. `mkdir -p frames test`; Testbilder: `node render.cjs test 1,5,10`; alles: `node render.cjs full` (dauert mehrere Minuten)
6. `ffmpeg -framerate 30 -i frames/%05d.jpg -i mix.wav -c:v libx264 -crf 17 -pix_fmt yuv420p -c:a aac -b:a 192k -af loudnorm=I=-14:TP=-1.5 -ar 44100 -shortest -movflags +faststart folge.mp4`

## Folgen
| Nr. | Regel der Stadt | Pointe |
|---|---|---|
| 1 | Jedes Wort kostet 10 Euro | Lias drei Wörter: Du hast Mundgeruch |
| 2 | Du wächst mit jeder Lüge | Auch Lia ist riesig: "Milo, du riechst super" |
| 3 | Jeder sieht deine Gedanken | Milo denkt an Käse, Lia: "Daher kommt der Geruch!" |
