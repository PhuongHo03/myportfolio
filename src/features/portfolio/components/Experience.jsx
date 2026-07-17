import { Icon } from '../../../shared/components/Icon'

export function Experience() {
  return <section className="section experience" id="experience">
    <div className="section-label" data-reveal><span>03</span> Experience</div>
    <div className="experience-grid">
      <div className="experience-heading" data-reveal><p className="kicker">Engineering for production.</p><h2>Turning AI capability into <em>usable products.</em></h2></div>
      <div className="timeline" data-reveal>
        <article><div className="timeline-marker"/><div className="timeline-meta"><span>Jan 2026 — Present</span><small>Ho Chi Minh City</small></div><h3>AI Developer</h3><h4>Nhat Tien Chung IT Telecoms</h4><p>Designing and delivering production-oriented AI platforms across advanced RAG, LLM agents, speech analytics, computer vision, backend integration, and MLOps.</p><ul><li>Built verifiable research and document Q&A workflows with adaptive retrieval, reranking, citations, and streamed responses.</li><li>Developed asynchronous voice analytics and realtime computer vision pipelines with robust data and messaging infrastructure.</li><li>Containerized multi-service systems with reverse proxying, metrics, and CI for reproducible deployments.</li></ul></article>
        <article className="education"><div className="timeline-marker"/><div className="timeline-meta"><span>2021 — 2025</span><small>GPA 3.71 / 4.00</small></div><h3>Bachelor of Information Technology</h3><h4>Nguyen Tat Thanh University</h4></article>
      </div>
    </div>
    <div className="cert-banner" data-reveal><Icon name="spark" size={30}/><div><span className="mini-label">Continuous learning · 2026</span><h3>NVIDIA AI & Infrastructure Curricula</h3><p>AI Ignite, AI Infrastructure, Embedded Compute, DGX AI Compute, Networking, Compute, and Visualization.</p></div><a href="./documents/Phineas-Ho-Resume.pdf" target="_blank" rel="noreferrer">See certificates <Icon name="arrow"/></a></div>
  </section>
}
