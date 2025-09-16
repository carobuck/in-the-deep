import PropTypes from 'prop-types'

function Octopus({ size = 32 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 32 32" style={{ imageRendering: 'pixelated' }}>
      {/* Head */}
      <rect x="10" y="4" width="12" height="12" fill="#8B4B8B" />
      <rect x="8" y="6" width="2" height="8" fill="#8B4B8B" />
      <rect x="22" y="6" width="2" height="8" fill="#8B4B8B" />

      {/* Eyes */}
      <rect x="12" y="8" width="2" height="2" fill="#000000" />
      <rect x="18" y="8" width="2" height="2" fill="#000000" />
      <rect x="12" y="8" width="1" height="1" fill="#FFFFFF" />
      <rect x="18" y="8" width="1" height="1" fill="#FFFFFF" />

      {/* Tentacles */}
      {/* Tentacle 1 */}
      <rect x="8" y="16" width="2" height="8" fill="#9A5A9A" />
      <rect x="6" y="20" width="2" height="4" fill="#9A5A9A" />
      <rect x="4" y="24" width="2" height="2" fill="#9A5A9A" />

      {/* Tentacle 2 */}
      <rect x="12" y="16" width="2" height="10" fill="#9A5A9A" />
      <rect x="10" y="26" width="2" height="2" fill="#9A5A9A" />

      {/* Tentacle 3 */}
      <rect x="16" y="16" width="2" height="8" fill="#9A5A9A" />
      <rect x="18" y="24" width="2" height="4" fill="#9A5A9A" />

      {/* Tentacle 4 */}
      <rect x="20" y="16" width="2" height="6" fill="#9A5A9A" />
      <rect x="22" y="22" width="2" height="2" fill="#9A5A9A" />

      {/* Tentacle 5 */}
      <rect x="24" y="16" width="2" height="8" fill="#9A5A9A" />
      <rect x="26" y="20" width="2" height="4" fill="#9A5A9A" />

      {/* Tentacle suction cups */}
      <rect x="8" y="18" width="1" height="1" fill="#B570B5" />
      <rect x="8" y="22" width="1" height="1" fill="#B570B5" />
      <rect x="12" y="20" width="1" height="1" fill="#B570B5" />
      <rect x="16" y="18" width="1" height="1" fill="#B570B5" />
      <rect x="20" y="18" width="1" height="1" fill="#B570B5" />
      <rect x="24" y="20" width="1" height="1" fill="#B570B5" />
    </svg>
  );
}

Octopus.propTypes = {
  size: PropTypes.number
}

export default Octopus;