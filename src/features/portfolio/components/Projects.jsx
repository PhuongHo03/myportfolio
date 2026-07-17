import { Icon } from '../../../shared/components/Icon'
import { ProjectVisual } from './ProjectVisual'

export function Projects({ projects, experiments }) {
  return <section className="section work" id="work">
    <div className="section-label" data-reveal><span>02</span> Selected work</div>
    <div className="section-heading" data-reveal><div><p className="kicker">AI systems, built end to end.</p><h2>Projects I’m <em>proud of.</em></h2></div><p>A focused selection across agentic RAG, speech intelligence, and real-time computer vision.</p></div>
    <div className="projects-grid">{projects.map((project) => <article className={`project-card ${project.featured ? 'featured' : ''} tone-${project.color}`} key={project.title} data-reveal>
      <div className="project-top"><span>{project.index}</span><span>{project.category}</span><a href={project.url} target="_blank" rel="noreferrer" aria-label={`Open ${project.title}`}><Icon name="external" /></a></div>
      <ProjectVisual images={project.images} projectTitle={project.title} projectColor={project.color} />
      <div className="project-body"><h3>{project.title}</h3><p>{project.description}</p><p className="project-detail">{project.detail}</p><div className="tags">{project.stack.map((tag) => <span key={tag}>{tag}</span>)}</div></div>
      <a className="project-link" href={project.url} target="_blank" rel="noreferrer">View project <Icon name="arrow" size={18}/></a>
    </article>)}</div>
    <div className="experiments" data-reveal>
      <div className="experiments-title"><div><span className="mini-label">University archive</span><h3>Earlier experiments</h3></div><a href="https://drive.google.com/drive/folders/1xMUOP6bx389pHXO1cUTuQBU2rLvVtaA9" target="_blank" rel="noreferrer">Browse Google Drive <Icon name="drive" size={18}/></a></div>
      <div className="experiment-list">{experiments.map((item, index) => <a href={item.url} target="_blank" rel="noreferrer" key={item.title}><span>{String(index + 1).padStart(2, '0')}</span><strong>{item.title}</strong><small>{item.type}</small><Icon name="arrow" size={18}/></a>)}</div>
    </div>
  </section>
}
