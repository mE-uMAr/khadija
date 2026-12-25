// The star. Faces right. Feet sit on the bottom edge of the viewBox.
const Leg = ({ x, back, n }) => (
  <g className={`leg leg${n}`} style={{ transformOrigin: `${x + 7}px 128px` }}>
    <rect x={x} y="118" width="15" height="50" rx="7" fill={back ? '#E3CDA8' : '#FFF7E8'} />
    <path d={`M${x} 160h15v7a3 3 0 0 1-3 3h-9a3 3 0 0 1-3-3z`} fill="#4A2B3B" />
  </g>
)

export default function Goat({ walking, munching, wear, className = '', ...rest }) {
  return (
    <svg viewBox="0 0 200 170" className={`goat ${walking ? 'walking' : ''} ${munching ? 'munching' : ''} ${className}`} aria-hidden="true" {...rest}>
      <Leg x={56} back n={1} />
      <Leg x={104} back n={2} />
      <g className="bob">
        <path className="tail" d="M40 92C26 90 20 76 26 66c4 8 12 10 22 14z" fill="#FFF7E8" />
        <path d="M34 104c0-20 14-30 32-29 6-6 16-6 21-1 7-5 17-3 21 3 18 2 26 14 25 30-1 20-14 32-34 32H66c-20 0-32-14-32-35z" fill="#FFF7E8" />
        <path d="M60 104c8 8 18 8 25 1M90 116c6 5 13 5 18 0" fill="none" stroke="#E3CDA8" strokeWidth="4" strokeLinecap="round" />
        {wear === 'backpack' && <g>
          <rect x="42" y="56" width="42" height="46" rx="14" fill="#2B5FD9" />
          <rect x="49" y="78" width="28" height="18" rx="6" fill="#FFC634" />
          <path d="M78 62c14 6 18 24 12 46" fill="none" stroke="#1D429B" strokeWidth="6" strokeLinecap="round" />
        </g>}
        <g className="head">
          <path d="M138 98c-3 14 1 22 9 27 5-7 9-16 7-27z" fill="#E3CDA8" />
          <path d="M112 38C94 36 84 22 90 6c8 12 20 14 34 20z" fill="#A8632B" />
          <path d="M136 32c-10-8-12-20-4-31 3 11 11 17 20 25z" fill="#C67A38" />
          <path d="M100 62c-1-24 16-38 37-37 21 0 33 13 36 29 12 5 17 14 15 25-2 13-13 20-27 20h-28c-20 0-32-14-33-37z" fill="#FFF7E8" />
          <path d="M118 36c0-10 10-13 15-7 4-7 15-6 17 2 8-1 11 8 5 13-10 6-28 5-37-8z" fill="#EBD9BB" />
          <g className="ear">
            <path d="M110 56c-16-8-32-3-38 8 10 12 28 12 40 4z" fill="#EBD9BB" />
            <path d="M104 59c-9-4-18-2-23 4 7 6 16 6 23 2z" fill="#FF9DBF" />
          </g>
          <g className="eye">
            <ellipse cx="146" cy="60" rx="6.5" ry="8.5" fill="#231A35" />
            <circle cx="148.500" cy="56.500" r="2.400" fill="#fff" />
          </g>
          <circle cx="134" cy="78" r="8" fill="#FF9DBF" />
          <path d="M177 66c5-1 9 2 8 5-1 4-7 4-9 1z" fill="#4A2B3B" />
          <path className="mouth" d="M162 85c5 4 12 3 16-2" fill="none" stroke="#4A2B3B" strokeWidth="3.500" strokeLinecap="round" />
          {wear === 'headphones' && <g>
            <path d="M112 64C106 30 124 14 142 16" fill="none" stroke="#F0442C" strokeWidth="8" strokeLinecap="round" />
            <rect x="101" y="50" width="22" height="32" rx="11" fill="#F0442C" />
            <rect x="106" y="57" width="9" height="18" rx="4.500" fill="#FFC634" />
          </g>}
          {wear === 'shades' && <g fill="#231A35">
            <path d="M108 50l28 3-1 6-28-3z" />
            <path d="M132 50h32c2 14-5 22-15 22s-17-8-17-22zM166 50h12c2 11-1 18-8 18z" />
            <path d="M139 55l8 0-7 8z" fill="#fff" />
          </g>}
          {wear === 'party' && <g>
            <path d="M116 32L142-16l20 44c-14 9-32 11-46 4z" fill="#F0442C" />
            <path d="M126 14l28-6 5 11-38 9z" fill="#FFC634" />
            <circle cx="142" cy="-16" r="9" fill="#FF9DBF" />
          </g>}
        </g>
        <path d="M112 97c8 8 22 11 34 8" fill="none" stroke="#F0442C" strokeWidth="8" strokeLinecap="round" />
        <circle cx="134" cy="113" r="8" fill="#FFC634" />
        <circle cx="134" cy="115" r="2.200" fill="#4A2B3B" />
      </g>
      <Leg x={44} n={3} />
      <Leg x={114} n={4} />
    </svg>
  )
}
