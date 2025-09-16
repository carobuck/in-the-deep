import { motion } from 'framer-motion'
import { useState } from 'react'
import PropTypes from 'prop-types'
import './AnimatedCreature.css'

function AnimatedCreature({
  type = 'sea', // 'sea' or 'space'
  creature = '🐠', // emoji, character, or React component
  creatureComponent = null, // SVG component for 8-bit creatures
  position = { x: 50, y: 50 }, // position as percentage
  delay = 0,
  onClick = null,
  funFact = null
}) {
  const [isClicked, setIsClicked] = useState(false)

  const handleClick = () => {
    if (onClick && funFact) {
      setIsClicked(true)
      onClick(funFact)
      // Reset click state after animation
      setTimeout(() => setIsClicked(false), 1000)
    }
  }

  // Different animations for sea vs space creatures
  const seaAnimation = {
    x: [0, 30, -20, 10, 0],
    y: [0, -10, 5, -5, 0],
    rotate: [0, 5, -3, 2, 0],
    transition: {
      duration: 6,
      repeat: Infinity,
      ease: "easeInOut"
    }
  }

  const spaceAnimation = {
    x: [0, -25, 40, -15, 0],
    y: [0, 15, -8, 12, 0],
    rotate: [0, -8, 4, -2, 0],
    scale: [1, 1.1, 0.9, 1.05, 1],
    transition: {
      duration: 8,
      repeat: Infinity,
      ease: "easeInOut"
    }
  }

  const currentAnimation = type === 'sea' ? seaAnimation : spaceAnimation

  return (
    <motion.div
      className={`animated-creature ${type}-creature`}
      style={{
        position: 'absolute',
        left: `${position.x}%`,
        top: `${position.y}%`,
      }}
      initial={{ opacity: 1, scale: 1 }}
      animate={{ 
        opacity: 1, 
        scale: isClicked ? 1.5 : 1,
        ...currentAnimation 
      }}
      transition={{
        ...currentAnimation.transition,
        delay: delay,
        scale: { duration: 0.3 }
      }}
      onClick={handleClick}
      whileHover={{ scale: 1.2 }}
      whileTap={{ scale: 0.9 }}
    >
      {creatureComponent ? (
        <div className="creature-svg">
          {creatureComponent}
        </div>
      ) : (
        <span className="creature-emoji">{creature}</span>
      )}
      {isClicked && (
        <motion.div 
          className="click-effect"
          initial={{ scale: 0, opacity: 1 }}
          animate={{ scale: 2, opacity: 0 }}
          transition={{ duration: 0.5 }}
        />
      )}
    </motion.div>
  )
}

AnimatedCreature.propTypes = {
  type: PropTypes.oneOf(['sea', 'space']),
  creature: PropTypes.string,
  creatureComponent: PropTypes.element,
  position: PropTypes.shape({
    x: PropTypes.number,
    y: PropTypes.number
  }),
  delay: PropTypes.number,
  onClick: PropTypes.func,
  funFact: PropTypes.string
}

export default AnimatedCreature
