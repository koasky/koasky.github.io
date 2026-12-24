const menu = document.getElementById('menu')
const nav = document.getElementById('navigation')
const compact = window.matchMedia('(max-width: 1040px)')
function showMenu(visible) {
  nav.hidden = compact.matches && !visible
  menu.hidden = !compact.matches
  menu.setAttribute('aria-expanded', String(!nav.hidden))
  menu.setAttribute('aria-label', nav.hidden ? 'Open menu' : 'Close menu')
}
showMenu(false)
compact.addEventListener('change', () => showMenu(false))
menu.addEventListener('click', e => {
  showMenu(nav.hidden)
  if (e.detail === 0 && !nav.hidden) nav.querySelector('a').focus()
})
nav.addEventListener('click', e => {if (e.target.closest('a')) showMenu(false)})
document.addEventListener('keydown', e => {
  if (e.key === 'Escape' && !nav.hidden && compact.matches) {
    showMenu(false)
    menu.focus()
  }
})
document.addEventListener('click', e => {
  if (!e.target.closest('.sitehead') && !nav.hidden && compact.matches) showMenu(false)
})
function followTopic() {
  const el = document.getElementById(location.hash.slice(1))
  if (!el || !el.matches('details.programme')) return
  for (const item of document.querySelectorAll('details.programme')) item.open = item === el
  requestAnimationFrame(() => el.scrollIntoView({block:'start'}))
}
window.addEventListener('hashchange',followTopic)
if (location.hash) {followTopic(); document.fonts.ready.then(followTopic)}
let closedPanels = []
window.addEventListener('beforeprint', () => {
  closedPanels = [...document.querySelectorAll('details:not([open])')]
  closedPanels.forEach(e=>e.open=true)
})
window.addEventListener('afterprint', () => closedPanels.forEach(e=>e.open=false))
