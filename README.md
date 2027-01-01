# AFK

Ein Bildschirmschoner als Webseite: 48 Szenen, live im Browser berechnet. Zu sehen auf [afk.pr1m3.de](https://afk.pr1m3.de).

| Welt | Szenen |
| --- | --- |
| Anime | Mondklinge, Neonstadt, Aura, Kometennacht, Drachenflug, Duell im Schnee, Mech im Regen |
| Gaming | Pixel-Ritter, Arcade-Schlacht, Retro-Raser, Gravbahn, Pixel-Rennen |
| Kosmos und Natur | Schwarzes Loch, Orbit, Galaxie, Vulkan, Schneegipfel, Sturm auf See, Tiefsee, Versunkene Ruinen, Gewitterzelle, Warp, Polarlicht, Wolkenflug, Gewitterregen, Flüssige Seide |
| Jahreszeiten | Silvesterhimmel, Weihnachtsdorf, Himmelslaternen, Frühlingsfeld, Sommerstrand, Herbstsee, Spuknacht |
| Ruhe | Baum im Wind (Frühling, Sommer, Herbst, Winter und als Jahreslauf), Kaminfeuer, Kerzenschein, Aquarium, Koiteich, Wasserfall |
| Farb-Hintergründe | Farbfluss, Lavalampe, Lichtwellen, Würfelmeer, Kaleidoskop |

Dazu bewegte eigene Fotos.

## Funktionen

- **Silvester:** ab 23:55 Uhr wechselt AFK zum Silvesterhimmel, zählt die letzte Minute herunter und lässt um Mitternacht die Jahreszahl als Feuerwerk aufsteigen. Vorab ausprobieren: Menü „Mehr“, „Jahreswechsel proben“ (November bis Januar)
- **Festtage:** passende Szene zum Start an Nikolaus, Weihnachten, Silvester, Neujahr und Halloween, abschaltbar unter „Bild“
- **Passt gerade:** eigene Auswahl mit Szenen zur Jahreszeit
- **Farben:** 15 Farbthemen für alle Szenen, darunter „Farbspiel“, „Nach Tageszeit“ und drei eigene Farben
- **Uhr:** schlank, kräftig, digital, mit Zeigern oder in Worten, dazu Platz, Größe, eigener Text und Countdown
- **Bild:** Kamerafahrt, Tempo, Helligkeit, Lichtschein, Filmkorn, Kinobalken, nachts dunkler, Blitze aus, Qualität 720p, 2K, 4K oder 8K
- **Ablauf:** Welten, Favoriten, Wechselzeit, zufällige Reihenfolge, sechs Übergänge (Portal, weich, Glut, Lichtklinge, Kacheln, Tinte), auf Wunsch abwechselnd
- **Listen:** eigene Abläufe mit Dauer und Farbthema je Szene, teilbar per Link
- **Licht und Wetter:** Licht nach Tageszeit, dazu Schnee, Regen, Laub, Blüten, Glühwürmchen, Konfetti oder Funkenflug, auf Wunsch passend zur Jahreszeit
- **Klang:** passend zur Szene, vollständig im Browser erzeugt
- **Musik:** Szenen reagieren auf das Mikrofon oder den Ton eines Browser-Tabs. Ausgewertet wird nur auf dem Gerät, nichts wird aufgenommen oder übertragen.
- **Mehrere Bildschirme:** ein gemeinsames Bild über alle offenen AFK-Fenster (Menü „Mehr“)
- **App:** installierbar und offline nutzbar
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

**Hinweis:** Einige Szenen (auch das Feuerwerk) und Übergänge enthalten helle Lichteffekte und Blitze. „Blitze aus“ steht im Menü unter „Bild“.

## Bildqualität

- **Automatisch:** Auflösung und Kantenglättung passen sich der Grafikkarte an.
- **720p, 2K, 4K, 8K:** So groß wird gerechnet, höchstens. Liegt die Wahl über der Bildschirmauflösung, wird jeder Bildpunkt entsprechend öfter abgetastet (bis 64-mal).
- **Automatisch flüssig, feste Wahl scharf:** Ein Regler misst Bildabstand und, wo möglich, die Zeit der Grafikkarte. Automatisch wählt er je Szene die höchste Bildgüte, die ohne Aussetzer läuft, und merkt sie sich. Bei fester Qualität bleibt das Bild scharf, auf langsamen Geräten sinkt dafür die Bildrate. Kleiner gerechnete Bilder werden scharf hochgerechnet.
- **Pause:** Das Standbild wird Schritt für Schritt bis zur vollen Stufe nachgerechnet. Den Stand zeigt das Menü unter „Mehr“.

## Technik

- Statische Dateien, kein Build, keine Abhängigkeiten, keine Anfragen an fremde Server
- Szenen als GLSL-Shader (WebGL 1), Pixel-Spiele, Figur, Auto, Bäume und Schilder auf 2D-Leinwänden
- Welten „Ruhe“ und „Jahreszeiten“: Kulissen als 3D-Modelle vorab mit echter Lichtberechnung gerendert (`bilder/`, erst bei Bedarf geladen), Bewegung, Wasser und Wetter im Shader. Das Kaminfeuer ist eine kleine Strömungsrechnung auf der Grafikkarte.
- „Gewitterregen“: Jeder Tropfen wird einzeln berechnet. Berühren sich zwei, fließen sie zu einem zusammen, werden sie zu schwer, laufen sie los und wischen eine Spur frei.
- Freie Vorlagen (CC0) in den gerenderten Kulissen: Steine, Felsen, Statue, Tor, Laterne, Baum und Himmelslicht von [Poly Haven](https://polyhaven.com), Häuser, Grabsteine und Personen von [Mint](https://mint.gg/free-3d-models).
- Farbthema, Licht, Wetter, Lichtschein und Filmkorn in einer Nachbearbeitung
- `sw.js` hält die Seite offline bereit. Bei jeder Änderung an `index.html` den Namen in `LAGER` ändern.
- Einstellungen liegen im `localStorage`, eigene Fotos in der `IndexedDB` des Browsers

Lokal starten: im Ordner `python3 -m http.server` ausführen und `http://localhost:8000` öffnen. Ohne Webserver läuft alles außer den Welten „Ruhe“ und „Jahreszeiten“.

### Eigene Szene hinzufügen

1. In `index.html` einen Block `<script id="name" type="x-shader">` mit `vec3 scene(vec2 p)` anlegen. `T` ist die Zeit, `S` ein Zufallswert, `cA` bis `cD` sind die Farben des Themas, `F` ist 0 bei „Blitze aus“. Hilfsfunktionen stehen im Block `lib`.
2. In `list` eintragen: `['name','Anzeigename',Tempo,'anime|game|natur|jahr|ruhe|farbe']`.

## Lizenz

Code unter [MIT](LICENSE). Schrift Sora unter der [SIL Open Font License](schrift/OFL.txt).
