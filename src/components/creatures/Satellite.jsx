import PropTypes from 'prop-types'

function Satellite({ size = 32 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 32 32" style={{ imageRendering: 'pixelated' }}>
      {/* Main body */}
      <rect x="12" y="12" width="8" height="8" fill="#708090" />

      {/* Body details */}
      <rect x="13" y="13" width="6" height="6" fill="#A0A0A0" />
      <rect x="14" y="14" width="4" height="4" fill="#C0C0C0" />

      {/* Solar panels */}
      <rect x="6" y="10" width="6" height="12" fill="#191970" />
      <rect x="20" y="10" width="6" height="12" fill="#191970" />

      {/* Solar panel lines */}
      <rect x="6" y="12" width="6" height="1" fill="#4169E1" />
      <rect x="6" y="15" width="6" height="1" fill="#4169E1" />
      <rect x="6" y="18" width="6" height="1" fill="#4169E1" />
      <rect x="20" y="12" width="6" height="1" fill="#4169E1" />
      <rect x="20" y="15" width="6" height="1" fill="#4169E1" />
      <rect x="20" y="18" width="6" height="1" fill="#4169E1" />

      {/* Antenna */}
      <rect x="15" y="8" width="2" height="4" fill="#696969" />
      <rect x="14" y="6" width="4" height="2" fill="#696969" />
      <rect x="13" y="4" width="2" height="2" fill="#696969" />
      <rect x="17" y="4" width="2" height="2" fill="#696969" />

      {/* Communication dish */}
      <rect x="15" y="20" width="2" height="4" fill="#696969" />
      <rect x="12" y="24" width="8" height="2" fill="#C0C0C0" />
      <rect x="13" y="26" width="6" height="1" fill="#E0E0E0" />

      {/* Blinking light */}
      <rect x="15" y="15" width="2" height="2" fill="#FF0000" />

      {/* Signal waves */}
      <rect x="10" y="7" width="1" height="1" fill="#00FF00" />
      <rect x="8" y="6" width="1" height="1" fill="#00FF00" />
      <rect x="21" y="7" width="1" height="1" fill="#00FF00" />
      <rect x="23" y="6" width="1" height="1" fill="#00FF00" />
    </svg>
  );
}

Satellite.propTypes = {
  size: PropTypes.number
}

export default Satellite;