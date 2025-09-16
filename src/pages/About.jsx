function About() {
  return (
    <div className="page about-page">
      <header className="page-header">
        <h1 className="page-title">About</h1>
        <p className="page-subtitle">The story behind this invitation</p>
      </header>
      
      <section className="page-content">
        <div className="about-content">
          <div className="about-section">
            <h3>🎂 The Birthday Celebration</h3>
            <p>Information about the birthday person and celebration will go here.</p>
          </div>
          
          <div className="about-section">
            <h3>🎨 The Theme</h3>
            <p>&ldquo;In the Deep&rdquo; represents the journey from ocean depths to space heights - a celebration of exploration and wonder.</p>
          </div>
          
          <div className="about-section">
            <h3>💻 This Invitation</h3>
            <p>Created with love using modern web technologies and 8-bit pixel art styling to bring the deep sea and space theme to life.</p>
          </div>
        </div>
      </section>
      
      <footer className="page-footer">
        <p>Thank you for joining us in the depths! 🌊🚀</p>
      </footer>
    </div>
  )
}

export default About
