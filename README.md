# Cubimera — Fotózd le. Kapd meg a pontos térfogatot.

A **Cubimera** iOS-alkalmazás landing oldala. Az app lényege egy mondatban:
**lefotózod a tárgyat, körbeszkenneled, és megkapod a térfogatát meg a
méreteit** — olyan matekkal, ami szól, ha valami nem stimmel.

![React](https://img.shields.io/badge/React-19-61dafb?logo=react&logoColor=black)
![Vite](https://img.shields.io/badge/Vite-8-646cff?logo=vite&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind-4-38bdf8?logo=tailwindcss&logoColor=black)
![TypeScript](https://img.shields.io/badge/TypeScript-3178c6?logo=typescript&logoColor=white)
![License](https://img.shields.io/badge/License-MIT-0e7490)

## Miről szól az oldal

Papírhangulatú, balra zárt one-pager — két szín, egy betűcsalád, hajszálvonalak.
Magyarul és angolul (HU/EN váltó a fejlécben), sötét móddal indul tiszta
fekete háttérrel — de van világos mód is; a nyelv és a téma megjegyződik.
Sorrendben:

- **Hero** — „Fotózd le. Kapd meg a pontos térfogatot." Mellette az app
  eredményképernyője iPhone-keretben, valódi példával (henger: r = 2,5 cm,
  m = 5 cm → V = 98,2 cm³). Az egyetlen CTA itt egy email-feliratkozó.
- **Hogyan működik** — 3 lépés (fotó → körbeszkennelés → eredmény), mindegyik
  mellett az app valódi képernyője vektoros iPhone-keretben.
- **Labor** — 6 testcsalád forgatható three.js-modellel, élő térfogat- és
  felszínszámítással (az app képleteivel).
- **Fizika** — 3 interaktív törvényszimuláció (hajítás, inga, szabadesés)
  valós idejű SVG-animációval.
- **Bizonyíték** — kipróbálható ellenőrzés-demo az app valódi logikájával:
  beállított méret vs. szenzoros mérés, 15% felett „ellentmondó adatok".
- **Kinek szól** — három konkrét helyzet: házifeladat, barkácsolás, tanterem.
- **GYIK** — pontosság, iPhone-kompatibilitás, fotók sorsa, ár, fiók.
  Natív `details`/`summary` elemekkel.
- **Feliratkozás + lábléc** — email-form (a leveleződdel küldi el a
  jelentkezést), kapcsolat, adatvédelmi sor.

## Tech röviden

React + TypeScript + Vite, Tailwind CSS 4, Lucide ikonok. A belépés-animációk
egy ~30 soros IntersectionObserver-hook (`src/lib/reveal.tsx`); a Labor
three.js-modellje külön lazy chunkban töltődik, csak ha odagörgetsz. A
hibaoldalak önálló statikus HTML-fájlok (`public/error/`, kódonként egy).

```
public/
  404.html        # vékony átirányító /error/404.html-re
  error/          # 400…504, önálló oldalak, világos móddal
  favicon.svg     # Cubimera kocka-mark
  og.png          # Open Graph kép (a heroról)
src/
  components/
    Nav.tsx       # fejléc + mobilmenü
    Hero.tsx      # állítás + feliratkozó + iPhone
    HowItWorks.tsx# 3 lépés, váltakozó elrendezés
    Lab.tsx       # 6 test, forgatható three.js + élő számok
    Physics.tsx   # 3 törvényszimuláció SVG-animációval
    SolidViewer.tsx # three.js nézegető (lazy chunk)
    Proof.tsx     # interaktív ellenőrzés-demo
    Audience.tsx  # 3 célhelyzet
    Faq.tsx       # natív lenyílók
    Final.tsx     # záró CTA + lábléc
    Signup.tsx    # email-form (CONTACT_EMAIL egy helyen)
    Phone.tsx     # iPhone SVG-keret + 3 app-képernyő
  lib/
    reveal.tsx    # görgetéses belépés + közelség-figyelés
    solids.ts     # térfogat/felszín képletek (az appból)
    theme.ts      # világos/sötét mód megosztott állapota
    i18n.tsx      # HU/EN szótár + nyelvváltó állapota
  App.tsx         # összerakás + error-átirányítások
```

## Licenc

MIT — lásd [LICENSE](LICENSE).
