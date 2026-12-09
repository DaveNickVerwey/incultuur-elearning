import { useNavigate } from 'react-router-dom'
import { auth, db } from '../firebase'
import { useAuthState } from 'react-firebase-hooks/auth'
import { doc, getDoc } from 'firebase/firestore'
import { useEffect, useRef, useState } from 'react'
import { signOut } from 'firebase/auth'
import logo from '../assets/InCultuur-community.webp'

const groen = '#00796F'
const groenDark = '#1A3080'

const moduleData = [
  { titel: 'Makers van cultuur' },
  { titel: 'Makers van bereik' },
  { titel: 'Makers van samenwerking' },
  { titel: 'Makers van mogelijkheden' },
]

function Sidebar({ actief, voortgang = {}, profiel: profielProp }) {
  const [user] = useAuthState(auth)
  const [profiel, setProfiel] = useState(profielProp || null)
  const [modulesOpen, setModulesOpen] = useState(true)
  const [mobielOpen, setMobielOpen] = useState(false)
  const [isMobiel, setIsMobiel] = useState(window.innerWidth < 768)
  const navigate = useNavigate()
  const menuKnopRef = useRef(null)
  const sluitKnopRef = useRef(null)
  const paneelRef = useRef(null)
  const wasOpen = useRef(false)

  // Mobiel menu: focus naar binnen bij openen, terug naar de menuknop bij sluiten,
  // Escape sluit, en Tab blijft binnen het menu (focus trap).
  useEffect(() => {
    if (!isMobiel) return
    if (mobielOpen) {
      wasOpen.current = true
      sluitKnopRef.current?.focus()
      const onKey = (e) => {
        if (e.key === 'Escape') { setMobielOpen(false); return }
        if (e.key !== 'Tab' || !paneelRef.current) return
        const f = paneelRef.current.querySelectorAll('a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])')
        if (!f.length) return
        const eerste = f[0], laatste = f[f.length - 1]
        if (e.shiftKey && document.activeElement === eerste) { e.preventDefault(); laatste.focus() }
        else if (!e.shiftKey && document.activeElement === laatste) { e.preventDefault(); eerste.focus() }
      }
      document.addEventListener('keydown', onKey)
      return () => document.removeEventListener('keydown', onKey)
    } else if (wasOpen.current) {
      wasOpen.current = false
      menuKnopRef.current?.focus()
    }
  }, [mobielOpen, isMobiel])

  useEffect(() => {
    const check = () => setIsMobiel(window.innerWidth < 768)
    window.addEventListener('resize', check)
    return () => window.removeEventListener('resize', check)
  }, [])

  useEffect(() => {
    if (profielProp) { setProfiel(profielProp); return }
    if (!user) return
    const haalProfiel = async () => {
      const ref = doc(db, 'gebruikers', user.uid)
      const snap = await getDoc(ref)
      if (snap.exists()) setProfiel(snap.data())
    }
    haalProfiel()
  }, [user, profielProp])

  const handleUitloggen = async () => {
    await signOut(auth)
    navigate('/login')
  }

  const afgerond = Object.values(voortgang).filter(Boolean).length
  const percentage = Math.round((afgerond / 4) * 100)

  const eersteModule = profiel?.eersteModule || 1
  const allUnlocked = true // TIJDELIJK: alle modules altijd beschikbaar

  const moduleStatus = (nr) => {
    if (voortgang[nr]) return 'afgerond'
    if (allUnlocked || nr === eersteModule) return 'beschikbaar'
    return 'vergrendeld'
  }

  const handleNavigeer = (pad) => {
    navigate(pad)
    setMobielOpen(false)
  }

  const knopReset = { border: 'none', width: '100%', textAlign: 'left', fontFamily: 'inherit', textDecoration: 'none' }

  const navItem = (label, pad, actiefKey) => (
    <a
      href={pad}
      onClick={(e) => { e.preventDefault(); handleNavigeer(pad) }}
      aria-current={actief === actiefKey ? 'page' : undefined}
      style={{ ...knopReset,  padding: '8px 10px', borderRadius: '7px', marginBottom: '2px', background: actief === actiefKey ? '#E0F5F4' : 'transparent', cursor: 'pointer', fontSize: '14px', color: actief === actiefKey ? groenDark : '#333', fontWeight: actief === actiefKey ? '600' : '400', display: 'flex', alignItems: 'center', gap: '8px' }}
    >
      <span aria-hidden="true" style={{ width: '7px', height: '7px', borderRadius: '50%', background: actief === actiefKey ? groen : '#aaa', display: 'inline-block', flexShrink: 0 }} />
      {label}
    </a>
  )

  const sidebarInhoud = (
    <div
      ref={paneelRef}
      id="hoofdmenu"
      inert={isMobiel && !mobielOpen}
      role={isMobiel ? 'dialog' : undefined}
      aria-modal={isMobiel && mobielOpen ? true : undefined}
      aria-label={isMobiel ? 'Menu' : undefined}
      style={{ width: '220px', background: '#ffffff', color: '#1a1a1a', display: 'flex', flexDirection: 'column', position: 'fixed', top: 0, left: mobielOpen || !isMobiel ? 0 : '-220px', bottom: 0, overflowY: 'auto', transition: 'left 0.3s ease', zIndex: 100, borderRight: '1px solid rgba(0,0,0,0.09)' }}>

      {isMobiel && (
        <button ref={sluitKnopRef} onClick={() => setMobielOpen(false)} aria-label="Menu sluiten" style={{ position: 'absolute', top: '1rem', right: '1rem', background: 'transparent', border: 'none', color: '#444', fontSize: '1.25rem', cursor: 'pointer' }}><span aria-hidden="true">✕</span></button>
      )}

      {/* Logo */}
      <div style={{ padding: '1.25rem', borderBottom: '1px solid rgba(0,0,0,0.09)', display: 'flex', justifyContent: 'center' }}>
        <img src={logo} alt="InCultuur Community" style={{ height: '50px', width: 'auto', objectFit: 'contain' }} />
      </div>

      <nav aria-label="Hoofdmenu" style={{ flex: 1, padding: '0.75rem' }}>
        <div style={{ fontSize: '11px', fontWeight: '700', letterSpacing: '0.07em', color: '#595959', padding: '8px 10px 4px', textTransform: 'uppercase' }}>Boost</div>

        {navItem('Dashboard', '/dashboard', 'dashboard')}

        <button
          type="button"
          onClick={() => setModulesOpen(!modulesOpen)}
          aria-expanded={modulesOpen}
          aria-controls="menu-modules"
          style={{ ...knopReset, background: 'transparent', padding: '8px 10px', borderRadius: '7px', marginBottom: '2px', cursor: 'pointer', fontSize: '14px', color: '#333', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}
        >
          <span style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <span aria-hidden="true" style={{ width: '7px', height: '7px', borderRadius: '50%', background: '#aaa', display: 'inline-block', flexShrink: 0 }} />
            Modules
          </span>
          <span aria-hidden="true" style={{ fontSize: '11px', color: '#595959' }}>{modulesOpen ? '▲' : '▼'}</span>
        </button>

        {modulesOpen && (
          <div id="menu-modules" style={{ marginLeft: '1.1rem', marginBottom: '4px' }}>
            {moduleData.map((m, i) => {
              const nr = i + 1
              const status = moduleStatus(nr)
              const isActief = actief === `module-${nr}`
              return (
                <a
                  key={nr}
                  href={status === 'vergrendeld' ? undefined : `/module/${nr}`}
                  onClick={(e) => { e.preventDefault(); if (status !== 'vergrendeld') handleNavigeer(`/module/${nr}`) }}
                  aria-current={isActief ? 'page' : undefined}
                  aria-disabled={status === 'vergrendeld' ? true : undefined}
                  style={{ ...knopReset, padding: '6px 8px', fontSize: '12px', color: status === 'vergrendeld' ? '#767676' : isActief ? groenDark : '#444', display: 'flex', alignItems: 'center', gap: '7px', marginBottom: '2px', cursor: status === 'vergrendeld' ? 'default' : 'pointer', borderRadius: '6px', background: isActief ? '#E0F5F4' : 'transparent', fontWeight: isActief ? '600' : '400' }}
                >
                  <span style={{ lineHeight: '1.3', flex: 1, minWidth: 0 }}>{m.titel}</span>
                  {status === 'afgerond' && <span style={{ fontSize: '10px', color: groen, flexShrink: 0 }}><span aria-hidden="true">✓</span><span className="sr-only"> (afgerond)</span></span>}
                  {status === 'vergrendeld' && <span style={{ fontSize: '10px', flexShrink: 0 }}><span aria-hidden="true">🔒</span><span className="sr-only"> (vergrendeld)</span></span>}
                </a>
              )
            })}
          </div>
        )}

        {navItem('Tips & Tools', '/tipstools', 'tipstools')}
        {navItem('Verdieping', '/verdieping', 'verdieping')}

        <div style={{ fontSize: '11px', fontWeight: '700', letterSpacing: '0.07em', color: '#595959', padding: '10px 10px 4px', textTransform: 'uppercase' }}>Account</div>

        {navItem('Mijn profiel', '/mijnprofiel', 'profiel')}

        <div style={{ fontSize: '11px', fontWeight: '700', letterSpacing: '0.07em', color: '#595959', padding: '10px 10px 4px', textTransform: 'uppercase' }}>Info</div>

        {navItem('Veelgestelde vragen', '/faq', 'faq')}
        {navItem('Privacy & gegevens', '/privacy', 'privacy')}
        {navItem('Contact', '/contact', 'contact')}
      </nav>

      <div style={{ padding: '1rem 1.25rem', borderTop: '1px solid rgba(0,0,0,0.09)' }}>
        <div style={{ fontSize: '12px', color: '#444', marginBottom: '5px', display: 'flex', justifyContent: 'space-between' }}>
          <span>Voortgang</span>
          <span style={{ fontWeight: '700', color: groenDark }}>{percentage}%</span>
        </div>
        <div role="progressbar" aria-label="Voortgang" aria-valuenow={percentage} aria-valuemin={0} aria-valuemax={100} style={{ background: '#ddd', borderRadius: '4px', height: '5px', overflow: 'hidden' }}>
          <div style={{ background: groen, height: '5px', borderRadius: '4px', width: `${percentage}%`, transition: 'width 0.3s' }} />
        </div>
      </div>

      {profiel && (
        <div style={{ padding: '0.875rem 1.25rem', borderTop: '1px solid rgba(0,0,0,0.09)', display: 'flex', alignItems: 'center', gap: '9px' }}>
          <div style={{ width: '30px', height: '30px', borderRadius: '50%', background: '#E0F5F4', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '11px', fontWeight: '700', color: groenDark, flexShrink: 0 }}>
            {(profiel.naam?.[0] || '') + (profiel.achternaam?.[0] || '')}
          </div>
          <div style={{ flex: 1, minWidth: 0 }}>
            <div style={{ fontSize: '12px', fontWeight: '600', color: '#1a1a1a', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{profiel.naam} {profiel.achternaam}</div>
            <div style={{ fontSize: '11px', color: '#555', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{profiel.organisatie}</div>
          </div>
          <button onClick={handleUitloggen} aria-label="Uitloggen" style={{ fontSize: '12px', color: '#444', background: 'none', border: 'none', cursor: 'pointer', padding: '0', flexShrink: 0, fontWeight: '500' }}>
            Uit
          </button>
        </div>
      )}
    </div>
  )

  return (
    <>
      {isMobiel && !mobielOpen && (
        <button ref={menuKnopRef} onClick={() => setMobielOpen(true)} aria-label="Menu openen" aria-expanded={false} aria-controls="hoofdmenu" style={{ position: 'fixed', top: '0.75rem', left: '0.75rem', zIndex: 101, background: groen, border: 'none', borderRadius: '8px', padding: '0.5rem 0.75rem', cursor: 'pointer', color: 'white', fontSize: '1.25rem', boxShadow: '0 2px 8px rgba(0,0,0,0.15)' }}>
          <span aria-hidden="true">☰</span>
        </button>
      )}
      {isMobiel && mobielOpen && (
        <div aria-hidden="true" onClick={() => setMobielOpen(false)} style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.4)', zIndex: 99 }} />
      )}
      {sidebarInhoud}
    </>
  )
}

export default Sidebar