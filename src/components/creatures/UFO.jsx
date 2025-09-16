import PropTypes from 'prop-types'

function UFO({ size = 32 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 32 32" style={{ imageRendering: 'pixelated' }}>
      {/* UFO dome */}
      <rect x="10" y="8" width="12" height="6" fill="#C0C0C0" />
      <rect x="8" y="10" width="2" height="2" fill="#C0C0C0" />
      <rect x="22" y="10" width="2" height="2" fill="#C0C0C0" />
      <rect x="12" y="6" width="8" height="2" fill="#C0C0C0" />

      {/* Dome highlight */}
      <rect x="12" y="8" width="8" height="2" fill="#E0E0E0" />
      <rect x="14" y="6" width="4" height="2" fill="#E0E0E0" />

      {/* UFO base (saucer) */}
      <rect x="6" y="14" width="20" height="6" fill="#4682B4" />
      <rect x="4" y="16" width="2" height="2" fill="#4682B4" />
      <rect x="26" y="16" width="2" height="2" fill="#4682B4" />

      {/* Base details */}
      <rect x="8" y="14" width="16" height="2" fill="#5A9BD4" />
      <rect x="10" y="18" width="12" height="2" fill="#5A9BD4" />

      {/* Landing lights */}
      <rect x="8" y="20" width="2" height="2" fill="#FFD700" />
      <rect x="14" y="20" width="2" height="2" fill="#FFD700" />
      <rect x="20" y="20" width="2" height="2" fill="#FFD700" />

      {/* Beam lines */}
      <rect x="9" y="22" width="1" height="4" fill="#FFFF80" />
      <rect x="15" y="22" width="1" height="6" fill="#FFFF80" />
      <rect x="21" y="22" width="1" height="4" fill="#FFFF80" />

      {/* Pilot window */}
      <rect x="14" y="10" width="4" height="2" fill="#00BFFF" />
      <rect x="15" y="11" width="2" height="1" fill="#87CEEB" />

      {/* Small alien pilot */}
      <rect x="15" y="9" width="2" height="2" fill="#7CFC00" />
      <rect x="15" y="9" width="1" height="1" fill="#000000" />
    </svg>
  );
}

UFO.propTypes = {
  size: PropTypes.number
}

export default UFO;