# Yesim Caglar, portfolio

Static website, no build step. Open `index.html` through any web server.

- `content.js`: every project, text and picture list. Edit this to change or add work.
- `world.js`: the dragon, the stone and the plant made of light (WebGL2, no libraries).
- `app.js`: page behaviour. `style.css`: look. `fonts/`: Grenze Gotisch and Archivo (SIL Open Font License 1.1), self-hosted.
- `img/`: pictures. Names ending in `-t` are smaller versions used in lists. `img/new/`: EVOKE, Mandala, Solidarity stacks, Yu Lung Art.

## Adding a project
1. Put the pictures in `img/` and a 1200 x 1500 cover named `mk-<id>.webp`, plus a smaller `mk-<id>-t.webp`.
2. Add their sizes to `DIMS` and a new entry to `P` in `content.js`. Pictures over 1200 px need a `-t` version.

- The game (`oyun/`) section in Other: characters and stills are `GAME` and `SHOTS` in `content.js`, pictures in `img/game/`.

Publishing: GitHub, Settings, Pages, Deploy from a branch, `main` / root.

- `play.js`: the music button and the last screen, where visitors steer the dragon to eat jade. `audio/jade-water.mp3`: original music made for this site.
