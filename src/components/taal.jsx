// Engelse vaktermen in Nederlandse tekst krijgen lang="en",
// zodat schermlezers ze met Engelse uitspraak voorlezen.
const TERMEN = [
  'aesthetics of access', 'creative access', 'agents for change', 'agent for change',
  'relaxed performances', 'relaxed performance', 'relaxed venue', 'uptight performance',
  'access riders', 'access rider', 'deaf performers', 'deaf performer', 'deaf gain',
  'skills-based', 'open mind', 'the festival of rights', 'young company', 'disabled and here', 'mind the difference',
]
const patroon = new RegExp(`(${TERMEN.map((t) => t.replace(/[-]/g, '\\-')).join('|')})`, 'gi')

export function metEngels(tekst) {
  if (typeof tekst !== 'string') return tekst
  const delen = tekst.split(patroon)
  if (delen.length === 1) return tekst
  return delen.map((deel, i) => (i % 2 === 1 ? <span key={i} lang="en">{deel}</span> : deel))
}
