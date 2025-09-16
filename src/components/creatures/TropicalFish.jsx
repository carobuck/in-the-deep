import PropTypes from 'prop-types'

function TropicalFish({ size = 32 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 32 32" style={{ imageRendering: 'pixelated' }}>
      {/* Body */}
      <rect x="8" y="10" width="16" height="8" fill="#FF6B35" />
      <rect x="6" y="12" width="2" height="4" fill="#FF6B35" />
      <rect x="24" y="12" width="2" height="4" fill="#FF6B35" />

      {/* Stripes */}
      <rect x="10" y="10" width="2" height="8" fill="#FFD23F" />
      <rect x="14" y="10" width="2" height="8" fill="#FFD23F" />
      <rect x="18" y="10" width="2" height="8" fill="#FFD23F" />

      {/* Tail */}
      <rect x="2" y="12" width="4" height="2" fill="#FF6B35" />
      <rect x="4" y="10" width="2" height="2" fill="#FF6B35" />
      <rect x="4" y="16" width="2" height="2" fill="#FF6B35" />

      {/* Eye */}
      <rect x="20" y="12" width="2" height="2" fill="#000000" />
      <rect x="20" y="12" width="1" height="1" fill="#FFFFFF" />

      {/* Fins */}
      <rect x="12" y="8" width="4" height="2" fill="#FF8C42" />
      <rect x="12" y="18" width="4" height="2" fill="#FF8C42" />
      <rect x="26" y="10" width="2" height="2" fill="#FF8C42" />
      <rect x="26" y="16" width="2" height="2" fill="#FF8C42" />
    </svg>
  );
}

TropicalFish.propTypes = {
  size: PropTypes.number
}

export default TropicalFish;