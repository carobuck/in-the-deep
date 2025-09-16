import PropTypes from 'prop-types'

function Alien({ size = 32 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 32 32" style={{ imageRendering: 'pixelated' }}>
      {/* Head (large oval) */}
      <rect x="8" y="4" width="16" height="16" fill="#7CFC00" />
      <rect x="6" y="6" width="2" height="12" fill="#7CFC00" />
      <rect x="24" y="6" width="2" height="12" fill="#7CFC00" />
      <rect x="10" y="2" width="12" height="2" fill="#7CFC00" />
      <rect x="10" y="20" width="12" height="2" fill="#7CFC00" />

      {/* Head shading */}
      <rect x="10" y="6" width="12" height="2" fill="#90EE90" />
      <rect x="12" y="4" width="8" height="2" fill="#90EE90" />

      {/* Large eyes */}
      <rect x="10" y="8" width="4" height="6" fill="#000000" />
      <rect x="18" y="8" width="4" height="6" fill="#000000" />

      {/* Eye highlights */}
      <rect x="11" y="9" width="2" height="2" fill="#FFFFFF" />
      <rect x="19" y="9" width="2" height="2" fill="#FFFFFF" />
      <rect x="11" y="12" width="1" height="1" fill="#FFFFFF" />
      <rect x="19" y="12" width="1" height="1" fill="#FFFFFF" />

      {/* Small mouth */}
      <rect x="15" y="16" width="2" height="1" fill="#000000" />

      {/* Body */}
      <rect x="12" y="22" width="8" height="6" fill="#32CD32" />
      <rect x="14" y="28" width="4" height="2" fill="#32CD32" />

      {/* Arms */}
      <rect x="8" y="24" width="4" height="2" fill="#32CD32" />
      <rect x="20" y="24" width="4" height="2" fill="#32CD32" />
      <rect x="6" y="26" width="2" height="2" fill="#32CD32" />
      <rect x="24" y="26" width="2" height="2" fill="#32CD32" />

      {/* Legs */}
      <rect x="12" y="30" width="2" height="2" fill="#32CD32" />
      <rect x="18" y="30" width="2" height="2" fill="#32CD32" />

      {/* Antennae */}
      <rect x="12" y="0" width="2" height="2" fill="#7CFC00" />
      <rect x="18" y="0" width="2" height="2" fill="#7CFC00" />
      <rect x="11" y="0" width="1" height="1" fill="#FFD700" />
      <rect x="19" y="0" width="1" height="1" fill="#FFD700" />
    </svg>
  );
}

Alien.propTypes = {
  size: PropTypes.number
}

export default Alien;