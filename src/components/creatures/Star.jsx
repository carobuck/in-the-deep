import PropTypes from 'prop-types'

function Star({ size = 32 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 32 32" style={{ imageRendering: 'pixelated' }}>
      {/* Star center */}
      <rect x="14" y="14" width="4" height="4" fill="#FFD700" />

      {/* Star points */}
      <rect x="15" y="10" width="2" height="4" fill="#FFD700" />
      <rect x="15" y="18" width="2" height="4" fill="#FFD700" />
      <rect x="10" y="15" width="4" height="2" fill="#FFD700" />
      <rect x="18" y="15" width="4" height="2" fill="#FFD700" />

      {/* Diagonal points */}
      <rect x="12" y="12" width="2" height="2" fill="#FFD700" />
      <rect x="18" y="12" width="2" height="2" fill="#FFD700" />
      <rect x="12" y="18" width="2" height="2" fill="#FFD700" />
      <rect x="18" y="18" width="2" height="2" fill="#FFD700" />

      {/* Star highlights */}
      <rect x="14" y="14" width="2" height="2" fill="#FFFF80" />
      <rect x="15" y="11" width="1" height="2" fill="#FFFF80" />
      <rect x="11" y="15" width="2" height="1" fill="#FFFF80" />

      {/* Twinkle effects */}
      <rect x="8" y="8" width="1" height="1" fill="#FFFFFF" />
      <rect x="23" y="7" width="1" height="1" fill="#FFFFFF" />
      <rect x="7" y="23" width="1" height="1" fill="#FFFFFF" />
      <rect x="24" y="24" width="1" height="1" fill="#FFFFFF" />

      {/* Small sparkles */}
      <rect x="9" y="16" width="1" height="1" fill="#FFFF80" />
      <rect x="22" y="15" width="1" height="1" fill="#FFFF80" />
      <rect x="16" y="9" width="1" height="1" fill="#FFFF80" />
      <rect x="15" y="22" width="1" height="1" fill="#FFFF80" />
    </svg>
  );
}

Star.propTypes = {
  size: PropTypes.number
}

export default Star;