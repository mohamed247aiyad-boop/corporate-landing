const paths = {
  ring: <circle cx="12" cy="12" r="5" fill="none" stroke="currentColor" strokeWidth="2" />,
  user: <g fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="8" r="4" /><path d="M4 21c0-4.4 3.6-7 8-7s8 2.6 8 7" /></g>,
  pin: <g fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M12 21s7-6.2 7-11.5A7 7 0 0 0 5 9.500C5 14.800 12 21 12 21z" /><circle cx="12" cy="9.500" r="2.500" /></g>,
  phone: <path fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" d="M5 4h4l2 5-2.500 1.500a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2z" />,
  chevron: <path d="M5 8l5 5 5-5" fill="none" stroke="currentColor" strokeWidth="2.400" strokeLinecap="round" strokeLinejoin="round" />,
  target: <g fill="none" stroke="currentColor" strokeWidth="6" strokeLinecap="round"><path d="M44 14A30 30 0 1 0 58 40" /><path d="M36 26A16 16 0 1 0 46 40" /><circle cx="34" cy="34" r="3" fill="currentColor" /><path d="M36 32l22-22M50 10h8v8" strokeWidth="5" /></g>,
  badge: <g fill="currentColor"><path d="M14 6h40a6 6 0 0 1 6 6v36a6 6 0 0 1-6 6H14a6 6 0 0 1-6-6V12a6 6 0 0 1 6-6zm6 12v6h28v-6zm0 12v5h20v-5zm0 11v5h14v-5z" fillRule="evenodd" /><circle cx="50" cy="52" r="10" stroke="#000" strokeWidth="3" /><path d="M44 60l-2 10 8-4 8 4-2-10z" /></g>,
  facebook: <path fill="currentColor" fillRule="evenodd" d="M3 3h18v18h-5.600v-6.900h2.300l.4-2.800h-2.700V9.600c0-.8.300-1.400 1.400-1.400h1.400V5.800c-.3 0-1.100-.1-2.100-.1-2.100 0-3.500 1.300-3.500 3.600v2H9.300v2.800h2.600V21H3z" />,
  x: <path fill="currentColor" d="M17.800 3h3.300l-7.200 8.300L22.400 22h-6.600l-5.200-6.800L4.700 22H1.400l7.700-8.800L1 3h6.800l4.700 6.200zm-1.200 17h1.800L6.900 4.900H5z" />,
  linkedin: <path fill="currentColor" d="M3 3h18v18H3zm4.500 6.500v8h2.700v-8zm1.350-3.800a1.600 1.600 0 1 0 0 3.200 1.600 1.600 0 0 0 0-3.200zM11.800 9.500v8h2.700v-4.100c0-1.100.5-1.800 1.400-1.800s1.300.7 1.300 1.800v4.100h2.700v-4.700c0-2.200-1.100-3.500-2.900-3.500-1.100 0-1.900.5-2.500 1.300V9.500z" fillRule="evenodd" />,
}
const boxes = { ring: '0 0 24 24', user: '0 0 24 24', pin: '0 0 24 24', phone: '0 0 24 24', chevron: '0 0 20 20', target: '0 0 68 68', badge: '0 0 68 76', facebook: '0 0 24 24', x: '0 0 24 24', linkedin: '0 0 24 24' }
export function Icon({ name, className = '', size }) {
  return <svg className={`icon ${className}`} viewBox={boxes[name]} width={size} height={size} aria-hidden="true" focusable="false">{paths[name]}</svg>
}
