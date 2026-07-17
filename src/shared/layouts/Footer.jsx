import { Icon } from '../components/Icon'

export function Footer({ profile }) {
  return <footer className="site-footer">
    <a className="brand" href="#top"><span>PH</span><i /></a>
    <p>Designed & built by {profile.name}.</p>
    <div className="footer-links">
      {profile.githubs.map((item) => <a key={item.label} href={item.url} target="_blank" rel="noreferrer" aria-label={`GitHub ${item.label}`}><Icon name="github" /></a>)}
      <a href={`mailto:${profile.email}`} aria-label="Email"><Icon name="mail" /></a>
    </div>
  </footer>
}
