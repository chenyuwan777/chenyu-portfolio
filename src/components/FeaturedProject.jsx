import { ArrowUpRight, Play } from 'lucide-react'
import { projectUrl, resourceUrl } from '../lib/urls.js'

export default function FeaturedProject({ project }) {
  return <article className="featured-project">
    <a className="featured-image" href={projectUrl(project.id) + '#demonstrations'} aria-label="Watch the Booster K1 jump demonstrations">
      <img src={resourceUrl(project.thumbnail)} alt={project.imageAlt} loading="lazy" width="1280" height="720"/>
      <span className="featured-play" aria-hidden="true"><Play size={18} fill="currentColor"/> Watch the jump</span>
    </a>
    <div className="featured-copy">
      <p className="eyebrow">{project.field}</p>
      <h2><a href={projectUrl(project.id)}>{project.title}</a></h2>
      <p>{project.summary}</p>
      <a className="text-link" href={projectUrl(project.id)}>Explore project <ArrowUpRight size={16}/></a>
    </div>
  </article>
}
