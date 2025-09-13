import React from 'react'

export default function Header({ theme, toggleTheme }) {
  return (
    <header className="header container" role="banner">
      <div className="brand" role="img" aria-label="Hussein brand">
        <img src="/public/assets/avatar.svg" alt="Hussein avatar" />
        <div>
          <h3>Hussein Elhaddad</h3>
          <div style={{color:'#5b6b7a',fontSize:'.9rem'}}>ML Engineer • AI & Data</div>
        </div>
      </div>

      <div className="controls" role="navigation" aria-label="Main">
        <a className="link" href="#projects" style={{color:'#2563eb',textDecoration:'none'}}>Projects</a>
        <a className="link" href="/public/assets/CV.pdf" download style={{marginLeft:10}}>CV</a>
        <button onClick={toggleTheme} aria-pressed={theme === 'dark'} style={{padding:'8px 10px',borderRadius:8,border:'1px solid #e6eef8',background:'transparent',cursor:'pointer'}}>
          {theme === 'light' ? 'Dark' : 'Light'}
        </button>
      </div>
    </header>
  )
}
