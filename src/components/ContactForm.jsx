import React, { useState, useRef } from "react"
import emailjs from "@emailjs/browser"

export default function ContactForm() {
  const [status, setStatus] = useState(null)
  const formRef = useRef()

  const EMAILJS_SERVICE_ID = "service_j5mbyb8"
  const EMAILJS_TEMPLATE_ID = "template_3ovz0dm"
  const EMAILJS_PUBLIC_KEY = "cTJnKrchHatT8Y__x"

  const handleSubmit = (e) => {
    e.preventDefault()
    setStatus("sending")

    emailjs
      .sendForm(
        EMAILJS_SERVICE_ID,
        EMAILJS_TEMPLATE_ID,
        formRef.current,
        EMAILJS_PUBLIC_KEY
      )
      .then(
        () => setStatus("sent"),
        () => setStatus("failed")
      )
  }

  return (
    <section id="contact" className="section">
      <h2>Contact Me</h2>
      <p className="contact-subtitle">
        Have a project or opportunity? Let’s talk.
      </p>

      <form ref={formRef} onSubmit={handleSubmit} className="contact-form">
        <div className="form-group">
          <label htmlFor="name">Name</label>
          <input id="name" name="from_name" placeholder="Your name" required />
        </div>

        <div className="form-group">
          <label htmlFor="email">Email</label>
          <input
            id="email"
            name="reply_to"
            type="email"
            placeholder="you@example.com"
            required
          />
        </div>

        <div className="form-group">
          <label htmlFor="message">Message</label>
          <textarea
            id="message"
            name="message"
            rows="5"
            placeholder="Write your message..."
            required
          ></textarea>
        </div>

        <button className="btn primary-btn" type="submit">
          {status === "sending" ? "Sending…" : "Send Message"}
        </button>

        {status === "sent" && (
          <p className="status success">✅ Message sent — thank you!</p>
        )}
        {status === "failed" && (
          <p className="status error">❌ Sending failed — try again later.</p>
        )}
      </form>
    </section>
  )
}
