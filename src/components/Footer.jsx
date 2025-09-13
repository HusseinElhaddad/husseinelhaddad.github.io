import React from 'react'

export default function Footer(){
  return (
    <footer className="footer">
      <div className="container">
        <p>Built with React + Vite · Deployed to GitHub Pages</p>
        <p style={{marginTop:6}}>© {new Date().getFullYear()} Hussein Mohamed Elhaddad — Zahraa Almaadi, Cairo</p>
      </div>
    </footer>
  )
}
