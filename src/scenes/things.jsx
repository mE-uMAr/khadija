// Paper cut-outs that live on the planet. Bottom edge = ground.
export const Tulip = ({ c = '#F0442C' }) => (
  <svg viewBox="0 0 60 100"><path d="M30 98V44" stroke="#14633B" strokeWidth="7" /><path d="M30 92C12 90 6 74 6 62c14 2 24 14 24 30zM30 92c18-2 24-16 24-26-14 2-24 12-24 26z" fill="#14633B" /><path d="M10 10l12 10 8-16 8 16 12-10c4 24-4 42-20 42S6 34 10 10z" fill={c} /></svg>
)
export const Pine = () => (
  <svg viewBox="0 0 100 170"><rect x="42" y="130" width="16" height="40" fill="#8A4B22" /><path d="M50 4l30 48H66l24 40H74l22 44H4l22-44H10l24-40H20z" fill="#14633B" /></svg>
)
export const Tree = ({ c = '#FF7FAE' }) => (
  <svg viewBox="0 0 140 170"><path d="M62 170l4-80h10l4 80zM70 120l24-24 6 6-28 30z" fill="#8A4B22" /><path d="M24 92C4 86 2 58 22 50 20 26 44 14 60 22c12-18 44-14 48 8 24 2 34 30 16 44 2 24-24 36-40 24-16 14-50 12-60-6z" fill={c} /><g fill="#FFF7E8"><circle cx="48" cy="50" r="6" /><circle cx="86" cy="42" r="6" /><circle cx="104" cy="70" r="6" /><circle cx="64" cy="80" r="6" /></g></svg>
)
export const House = () => (
  <svg viewBox="0 0 160 150"><rect x="104" y="14" width="18" height="44" fill="#A8321F" /><rect x="24" y="62" width="112" height="88" fill="#FFF7E8" /><path d="M8 72L80 8l72 64z" fill="#F0442C" /><path d="M66 150v-40a15 15 0 0 1 30 0v40z" fill="#2B5FD9" /><circle cx="89" cy="126" r="3" fill="#FFC634" /><rect x="36" y="86" width="20" height="24" rx="3" fill="#FFC634" /><rect x="106" y="86" width="20" height="24" rx="3" fill="#FFC634" /></svg>
)
export const Mushroom = () => (
  <svg viewBox="0 0 90 90"><path d="M32 46h26l5 38c0 8-36 8-36 0z" fill="#FFF7E8" /><path d="M4 50C4 20 24 4 45 4s41 16 41 46c-20 8-62 8-82 0z" fill="#F0442C" /><g fill="#FFF7E8"><circle cx="30" cy="28" r="8" /><circle cx="58" cy="20" r="6" /><circle cx="66" cy="40" r="7" /></g></svg>
)
export const Snowman = () => (
  <svg viewBox="0 0 110 160"><path d="M24 92L4 72M86 92l20-22" stroke="#8A4B22" strokeWidth="5" strokeLinecap="round" /><circle cx="55" cy="118" r="42" fill="#fff" /><circle cx="55" cy="58" r="28" fill="#fff" /><path d="M32 30h46v8H32zM38 6h34v28H38z" fill="#231A35" /><path d="M32 78c14 8 32 8 46 0l3 9c-16 8-36 8-52 0z" fill="#2B5FD9" /><circle cx="50" cy="54" r="3.500" fill="#231A35" /><circle cx="68" cy="54" r="3.500" fill="#231A35" /><path d="M58 60l24 5-24 5z" fill="#FF8A2B" /><circle cx="56" cy="106" r="4" fill="#231A35" /><circle cx="56" cy="122" r="4" fill="#231A35" /></svg>
)
export const Cactus = () => (
  <svg viewBox="0 0 110 140"><path d="M55 138V24M55 92H22V60M55 78h34V44" fill="none" stroke="#1F8A54" strokeWidth="24" strokeLinecap="round" strokeLinejoin="round" /><circle cx="55" cy="10" r="10" fill="#FF7FAE" /><circle cx="89" cy="30" r="7" fill="#FFC634" /></svg>
)
export const Cloud = (p) => (
  <svg viewBox="0 0 200 90" {...p}><path d="M30 86C0 86-4 50 24 46 24 16 64 8 78 30 96-6 150 4 148 40c40-8 58 46 20 46z" fill="#FFF7E8" /></svg>
)
