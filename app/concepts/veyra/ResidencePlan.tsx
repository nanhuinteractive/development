const spaces = {
  garden: ["Garden", "Salon", "Suite 1", "Suite 2"],
  terrace: ["Terrace", "Salon", "Suite 1", "Suite 2", "Suite 3"],
  penthouse: ["Sky terrace", "Salon", "Suite 1", "Suite 2", "Suite 3", "Suite 4"],
};

export function ResidencePlan({unit}: {unit: keyof typeof spaces}) {
  const [outside, living, ...rooms] = spaces[unit];
  const width = 216 / rooms.length;
  return <figure style={{margin:"1.25rem 0",padding:"1rem",background:"#0c111b",color:"#e2c984"}}>
    <svg viewBox="0 0 240 132" role="img" aria-label={outside + ", " + living + " and " + rooms.length + " bedroom suites"}>
      <rect x="12" y="7" width="216" height="26" fill="#26372e" stroke="#849687" strokeDasharray="2 2"/>
      <rect x="12" y="33" width="216" height="48" fill="#202636" stroke="currentColor"/>
      <g fill="currentColor" fontFamily="sans-serif" fontSize="8" textAnchor="middle">
        <text x="120" y="23">{outside}</text><text x="120" y="61">{living}</text>
        {rooms.map((room,i)=><g key={room}><rect x={12+i*width} y="81" width={width} height="40" fill="#181e2a" stroke="currentColor"/><text x={12+(i+.5)*width} y="104">{room}</text></g>)}
      </g>
    </svg><figcaption style={{fontSize:12,color:"#b7bfd0"}}>Illustrative room arrangement · not to scale</figcaption>
  </figure>;
}
