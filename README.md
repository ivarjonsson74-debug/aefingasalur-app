# Æfingasalur v4.4 · PWA-pakki (macOS + iPadOS + Android)

Þessi mappa inniheldur tilbúið, **100% staðbundið (*offline-first*) vefapp** með öllum 6 lifandi áheyrendum (`P0–P5`), glósuakkerum, *Án texta* upprifjunarham, `Screen Wake Lock`, rafhlöðuvörn og ströngum CSP (`connect-src 'none'`).

## Skrár í pakkanum
- `index.html` — Æfingasalur v4.4 (~2,3 MiB upphafshleðsla; myndskeið hlaðast eftir þörf úr `clips/`).
- `clips/p0_idle.mp4` … `p5_frown.mp4` — 24 þjöppuð H.264 myndskeið (1,95 MiB samtals) sem geymast í varanlegu miðlaskyndiminni.
- `manifest.webmanifest` — nafn, litir, flýtileiðir (*Fyrirlestur* / *Við myndavél*) og tákn.
- `sw.js` — *offline-first* Service Worker (`aefingasalur-pwa-v8` + `aefingasalur-media-v1`) með `206 Partial Content` stuðningi fyrir Safari/iPadOS.
- `icon-192.png`, `icon-512.png`, `icon-512-maskable.png`, `apple-touch-icon.png` — apptákn.

## Uppsetning (macOS, iPadOS og Android)
1. **Hýsing (aðeins til að sækja skrárnar einu sinni yfir HTTPS — engin gögn fara á netþjón):**
   - **GitHub Pages** eða **Cloudflare Pages** (*Direct Upload* á `pwa/` möppuna).
2. **Mac (macOS Sonoma+):** Opnaðu slóðina í **Safari → File → Add to Dock…**.
3. **iPad (iPadOS 16.4+ / 18.4+ ráðlagt):** Opnaðu slóðina í **Safari → Share → Add to Home Screen**. Virkar fullkomlega í flugstillingu eftir fyrstu opnun.
4. **Android (Chrome):** Opnaðu slóðina í **Chrome → ⋮ → Add to Home screen / Install app**.
