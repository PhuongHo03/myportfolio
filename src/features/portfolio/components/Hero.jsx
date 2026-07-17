import { Icon } from '../../../shared/components/Icon'

export function Hero({ profile, metrics }) {
  return <section className="hero section" id="top">
    <div className="hero-grid" aria-hidden="true" />
    <div className="hero-content" data-reveal>
      <div className="eyebrow"><span className="status-dot" />{profile.availability}</div>
      <h1>Building intelligent systems<br />that work <em>in the real world.</em></h1>
      <p className="hero-copy">{profile.summary}</p>
      <div className="hero-actions">
        <a className="button primary" href="#work">Explore my work <Icon name="arrow" /></a>
        <a className="button secondary" href={profile.resume} target="_blank" rel="noreferrer">Download resume <Icon name="download" /></a>
      </div>
    </div>
    <div className="hero-bottom" data-reveal>
      <div className="hero-id"><span>Hi, I’m</span><strong>{profile.fullName}</strong><small>{profile.role} · {profile.location}</small></div>
      <div className="metrics">{metrics.map((item) => <div key={item.label}><strong>{item.value}</strong><span>{item.label}</span></div>)}</div>
    </div>
    <a className="scroll-hint" href="#about" aria-label="Scroll to about"><span>Scroll to discover</span><i /></a>
  </section>
}
