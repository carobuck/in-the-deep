import PropTypes from 'prop-types'

function Galaxy({ size = 32 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 32 32" style={{ imageRendering: 'pixelated' }}>
      {/* Galaxy spiral center */}
      <rect x="14" y="14" width="4" height="4" fill="#FFD700" />
      <rect x="13" y="13" width="6" height="6" fill="#FF69B4" />
      <rect x="15" y="15" width="2" height="2" fill="#FFFFFF" />

      {/* Spiral arms */}
      <rect x="10" y="10" width="2" height="2" fill="#9370DB" />
      <rect x="8" y="12" width="2" height="2" fill="#8A2BE2" />
      <rect x="6" y="14" width="2" height="2" fill="#7B68EE" />
      <rect x="8" y="18" width="2" height="2" fill="#9370DB" />
      <rect x="10" y="20" width="2" height="2" fill="#8A2BE2" />

      <rect x="20" y="10" width="2" height="2" fill="#9370DB" />
      <rect x="22" y="12" width="2" height="2" fill="#8A2BE2" />
      <rect x="24" y="14" width="2" height="2" fill="#7B68EE" />
      <rect x="22" y="18" width="2" height="2" fill="#9370DB" />
      <rect x="20" y="20" width="2" height="2" fill="#8A2BE2" />

      {/* Upper and lower arms */}
      <rect x="14" y="8" width="2" height="2" fill="#9370DB" />
      <rect x="16" y="6" width="2" height="2" fill="#8A2BE2" />
      <rect x="14" y="22" width="2" height="2" fill="#9370DB" />
      <rect x="16" y="24" width="2" height="2" fill="#8A2BE2" />

      {/* Stars within galaxy */}
      <rect x="9" y="11" width="1" height="1" fill="#FFFFFF" />
      <rect x="12" y="9" width="1" height="1" fill="#FFFF80" />
      <rect x="21" y="11" width="1" height="1" fill="#FFFFFF" />
      <rect x="19" y="9" width="1" height="1" fill="#FFFF80" />
      <rect x="9" y="19" width="1" height="1" fill="#FFFFFF" />
      <rect x="12" y="21" width="1" height="1" fill="#FFFF80" />
      <rect x="21" y="19" width="1" height="1" fill="#FFFFFF" />
      <rect x="19" y="21" width="1" height="1" fill="#FFFF80" />

      {/* Cosmic dust */}
      <rect x="7" y="13" width="1" height="1" fill="#483D8B" />
      <rect x="11" y="15" width="1" height="1" fill="#483D8B" />
      <rect x="23" y="13" width="1" height="1" fill="#483D8B" />
      <rect x="19" y="15" width="1" height="1" fill="#483D8B" />
      <rect x="15" y="7" width="1" height="1" fill="#483D8B" />
      <rect x="15" y="23" width="1" height="1" fill="#483D8B" />

      {/* Outer glow effect */}
      <rect x="5" y="15" width="1" height="1" fill="#663399" />
      <rect x="26" y="15" width="1" height="1" fill="#663399" />
      <rect x="15" y="5" width="1" height="1" fill="#663399" />
      <rect x="15" y="25" width="1" height="1" fill="#663399" />
    </svg>
  );
}

Galaxy.propTypes = {
  size: PropTypes.number
}

export default Galaxy;