// Props voor een element dat als knop werkt (uitklappers): bereikbaar met Tab,
// te bedienen met Enter en spatie, en met aria-expanded voor schermlezers.
export function uitklapProps(open, toggle) {
  return {
    role: 'button',
    tabIndex: 0,
    'aria-expanded': open,
    onClick: toggle,
    onKeyDown: (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault()
        toggle()
      }
    },
  }
}
