export function OrbitArt() {
  return <div className="orbit-art" aria-hidden="true">
    <svg viewBox="0 0 460 460" fill="none">
      <defs>
        <radialGradient id="orb-fill" cx=".32" cy=".25" r=".8"><stop stopColor="#d3fff4"/><stop offset=".3" stopColor="#70cdd8"/><stop offset=".65" stopColor="#5473bf"/><stop offset="1" stopColor="#171c45"/></radialGradient>
        <linearGradient id="orbit-line"><stop stopColor="#8ce4d1"/><stop offset=".5" stopColor="#a6a4ff"/><stop offset="1" stopColor="#8ce4d1" stopOpacity=".1"/></linearGradient>
      </defs>
      <circle cx="230" cy="230" r="196" stroke="#8faada" strokeOpacity=".12" strokeDasharray="2 10"/>
      <path d="M230 17V48M230 412V443M17 230H48M412 230H443" stroke="#a1b8db" strokeOpacity=".45"/>
      <g className="orbit-rings"><ellipse cx="230" cy="230" rx="205" ry="74" transform="rotate(-35 230 230)" stroke="url(#orbit-line)"/><ellipse cx="230" cy="230" rx="172" ry="109" transform="rotate(48 230 230)" stroke="url(#orbit-line)" strokeOpacity=".5"/></g>
      <circle cx="230" cy="230" r="98" fill="url(#orb-fill)"/>
      <ellipse cx="230" cy="230" rx="205" ry="74" transform="rotate(-35 230 230)" stroke="url(#orbit-line)" strokeWidth="1.5" strokeDasharray="370 560"/>
      <circle cx="387" cy="120" r="7" fill="#b7f1de"/><circle cx="96" cy="150" r="4" fill="#b9a7ff"/>
    </svg>
    <span className="orbit-label">THINK. BUILD. ITERATE.</span>
  </div>
}

export function ProjectArt({ name }) {
  return <div className={`project-art art-${name.toLowerCase()}`} aria-hidden="true">
    {name === 'Aither' ? <><div className="aither-halo"/><div className="waveform">{[20,36,58,32,76,100,62,40,84,54,28,44,18].map((height, i) => <i key={i} style={{height: `${height}%`}} />)}</div><span>emotion → understanding</span></> : name === 'EngMaster' ? <><div className="idea-node node-left">idea</div><div className="idea-connector"/><div className="idea-node node-center">✳</div><div className="idea-connector"/><div className="idea-node node-right">build</div></> : <><div className="campus campus-one"/><div className="campus campus-two"/><div className="campus campus-three"/><div className="campus-orbit"/><span>Find your next chapter.</span></>}
  </div>
}
