// A top-down plan of a venue. The active zone fills red.
const Z = { stage: [214, 62, 232, 96], green: [40, 40, 132, 84], dock: [488, 40, 132, 84], house: [150, 214, 360, 300], crew: [40, 214, 82, 180], control: [264, 548, 132, 52], foyer: [40, 640, 580, 96] }
const N = { stage: 'Stage', green: 'Green room', dock: 'Loading bay', house: 'Audience', crew: 'Crew', control: 'Control', foyer: 'Foyer' }
export default function GroundPlan({ zone }) {
  const cls = (z) => `transition-colors duration-500 ${zone === z ? 'fill-cue' : 'fill-white'}`
  const txt = (z) => `transition-colors duration-500 ${zone === z ? 'fill-white' : 'fill-ink'}`
  const label = (z) => { const [x, y, w, h] = Z[z]; return <text x={x + w / 2} y={y + h / 2 + 7} textAnchor="middle" fontSize="21" fontWeight="750" className={txt(z)}>{N[z]}</text> }
  return (
    <svg viewBox="0 0 660 780" role="img" aria-label={`Venue plan with ${N[zone]} highlighted`} className="h-auto max-h-[calc(100svh-150px)] w-full">
      <g fill="none" stroke="#161216" strokeWidth="9" strokeLinejoin="miter"><path d="M16 780V16h628v764" /><path d="M16 616h210M434 616h210M190 16v150M470 16v150M190 166h24M446 166h24" /></g>
      <g stroke="#161216" strokeWidth="3">
        {['green', 'dock', 'crew', 'control', 'foyer'].map((z) => { const [x, y, w, h] = Z[z]; return <rect key={z} x={x} y={y} width={w} height={h} className={cls(z)} /> })}
        <path d="M214 62H446V150Q330 190 214 150Z" className={cls('stage')} />
      </g>
      <g className={`transition-colors duration-500 ${zone === 'house' ? 'fill-cue' : 'fill-[#cfc9c8]'}`}>
        {Array.from({ length: 9 }, (_, r) => Array.from({ length: 15 }, (_, k) => { if (k === 7) return null; const a = (k - 7) * 0.079, R = 190 + r * 33; return <rect key={`${r}-${k}`} x="-8" y="-9" width="17" height="19" rx="4" transform={`translate(${330 + Math.sin(a) * R} ${44 + Math.cos(a) * R}) rotate(${(-a * 180) / Math.PI})`} /> }))}
      </g>
      <path d="M81 394V606M81 214V124M122 300H196M330 548V524M554 124V200Q554 230 500 230" fill="none" stroke="#161216" strokeWidth="2.5" strokeDasharray="2 9" strokeLinecap="round" />
      {zone === 'house' && <><rect x="262" y="332" width="136" height="42" rx="4" fill="#fff" /><text x="330" y="360" textAnchor="middle" fontSize="21" fontWeight="750" fill="#161216">Audience</text></>}
      {['stage', 'green', 'dock', 'crew', 'control', 'foyer'].map((z) => <g key={z}>{label(z)}</g>)}
    </svg>
  )
}
