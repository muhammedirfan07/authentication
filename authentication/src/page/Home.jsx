import React from 'react'
import "../App.css"
import { useNavigate } from 'react-router-dom'

function Home() {
  const navigation = useNavigate()

  const buttonhandile = (e) => {
    e.preventDefault()
    navigation('/register')
  }
  const buttonhandiles = (e) => {
    e.preventDefault()
    navigation('/login')
  }

  return (
    <div style={{ textAlign: "center", padding: "23% 0%", height: "100vh" }}>
      <h1 style={{ color: "green" }}>WELCOME TO DEMMY WEB PAGE ..</h1>
      <button className='btn' onClick={buttonhandile}>Sign up</button>
      <button className='btn' onClick={buttonhandiles}>Sign in</button>

      {/* Contact Section */}
      <section id="contact">
        <h2>📍 Contact Us</h2>
        <p>Our office is located at XYZ Street, Bangalore</p>

        <iframe
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3888.893889464571!2d77.5946!3d12.9716!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bae1670a19b2fdb%3A0x123456789!2sBangalore!5e0!3m2!1sen!2sin!4v1692170391665"
          width="100%"
          height="400"
          style={{ border: 0 }}
          allowFullScreen=""
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          title="Google Maps Location"
        ></iframe>
      </section>
    </div>
  )
}

export default Home
