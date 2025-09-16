function ForTheNerds() {
  return (
    <div className="page nerds-page">
      <header className="page-header">
        <h1 className="page-title">For the Nerds 🤓</h1>
        <p className="page-subtitle">Technical details and easter eggs</p>
      </header>
      
      <section className="page-content">
        <div className="nerd-content">
          <div className="code-block">
            <h3>🚀 Tech Stack</h3>
            <pre>
{`// This invitation was built with:
- React + Vite
- Framer Motion for animations  
- 8-bit pixel art theme
- CSS custom properties
- Responsive design`}
            </pre>
          </div>
          
          <div className="fun-facts">
            <h3>🌊 Deep Sea Facts</h3>
            <p>Click on creatures to learn more! (Coming soon...)</p>
          </div>
          
          <div className="space-facts">
            <h3>🛸 Space Facts</h3>
            <p>Alien encounters await! (Coming soon...)</p>
          </div>
        </div>
      </section>
      
      <footer className="page-footer">
        <p>More nerdy content coming soon!</p>
      </footer>
    </div>
  )
}

export default ForTheNerds
