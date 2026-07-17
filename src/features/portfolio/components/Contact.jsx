import { Icon } from '../../../shared/components/Icon'

export function Contact({ profile }) {
  return <section className="section contact" id="contact">
    <div className="contact-inner" data-reveal>
      <div className="section-label"><span>04</span> Get in touch</div>
      <div className="eyebrow"><span className="status-dot" />{profile.availability}</div>
      <h2>Have a challenging AI problem?<br/><em>Let’s build something useful.</em></h2>
      <p>I’m interested in AI engineering roles and collaborations involving RAG, LLM applications, speech intelligence, and computer vision.</p>
      <a className="contact-email" href={`mailto:${profile.email}`}>{profile.email}<Icon name="arrow"/></a>
      <div className="contact-meta"><span><Icon name="map" size={17}/>{profile.location}</span>{profile.githubs.map((item) => <a key={item.label} href={item.url} target="_blank" rel="noreferrer"><Icon name="github" size={17}/>{item.label}</a>)}</div>
    </div>
  </section>
}
