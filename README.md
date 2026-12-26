# AFK

Ein Bildschirmschoner als Webseite: 25 Szenen, live im Browser berechnet. Zu sehen auf [afk.pr1m3.de](https://afk.pr1m3.de).

| Welt | Szenen |
| --- | --- |
| Anime | Mondklinge, Neonstadt, Aura, Kometennacht |
| Gaming | Pixel-Ritter, Arcade-Schlacht, Retro-Raser, Gravbahn |
| Kosmos und Natur | Schwarzes Loch, Orbit, Galaxie, Vulkan, Schneegipfel, Sturm auf See, Tiefsee, Warp, Polarlicht, Wolkenflug, Gewitterregen, Flüssige Seide |
| Farb-Hintergründe | Farbfluss, Lavalampe, Lichtwellen, Würfelmeer, Kaleidoskop |

Dazu bewegte eigene Fotos.

## Funktionen

- **Farben:** 15 Farbthemen für alle Szenen, darunter „Farbspiel“, „Nach Tageszeit“ und drei eigene Farben
- **Uhr:** schlank, kräftig, digital, mit Zeigern oder in Worten, dazu Platz, Größe, eigener Text und Countdown
- **Bild:** Tempo, Helligkeit, Lichtschein, Filmkorn, Kinobalken, nachts dunkler, Blitze aus, Qualität bis 16K
- **Ablauf:** Welten, Favoriten, Wechselzeit, zufällige Reihenfolge, Portal oder weiches Überblenden
- **Klang:** passend zur Szene, vollständig im Browser erzeugt
- **Eigene Fotos:** langsam bewegt, bleiben im Browser

## Bedienung

| Taste | Wirkung |
| --- | --- |
| `F` oder Doppelklick | Vollbild |
| `←` `→` | Szene wechseln |
| `1` bis `9` | Szene direkt wählen |
| `C` | Farbthema wechseln |
| `U` | Uhr ein oder aus |
| `M` | Klang ein oder aus |
| `L` | Favorit |
| `H` | Menü |
| `B` | Bild speichern |
| Leertaste | Pause |

Eine Szene direkt öffnen: Kennung anhängen, z. B. `https://afk.pr1m3.de/#polar`.

**Hinweis:** Einige Szenen und das Portal enthalten helle Lichteffekte und Blitze. „Blitze aus“ steht im Menü unter „Bild“.

## Bildqualität

- **Automatisch:** Auflösung und Kantenglättung passen sich der Grafikkarte an.
- **4K, 8K, 16K:** Jeder Bildpunkt wird so oft abgetastet, wie es der gewählten Auflösung entspricht (bis 64-mal). Schafft die Grafikkarte das nicht flüssig, rechnet sie im Lauf mit weniger Abtastungen.
- **Pause:** Das Standbild wird Schritt für Schritt bis zur vollen Stufe nachgerechnet. Den Stand zeigt das Menü unter „Mehr“.

## Technik

- Statische Dateien, kein Build, keine Abhängigkeiten, keine Anfragen an fremde Server
- Szenen als GLSL-Shader (WebGL 1), Pixel-Spiele, Figur, Auto, Bäume und Schilder auf 2D-Leinwänden
- Farbthema, Lichtschein und Filmkorn in einer Nachbearbeitung
- Einstellungen liegen im `localStorage`, eigene Fotos in der `IndexedDB` des Browsers

Lokal starten: `index.html` im Browser öffnen.

### Eigene Szene hinzufügen

1. In `index.html` einen Block `<script id="name" type="x-shader">` mit `vec3 scene(vec2 p)` anlegen. `T` ist die Zeit, `S` ein Zufallswert, `cA` bis `cD` sind die Farben des Themas, `F` ist 0 bei „Blitze aus“. Hilfsfunktionen stehen im Block `lib`.
2. In `list` eintragen: `['name','Anzeigename',Tempo,'anime|game|natur|farbe']`.

## Lizenz

Code unter [MIT](LICENSE). Schrift Sora unter der [SIL Open Font License](schrift/OFL.txt).
