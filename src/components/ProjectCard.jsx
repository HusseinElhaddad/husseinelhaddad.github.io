import React, { useState } from 'react'

export default function ProjectCard({ project }) {
  const [open, setOpen] = useState(false)
  return (
    <article className="card" role="listitem">
      <h3>{project.title}</h3>
      <p>{project.description}</p>
      <div className="tags">
        {project.tags.map(t => <span key={t} className="tag">{t}</span>)}
      </div>
      <div style={{marginTop:12,display:'flex',gap:8}}>
        <a className="btn" href={project.repo} target="_blank" rel="noopener">Repository</a>
        <a className="btn btn-outline" href={project.demo} target="_blank" rel="noopener">Demo</a>
        <button onClick={() => setOpen(s => !s)} style={{padding:'8px 10px',borderRadius:8}}>Details</button>
      </div>

      {open && (
        <div style={{marginTop:10,color:'#5b6b7a'}}>
          <p><strong>Notes:</strong> Replace demo & repo links with exact project links; include small screenshots for stronger impact.</p>
        </div>
      )}
    </article>
  )
}
