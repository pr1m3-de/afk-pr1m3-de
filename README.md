# AFK

Ein Bildschirmschoner als Webseite: 15 Szenen, live im Browser berechnet. Zu sehen auf [afk.pr1m3.de](https://afk.pr1m3.de).

| Welt | Szenen |
| --- | --- |
| Anime | Mondklinge, Neonstadt, Aura |
| Gaming | Pixel-Ritter, Arcade-Schlacht, Retro-Raser |
| Kosmos und Natur | Schwarzes Loch, Orbit, Schneegipfel, Sturm auf See, Warp, Polarlicht, Wolkenflug, Gewitterregen, Flüssige Seide |

## Bedienung

| Taste | Wirkung |
| --- | --- |
| `F` oder Doppelklick | Vollbild |
| `←` `→` | Szene wechseln |
| `1` bis `9` | Szene direkt wählen |
| `U` | Uhr ein oder aus |
| Leertaste | Pause |

Themenwelt, Wechselzeit und Bildqualität stehen im Menü. Es erscheint, sobald sich die Maus bewegt.

**Hinweis:** Einige Szenen und die Szenenwechsel enthalten helle Lichteffekte und Blitze.

## Bildqualität

- **Automatisch:** Auflösung und Kantenglättung passen sich der Grafikkarte an.
- **4K, 8K, 16K:** Jeder Bildpunkt wird so oft abgetastet, wie es der gewählten Auflösung entspricht (bis 64-mal). Schafft die Grafikkarte das nicht flüssig, rechnet sie im Lauf mit weniger Abtastungen.
- **Pause:** Das Standbild wird Schritt für Schritt bis zur vollen Stufe nachgerechnet. Die Zeile im Menü zeigt den Stand.

## Technik

- Statische Dateien, kein Build, keine Abhängigkeiten, keine Anfragen an fremde Server
- Szenen als GLSL-Shader (WebGL 1), Pixel-Spiele, Figur, Auto, Bäume und Schilder auf 2D-Leinwänden
- Lichtschein und Filmkorn in einer Nachbearbeitung
- Einstellungen liegen nur im `localStorage` des Browsers

Lokal starten: `index.html` im Browser öffnen.

### Eigene Szene hinzufügen

1. In `index.html` einen Block `<script id="name" type="x-shader">` mit `vec3 scene(vec2 p)` anlegen. `T` ist die Zeit, `S` ein Zufallswert, Hilfsfunktionen stehen im Block `lib`.
2. In `list` eintragen: `['name','Anzeigename',Tempo,'anime|game|natur']`.

## Lizenz

Code unter [MIT](LICENSE). Schrift Sora unter der [SIL Open Font License](schrift/OFL.txt).
