import PropTypes from 'prop-types'

function Shark({ size = 32 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 32 32" style={{ imageRendering: 'pixelated' }}>
      {/* Body */}
      <rect x="8" y="12" width="16" height="6" fill="#708090" />
      <rect x="6" y="14" width="2" height="2" fill="#708090" />

      {/* Nose */}
      <rect x="24" y="14" width="4" height="2" fill="#708090" />
      <rect x="28" y="15" width="2" height="1" fill="#708090" />

      {/* Tail */}
      <rect x="2" y="14" width="4" height="2" fill="#708090" />
      <rect x="4" y="10" width="2" height="4" fill="#708090" />
      <rect x="4" y="16" width="2" height="4" fill="#708090" />

      {/* Dorsal fin */}
      <rect x="12" y="8" width="6" height="4" fill="#696969" />
      <rect x="14" y="6" width="2" height="2" fill="#696969" />

      {/* Side fins */}
      <rect x="18" y="18" width="4" height="2" fill="#696969" />
      <rect x="10" y="18" width="4" height="2" fill="#696969" />

      {/* Eye */}
      <rect x="20" y="13" width="2" height="2" fill="#000000" />
      <rect x="20" y="13" width="1" height="1" fill="#FFFFFF" />

      {/* Gills */}
      <rect x="16" y="12" width="1" height="6" fill="#2F4F4F" />
      <rect x="18" y="12" width="1" height="6" fill="#2F4F4F" />

      {/* Teeth/mouth */}
      <rect x="26" y="15" width="1" height="1" fill="#FFFFFF" />
      <rect x="25" y="15" width="1" height="1" fill="#000000" />

      {/* Belly */}
      <rect x="10" y="16" width="12" height="2" fill="#A9A9A9" />
    </svg>
  );
}

Shark.propTypes = {
  size: PropTypes.number
}

export default Shark;