import { motion } from 'framer-motion'
import { useState } from 'react'
import { TropicalFish, Pufferfish, Octopus, Shark, Jellyfish, Alien, UFO, Star, Satellite, Galaxy } from '../components/creatures'

function Home() {
  const [selectedFact, setSelectedFact] = useState(null)
  
  // Space creatures for the space zone - spread out across multiple sections (8-bit style)
  const spaceCreatures = [
    { creatureComponent: <UFO size={64} />, position: { x: 10, y: 5 }, funFact: 'UFOs are often spotted near water!' },
    { creatureComponent: <Alien size={64} />, position: { x: 80, y: 25 }, funFact: 'Aliens might communicate through quantum entanglement!' },
    { creatureComponent: <Star size={64} />, position: { x: 40, y: 45 }, funFact: 'Stars are visible from the deep ocean!' },
    { creatureComponent: <Satellite size={64} />, position: { x: 20, y: 65 }, funFact: 'Satellites orbit Earth every 90 minutes!' },
    { creatureComponent: <Galaxy size={64} />, position: { x: 70, y: 85 }, funFact: 'Galaxies contain billions of stars!' },
    { creatureComponent: <UFO size={64} />, position: { x: 30, y: 105 }, funFact: 'UFOs are often spotted near water!' },
    { creatureComponent: <Alien size={64} />, position: { x: 90, y: 125 }, funFact: 'Aliens might communicate through quantum entanglement!' },
    { creatureComponent: <Star size={64} />, position: { x: 10, y: 145 }, funFact: 'Stars are visible from the deep ocean!' },
    { creatureComponent: <Satellite size={64} />, position: { x: 50, y: 165 }, funFact: 'Satellites orbit Earth every 90 minutes!' },
    { creatureComponent: <Galaxy size={64} />, position: { x: 80, y: 185 }, funFact: 'Galaxies contain billions of stars!' },
    { creatureComponent: <UFO size={64} />, position: { x: 15, y: 205 }, funFact: 'UFOs are often spotted near water!' },
    { creatureComponent: <Alien size={64} />, position: { x: 75, y: 225 }, funFact: 'Aliens might communicate through quantum entanglement!' },
    { creatureComponent: <Star size={64} />, position: { x: 45, y: 245 }, funFact: 'Stars are visible from the deep ocean!' },
    { creatureComponent: <Satellite size={64} />, position: { x: 25, y: 265 }, funFact: 'Satellites orbit Earth every 90 minutes!' },
    { creatureComponent: <Galaxy size={64} />, position: { x: 65, y: 285 }, funFact: 'Galaxies contain billions of stars!' }
  ]
  
  // Sea creatures for the sea zone - spread out across multiple sections (8-bit style)
  const seaCreatures = [
    { creatureComponent: <TropicalFish size={64} />, position: { x: 15, y: 5 }, funFact: 'Tropical fish live in shallow coral reefs!' },
    { creatureComponent: <Pufferfish size={64} />, position: { x: 70, y: 25 }, funFact: 'Pufferfish can inflate to 3x their size!' },
    { creatureComponent: <Octopus size={64} />, position: { x: 25, y: 45 }, funFact: 'Octopuses have three hearts and blue blood!' },
    { creatureComponent: <Shark size={64} />, position: { x: 80, y: 65 }, funFact: 'Deep sea sharks have bioluminescent spots!' },
    { creatureComponent: <Jellyfish size={64} />, position: { x: 10, y: 85 }, funFact: 'Deep sea jellyfish create their own light!' },
    { creatureComponent: <TropicalFish size={64} />, position: { x: 45, y: 105 }, funFact: 'Tropical fish live in shallow coral reefs!' },
    { creatureComponent: <Pufferfish size={64} />, position: { x: 90, y: 125 }, funFact: 'Pufferfish can inflate to 3x their size!' },
    { creatureComponent: <Octopus size={64} />, position: { x: 20, y: 145 }, funFact: 'Octopuses have three hearts and blue blood!' },
    { creatureComponent: <Shark size={64} />, position: { x: 55, y: 165 }, funFact: 'Deep sea sharks have bioluminescent spots!' },
    { creatureComponent: <Jellyfish size={64} />, position: { x: 35, y: 185 }, funFact: 'Deep sea jellyfish create their own light!' },
    { creatureComponent: <TropicalFish size={64} />, position: { x: 75, y: 205 }, funFact: 'Tropical fish live in shallow coral reefs!' },
    { creatureComponent: <Pufferfish size={64} />, position: { x: 30, y: 225 }, funFact: 'Pufferfish can inflate to 3x their size!' },
    { creatureComponent: <Octopus size={64} />, position: { x: 60, y: 245 }, funFact: 'Octopuses have three hearts and blue blood!' },
    { creatureComponent: <Shark size={64} />, position: { x: 15, y: 265 }, funFact: 'Deep sea sharks have bioluminescent spots!' },
    { creatureComponent: <Jellyfish size={64} />, position: { x: 85, y: 285 }, funFact: 'Deep sea jellyfish create their own light!' }
  ]
  
  const handleCreatureClick = (funFact) => {
    setSelectedFact(funFact)
    setTimeout(() => setSelectedFact(null), 3000) // Clear after 3 seconds
  }
  
  return (
    <div className="page home-page">
      {/* Space content area - allows scrolling up */}
      <div style={{ height: '300vh', position: 'relative', background: 'linear-gradient(180deg, var(--void-black) 0%, var(--deep-blue) 100%)' }}>
        {/* Space creatures in the space zone - 8-bit style */}
        {spaceCreatures.map((creature, index) => (
          <div
            key={`space-${index}`}
            style={{
              position: 'absolute',
              left: `${creature.position.x}%`,
              top: `${creature.position.y}vh`,
              cursor: 'pointer',
              zIndex: 100,
              transition: 'all 0.5s ease',
              filter: 'drop-shadow(0 0 15px #76ff03)',
              animation: 'float 3s ease-in-out infinite'
            }}
            onClick={() => handleCreatureClick(creature.funFact)}
          >
            {creature.creatureComponent}
          </div>
        ))}
      </div>

      {/* Main invitation content */}
      <motion.div 
        className="page home-hero"
        style={{ 
          height: '100vh',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          background: `linear-gradient(180deg, var(--void-black) 0%, var(--deep-blue) 50%, var(--ocean-blue) 100%)`
        }}
      >
        <header className="page-header">
          <motion.h1 
            className="page-title"
            initial={{ opacity: 0, y: -50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1 }}
          >
            In the Deep
          </motion.h1>
          <motion.p 
            className="page-subtitle"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 0.5 }}
          >
            Birthday Party Invitation
          </motion.p>
        </header>
        
        <section className="page-content">
          <motion.div 
            className="welcome-message"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 1 }}
          >
            <p>Welcome to the depths... 🌊🚀</p>
            <p>Dive deep into an adventure that spans from ocean floor to outer space!</p>
          </motion.div>
        </section>
      </motion.div>

      {/* Sea content area - allows scrolling down */}
      <div style={{ height: '300vh', position: 'relative', background: 'linear-gradient(180deg, var(--ocean-blue) 0%, var(--deep-blue) 100%)' }}>
        {/* Sea creatures in the sea zone - 8-bit style */}
        {seaCreatures.map((creature, index) => (
          <div
            key={`sea-${index}`}
            style={{
              position: 'absolute',
              left: `${creature.position.x}%`,
              top: `${creature.position.y}vh`,
              cursor: 'pointer',
              zIndex: 100,
              transition: 'all 0.5s ease',
              filter: 'drop-shadow(0 0 15px #00e5ff)',
              animation: 'float 3s ease-in-out infinite'
            }}
            onClick={() => handleCreatureClick(creature.funFact)}
          >
            {creature.creatureComponent}
          </div>
        ))}
      </div>

      
      {/* Fun fact display */}
      {selectedFact && (
        <motion.div 
          className="fun-fact-popup"
          initial={{ opacity: 0, scale: 0.8, y: 50 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.8, y: -50 }}
          transition={{ duration: 0.3 }}
        >
          <p>{selectedFact}</p>
        </motion.div>
      )}
    </div>
  )
}

export default Home
