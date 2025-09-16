import PropTypes from 'prop-types'

function Jellyfish({ size = 32 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 32 32" style={{ imageRendering: 'pixelated' }}>
      {/* Bell/Head */}
      <rect x="8" y="4" width="16" height="8" fill="#4169E1" />
      <rect x="6" y="6" width="2" height="4" fill="#4169E1" />
      <rect x="24" y="6" width="2" height="4" fill="#4169E1" />
      <rect x="10" y="2" width="12" height="2" fill="#4169E1" />

      {/* Bell pattern */}
      <rect x="10" y="6" width="2" height="4" fill="#6495ED" />
      <rect x="14" y="6" width="4" height="4" fill="#6495ED" />
      <rect x="20" y="6" width="2" height="4" fill="#6495ED" />

      {/* Tentacles */}
      <rect x="10" y="12" width="2" height="12" fill="#87CEEB" />
      <rect x="8" y="16" width="2" height="8" fill="#87CEEB" />
      <rect x="14" y="12" width="2" height="14" fill="#87CEEB" />
      <rect x="18" y="12" width="2" height="16" fill="#87CEEB" />
      <rect x="22" y="12" width="2" height="10" fill="#87CEEB" />
      <rect x="12" y="26" width="2" height="2" fill="#87CEEB" />
      <rect x="16" y="28" width="2" height="2" fill="#87CEEB" />

      {/* Shorter tentacles */}
      <rect x="12" y="12" width="2" height="8" fill="#ADD8E6" />
      <rect x="20" y="12" width="2" height="6" fill="#ADD8E6" />

      {/* Bioluminescent spots */}
      <rect x="12" y="8" width="1" height="1" fill="#00FFFF" />
      <rect x="16" y="7" width="1" height="1" fill="#00FFFF" />
      <rect x="19" y="8" width="1" height="1" fill="#00FFFF" />

      {/* Glow effect pixels */}
      <rect x="11" y="14" width="1" height="1" fill="#87CEFA" />
      <rect x="15" y="16" width="1" height="1" fill="#87CEFA" />
      <rect x="19" y="14" width="1" height="1" fill="#87CEFA" />
    </svg>
  );
}

Jellyfish.propTypes = {
  size: PropTypes.number
}

export default Jellyfish;