import { Icon } from '../components/Icon'

const links = [
  ['About', '#about'], ['Work', '#work'], ['Experience', '#experience'], ['Contact', '#contact'],
]

export function Header({ theme, menuOpen, onTheme, onMenu, onNavigate }) {
  return <header className="site-header">
    <a className="skip-link" href="#main">Skip to content</a>
    <a className="brand" href="#top" onClick={onNavigate} aria-label="Go to top"><span>PH</span><i /></a>
    <nav id="main-navigation" className={menuOpen ? 'nav open' : 'nav'} aria-label="Main navigation">
      {links.map(([label, href]) => <a key={href} href={href} onClick={onNavigate}>{label}</a>)}
      <a className="nav-resume" href="./documents/Phineas-Ho-Resume.pdf" target="_blank" rel="noreferrer">Resume <Icon name="external" size={15} /></a>
    </nav>
    <div className="header-actions">
      <button className="icon-button" onClick={onTheme} aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} theme`}><Icon name={theme === 'dark' ? 'sun' : 'moon'} /></button>
      <button className="icon-button menu-button" onClick={onMenu} aria-label="Menu" aria-expanded={menuOpen} aria-controls="main-navigation"><Icon name={menuOpen ? 'close' : 'menu'} /></button>
    </div>
  </header>
}
