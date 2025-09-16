import PropTypes from 'prop-types'

function Pufferfish({ size = 32 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 32 32" style={{ imageRendering: 'pixelated' }}>
      {/* Body (round) */}
      <rect x="8" y="8" width="16" height="16" fill="#8FBC8F" />
      <rect x="6" y="10" width="2" height="12" fill="#8FBC8F" />
      <rect x="24" y="10" width="2" height="12" fill="#8FBC8F" />
      <rect x="10" y="6" width="12" height="2" fill="#8FBC8F" />
      <rect x="10" y="24" width="12" height="2" fill="#8FBC8F" />

      {/* Spikes */}
      <rect x="12" y="4" width="2" height="2" fill="#228B22" />
      <rect x="16" y="4" width="2" height="2" fill="#228B22" />
      <rect x="20" y="4" width="2" height="2" fill="#228B22" />
      <rect x="4" y="12" width="2" height="2" fill="#228B22" />
      <rect x="4" y="16" width="2" height="2" fill="#228B22" />
      <rect x="26" y="12" width="2" height="2" fill="#228B22" />
      <rect x="26" y="16" width="2" height="2" fill="#228B22" />
      <rect x="12" y="26" width="2" height="2" fill="#228B22" />
      <rect x="16" y="26" width="2" height="2" fill="#228B22" />
      <rect x="20" y="26" width="2" height="2" fill="#228B22" />

      {/* Eyes */}
      <rect x="18" y="12" width="4" height="4" fill="#000000" />
      <rect x="18" y="12" width="2" height="2" fill="#FFFFFF" />

      {/* Mouth */}
      <rect x="20" y="18" width="2" height="2" fill="#000000" />

      {/* Belly stripes */}
      <rect x="10" y="16" width="12" height="2" fill="#90EE90" />
      <rect x="10" y="20" width="12" height="2" fill="#90EE90" />
    </svg>
  );
}

Pufferfish.propTypes = {
  size: PropTypes.number
}

export default Pufferfish;