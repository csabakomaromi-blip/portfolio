# Komáromi Csaba – portfólió

Személyes szakmai portfólió: grafikai tervezés, kiadványszerkesztés, weboldalak.
Cél-domain: **komaromicsaba.hu**

## Felépítés

A honlap tiszta HTML- és CSS-fájlokból áll. Nincs hozzá szükség programcsomagokra,
adatbázisra vagy fordításra.

```
site/                      ← maga a honlap (ezt szolgálja ki a tárhely)
  index.html               ← főoldal
  portfolio/index.html     ← portfólió
  portfolio/lassu-ebredes/ ← esettanulmány
  szolgaltatasok/          ← szolgáltatások
  rolam/                   ← rólam
  kapcsolat/               ← kapcsolat
  404.html                 ← „nem található” oldal
  assets/css/styles.css    ← minden stílus egy helyen (színek a fájl elején)
  assets/fonts/            ← Inter Tight, Alegreya (SIL OFL licenc)
  assets/img/              ← képek WebP-ben, projektenként külön mappában
  assets/js/menu.js        ← mobilmenü
wrangler.jsonc             ← Cloudflare-beállítás (csak statikus fájlok)
```

## Megtekintés a saját gépen

A belső hivatkozások mappanévre végződnek (pl. `portfolio/`), mert a Cloudflare így
szolgálja ki az oldalakat. Ezért a saját gépen egy egyszerű helyi kiszolgálóval érdemes
megnézni: a `site` mappában futtasd a `python -m http.server 8000` parancsot, majd nyisd
meg a böngészőben a `http://localhost:8000/` címet. (Dupla kattintással is megnyílik
bármelyik oldal, de a menü ekkor mappalistát mutat.)

## Közzététel

A honlap a Cloudflare ingyenes csomagjával fut (Workers Static Assets). A Cloudflare
a GitHub `main` ágának minden változása után automatikusan frissíti az élő oldalt.
Bármely más statikus tárhelyre is feltölthető: elég a `site` mappa tartalma.

## Mentés

- A forráskód a GitHubon és a saját számítógépen is megvan.
- Minden fejlesztési szakasz után teljes ZIP-mentés is készül.
- A korábbi Next.js-változat a `nextjs-archiv` ágon / címkén érhető el.
