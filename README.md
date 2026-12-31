# Æfingasalur v4 · PWA-pakki (macOS + iPadOS + Android)

Þessi mappa inniheldur tilbúið, **100% staðbundið (*offline-first*) vefapp** með öllum 6 lifandi áheyrendum (`P0–P5`), glósuakkerum, *Án texta* upprifjunarham, `Screen Wake Lock`, rafhlöðuvörn og ströngum CSP (`connect-src 'none'`).

## Skrár í pakkanum
- `index.html` — Æfingasalur v4.3 með öllu innfelldu (6 × 4 þjöppuð H.264 myndskeið með latri `Blob`-afkóðun + kyrrmyndaval + villufallbak).
- `manifest.webmanifest` — nafn, litir, flýtileiðir (*Fyrirlestur* / *Við myndavél*) og tákn.
- `sw.js` — *cache-first* Service Worker (`aefingasalur-pwa-v7`) sem geymir appið staðbundið og uppfærist sjálfkrafa milli lota.
- `icon-192.png`, `icon-512.png`, `icon-512-maskable.png`, `apple-touch-icon.png` — apptákn.

## Uppsetning (macOS, iPadOS og Android)
1. **Hýsing (aðeins til að sækja skrána einu sinni yfir HTTPS — engin gögn fara á netþjón):**
   - **GitHub Pages** eða **Cloudflare Pages** (*Direct Upload* á `pwa/` möppuna).
2. **Mac (macOS Sonoma+):** Opnaðu slóðina í **Safari → File → Add to Dock…**.
3. **iPad (iPadOS 16.4+ / 18.4+ ráðlagt):** Opnaðu slóðina í **Safari → Share → Add to Home Screen**. Virkar fullkomlega í flugstillingu eftir fyrstu opnun.
4. **Android (Chrome):** Opnaðu slóðina í **Chrome → ⋮ → Add to Home screen / Install app**.
