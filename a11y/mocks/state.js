// Nep-gebruiker voor de toegankelijkheidstest. Wordt alleen gebruikt door vite.a11y.config.js.
export const fakeUser = { uid: 'a11y-test', email: 'test@example.com', displayName: 'Test' }

export const fakeProfiel = {
  naam: 'Sam',
  achternaam: 'Jansen',
  organisatie: 'Testtheater',
  functie: 'Programmeur',
  discipline: 'Programmeur / curator / artiest / educator',
  rol: 'Programmeur / curator / artiest / educator',
  kennisNiveauStart: 3,
  eersteModule: 1,
  voortgang: { 1: true, 2: true },
  modulesUnlocked: [1],
  allUnlocked: true,
  welkomGezien: true,
  profielType: 'Kijker',
  inCheckAntwoorden: {},
  reflecties_1: {},
  actie_1: 'een prikkelwijzer maken',
}

// Uitgelogd op /login, of op elke pagina met ?uitgelogd in de URL
export const isLoggedOut = () => typeof window !== 'undefined' && (window.location.pathname.startsWith('/login') || window.location.search.includes('uitgelogd'))
