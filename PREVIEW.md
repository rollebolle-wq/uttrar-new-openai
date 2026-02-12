# Förhandsvisning av projektet

Det här repositoryt innehåller en React + Vite-webb med tema **"Uttrarnas värld"**.

## Hur sidan ser ut (översikt)

1. **Hero-sektion**
   - En stor helbreddsbild med en utter i bakgrunden.
   - Rubriken **"Uttrarnas värld"**.
   - Underrubrik: *"Upptäck de mest fascinerande och lekfulla djuren i våra vattendrag"*.

2. **Faktasektion (kort-grid)**
   - Rubrik: **"Visste du att..."**
   - Introtext om att uttrar är fascinerande varelser.
   - Sex faktakort med bilder och beskrivningar, bland annat om:
     - Lekfulla uttrar
     - Sjöuttrar som håller tassar när de sover
     - Verktygsanvändning med stenar
     - Simhastighet upp till 12 km/h
     - Sociala familjegrupper
     - Dykförmåga upp till åtta minuter

3. **Footer**
   - En avslutande sidfotskomponent.

## Tekniskt

- Byggt med: Vite, React, TypeScript, Tailwind och shadcn-ui.
- Startsida komponerar tre huvuddelar: `HeroSection`, `FactsSection`, `Footer`.

## Köra lokalt

```bash
npm install
npm run dev
```

> Obs: I den här exekveringsmiljön kunde dependency-installationen inte slutföras p.g.a. `403 Forbidden` mot npm-registret.
