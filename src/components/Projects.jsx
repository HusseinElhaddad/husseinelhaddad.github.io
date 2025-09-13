import React, { useState } from 'react'
import { projects } from '../data/projects'
import ProjectCard from './ProjectCard'

const TAGS = ['All','Machine Learning','Time Series','Data Science','Frontend','Regression','ETL']

export default function Projects(){
  const [filter, setFilter] = useState('All')

  const filtered = projects.filter(p => filter === 'All' || p.tags.some(t => t === filter))

  return (
    <section id="projects" className="section">
      <h2>Projects</h2>
      <div style={{display:'flex',gap:8,flexWrap:'wrap',marginTop:8}}>
        {TAGS.map(tag => (
          <button key={tag} onClick={() => setFilter(tag)} aria-pressed={filter===tag}
            style={{
              padding:'6px 10px',
              borderRadius:999,
              border: filter===tag ? '2px solid #2563eb' : '1px solid #eef3ff',
              background: filter===tag ? '#2563eb' : 'transparent',
              color: filter===tag ? 'white' : '#5b6b7a',
              cursor:'pointer'
            }}>{tag}</button>
        ))}
      </div>

      <div className="projects-grid" role="list">
        {filtered.map(p => <ProjectCard key={p.id} project={p} />)}
      </div>
    </section>
  )
}
