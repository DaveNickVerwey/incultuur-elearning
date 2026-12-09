# InCultuur Boost

E-learning platform over toegankelijkheid en inclusie in de Haagse cultuursector. Ontwikkeld door Astrolads voor InCultuur Den Haag / Gemeente Den Haag.

- **Live:** https://incultuurboost.nl
- **Doelgroep:** cultuurprofessionals (makers, communicatie, HR, productie)
- **Status:** pilot, draait live, inhoud wordt nog doorontwikkeld

## Tech stack

| Onderdeel | Keuze |
|---|---|
| Frontend | React 19 + Vite |
| Routing | React Router |
| Auth + database | Firebase (Auth + Firestore) |
| Hosting | Vercel, auto-deploy vanuit `main` |
| Domein + DNS | Hostnet (beheer: Astrolads) |
| State | React hooks, geen externe state management |

## Lokaal opstarten

```bash
npm install
npm run dev
```

De dev server draait op http://localhost:5173 (of 5174 als 5173 bezet is).

De Firebase-config staat in `src/firebase.js`, een `.env` is niet nodig. Die config is geen geheim: de beveiliging van de data zit in de Firestore-rules (Firebase console → Firestore → Rules).

Overige scripts:

```bash
npm run build     # productiebuild naar dist/
npm run preview   # productiebuild lokaal bekijken
npm run lint      # ESLint
```

### Toegankelijkheid testen

```bash
npm run preview:a11y
```

Dit start een testversie op http://localhost:4173 waarin Firebase is vervangen door een nep-gebruiker (`a11y/mocks/`). Zo kun je ook de pagina's achter de login meten met Lighthouse of axe, zonder in te loggen en zonder echte data aan te raken. Doel: score 100 op toegankelijkheid, op mobiel en desktop.

## Deployen

**Een push naar `main` staat binnen ongeveer een minuut live op incultuurboost.nl.**

Werk daarom in een branch:

```bash
git checkout -b mijn-wijziging
# ... wijzigingen ...
git add .
git commit -m "Korte beschrijving"
git push -u origin mijn-wijziging
```

Elke branch en pull request krijgt automatisch een preview-URL van Vercel. Controleer die, en merge daarna naar `main`. De status van deploys staat op vercel.com in het team "Astrolads".

`vercel.json` stuurt alle paden naar `index.html`, zodat React Router de routes afhandelt.

## Projectstructuur

```
src/
├── App.jsx                  Routes + ProtectedRoute (auth guard)
├── firebase.js              Firebase init (auth + db)
├── modulesData.js           Verzamelt module1 t/m 4
├── module1.js … module4.js  Inhoud per module
├── pages/
│   ├── Login.jsx
│   ├── Profiel.jsx          Onboarding-formulier
│   ├── Basiskennis.jsx      3-stappen intro (/basiskennis/:stap)
│   ├── ModulesUitleg.jsx    Uitleg over de modules
│   ├── Dashboard.jsx        Hoofdpagina na inloggen
│   ├── Module.jsx           Alle 4 modules via /module/:nr
│   ├── MijnProfiel.jsx
│   ├── TipsEnTools.jsx
│   ├── Verdieping.jsx
│   ├── Bewijs.jsx           Bewijs van deelname (print/PDF)
│   ├── Contact.jsx, Faq.jsx, Privacy.jsx
│   ├── Welkom.jsx           InCheck quiz (niet gekoppeld in App.jsx)
│   ├── WelkomIntro.jsx      (niet gekoppeld in App.jsx)
│   └── MijnOrganisatie.jsx  Audit tool (niet gekoppeld in App.jsx)
├── components/
│   ├── Sidebar.jsx
│   └── doelgroepIconen.jsx  Dead code, wordt nergens geïmporteerd
└── badges.js                Dead code, badges zijn niet geïmplementeerd
```

### Gebruikersflow

`ProtectedRoute` in `App.jsx` stuurt gebruikers door op basis van hun Firestore-document:

1. Niet ingelogd → `/login`
2. Geen profiel (geen `naam`) → `/profiel`
3. Welkom nog niet gezien (`welkomGezien` ontbreekt) → `/basiskennis/1`
4. Anders → de gevraagde pagina

### Data

Firestore-collectie `gebruikers`: één document per gebruiker (sleutel is de `uid`), met profiel, voortgang, reflecties en feedback.

## Design

| Naam | Waarde | Gebruik |
|---|---|---|
| `groen` | `#00796F` | Primaire kleur (was `#00A99D`, dat haalde het contrast niet) |
| `groenDark` | `#1A3080` | Donkerblauw, ook voor tekst |
| Actie-oranje | `#E67E22` / `#A84F00` | Actie-scherm: licht voor randen, donker voor tekst en knoppen |
| Achtergrond | `#f4f2ee` | Warme crème |
| TIP | `#FDF0DC` | Kader, geel |
| VOORBEELD | `#E0F5F4` | Kader, teal |
| ONDERZOEK | `#EFEDFC` | Kader, paars |
| RICHTLIJNEN | `#E6EEFF` | Kader, blauw |

- Font: `system-ui, sans-serif`, er worden geen webfonts geladen.
- Teksten zijn Nederlands. Engelse termen (deaf performer, relaxed performance, access rider) horen `lang="en"` te krijgen.
- Geen em-dashes in teksten, gebruik komma's.
- Geen icoontjes: die zijn bewust verwijderd.

## Bewuste keuzes

- Het groene thema sluit aan bij de huisstijl van InCultuur.
- Alle 4 modules zijn vanaf het begin open (`allUnlocked = true` in Sidebar en Dashboard). Op basis van discipline wordt wel een eerste module aanbevolen.
- Reflectievragen staan elk op een eigen scherm (sinds oktober 2026, op verzoek van InCultuur).
- Het actie-scherm heeft een eigen oranje thema, los van de kennisstof.
- Het bewijs van deelname is geen officieel certificaat, maar een printvriendelijke PDF.

## DNS

Het domein staat bij Hostnet onder Astrolads. Instellingen voor Vercel:

- Root domein: A-record `216.198.79.1`
- `www`: CNAME `cname.vercel-dns.com`
- Geen AAAA-records (verwijderd om conflicten met Vercel te voorkomen)
- TXT-records voor e-mail blijven staan

## Openstaand

### Toegankelijkheid

1. Klikbare `div`s vervangen door `button`s met toetsenbordbediening
2. Groene tekst (`#00A99D`) vervangen door `groenDark` voor lopende tekst
3. Formulierlabels koppelen aan inputs (`htmlFor`). `Login.jsx` doet het al goed
4. ARIA-attributen toevoegen aan voortgangsbalken
5. Zichtbare focus-state voor knoppen
6. Focus trap in de mobiele sidebar

### Inhoud en code

- Foto's voor sub-stappen van module 2 en 3 koppelen (`subStapFotos`). Module 2 sub 1, 3 en 4 staan al in `src/assets/module2/`
- Foto Battersea Arts Centre: wacht op toestemming
- Dead code opruimen: `badges.js`, `components/doelgroepIconen.jsx`
- Er zijn geen tests en geen CI, behalve de auto-deploy van Vercel
