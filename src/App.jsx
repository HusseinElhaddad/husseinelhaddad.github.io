import React, { useState } from 'react'
import Header from './components/Header'
import Projects from './components/Projects'
import ContactForm from './components/ContactForm'
import Footer from './components/Footer'

export default function App() {
  const [theme, setTheme] = useState('light')
  const toggle = () => setTheme((t) => (t === 'light' ? 'dark' : 'light'))

  return (
    <div className={`app ${theme}`}>
      <Header theme={theme} toggleTheme={toggle} />
      <main className="container">
        <section className="hero" id="about">
          <div>
            <h1>Hussein Mohamed Elhaddad</h1>
            <p className="lead">
              Communication & Information Engineering student (Helwan University). ML Engineer-in-training — strong in Python, C++, TensorFlow, scikit-learn, data pipelines and MLOps. Trained by Microsoft DEPI and AWS certified. Seeking AI/ML roles and impactful projects.
            </p>
            <p className="meta">
              <strong>Email:</strong> <a href="mailto:hussein.elhaddad@outlook.com">hussein.elhaddad@outlook.com</a> · <strong>Phone:</strong> 01010128062 · <strong>Location:</strong> Zahraa Almaadi, Cairo, Egypt
            </p>
            <p className="actions">
              <a className="btn" href="/public/assets/CV.pdf" download>Download CV</a>
              <a className="btn btn-outline" href="#projects">See Projects</a>
            </p>
          </div>
          <div className="hero-media">
            <img src="/public/assets/avatar.svg" alt="Hussein avatar" />
          </div>
        </section>

        <Projects />

        <section id="trainings" className="section">
          <h2>Trainings & Internships</h2>
          <ul className="plain-list">
            <li><strong>Microsoft Machine Learning Engineer</strong> — DEPI (Jun 2025 - Present): Python, DL, NLP, Azure & MLOps.</li>
            <li><strong>Software Engineer Intern</strong> — EJADA Systems Ltd (Jul-Aug 2025): ServiceNow training & hands-on dev.</li>
            <li><strong>Data Science Intern</strong> — CodeAlpha (Oct-Dec 2024): Delivered 3 end-to-end projects; +22% accuracy improvements.</li>
          </ul>
        </section>

        <section id="education" className="section">
          <h2>Education</h2>
          <p><strong>Communication & Information Engineering</strong> — Helwan University (2022–2027)</p>
        </section>

        <section id="certificates" className="section">
          <h2>Certificates</h2>
          <ul className="plain-list">
            <li>AWS Certified Cloud Practitioner — <a href="https://cp.certmetrics.com/amazon/en/public/verify/credential/cb6500333b6a47798d8f27acfe084aea" target="_blank" rel="noopener">verify</a></li>
            <li>SQL for Data Science — University of California</li>
            <li>Supervised Machine Learning — Stanford & DeepLearning.AI</li>
          </ul>
        </section>

        <ContactForm />

      </main>

      <Footer />
    </div>
  )
}
