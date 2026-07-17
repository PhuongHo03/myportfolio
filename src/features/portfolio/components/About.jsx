export function About({ focus, skills }) {
  return <section className="section about" id="about">
    <div className="section-label" data-reveal><span>01</span> About</div>
    <div className="about-intro" data-reveal>
      <p className="kicker">From a model idea to a system people can use.</p>
      <h2>I bridge the gap between <em>AI research</em> and reliable software.</h2>
      <p>My work spans the full AI product lifecycle: data and model integration, retrieval pipelines, asynchronous workers, APIs, interfaces, deployment, and observability. I care about systems that are grounded, explainable, local-first where needed, and ready for real workloads.</p>
    </div>
    <div className="focus-grid">{focus.map((item) => <article className="focus-card" key={item.number} data-reveal><span>{item.number}</span><h3>{item.title}</h3><p>{item.text}</p></article>)}</div>
    <div className="skill-board" data-reveal>
      <div><span className="mini-label">Technical toolkit</span><h3>Built across the stack.</h3></div>
      <div className="skill-groups">{skills.map((group) => <div className="skill-group" key={group.group}><strong>{group.group}</strong><div>{group.items.map((skill) => <span key={skill}>{skill}</span>)}</div></div>)}</div>
    </div>
  </section>
}
