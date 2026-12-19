const repeat = (n:number) => Array.from({length:n},(_,i)=>i)

export function Art({name}:{name?:string}) {
  return <svg viewBox="0 0 320 320" aria-hidden="true" className="art" fill="none">
    {name==='signal' && <>
      <defs>
        <linearGradient id="electric" x2="1" y2=".3">
          <stop stopColor="#344bff"/><stop offset=".4" stopColor="#82f6ff"/>
          <stop offset=".65" stopColor="#578aff"/><stop offset="1" stopColor="#998aff"/>
        </linearGradient>
      </defs>
      {repeat(84).map(i=><path key={i} stroke="url(#electric)" strokeWidth=".9"
        d={`M-20 ${105+i*1.6} C60 ${-30+i*4.4} 94 ${295-i*2.8} 160 ${115+i*.55} S245 ${80+i*2.2} 340 ${136-i*1.35}`}/>)}
    </>}
    {name==='route' && <g transform="rotate(-22 160 160)">
      {repeat(24).map(i=><path key={i} stroke="#454342" strokeWidth={i%5?1:3}
        d={`M-60 ${i*19-60}h470 M${i*22-70} -60v480`}/>)}
      <path d="M-30 170L116 116 208 137 351 103 M122 -20L170 260" stroke="#1b1b1b" strokeWidth="17"/>
      <path d="M-30 170L116 116 208 137 351 103 M122 -20L170 260" stroke="#555" strokeWidth="3"/>
      <path d="M62 206V149L116 128H194V73H260" stroke="#ff703d" strokeWidth="4" strokeLinejoin="round"/>
      <circle cx="62" cy="206" r="8" fill="#fff"/><circle cx="260" cy="73" r="14" fill="#ff703d" stroke="#ff703d55" strokeWidth="14"/>
    </g>}
    {name==='leaf' && <g transform="translate(164 138) rotate(35)">
      {repeat(48).map(i=><ellipse key={i} rx={115-i*2.25} ry="110" stroke="#cdff7d" strokeWidth=".9" transform={`rotate(${i*2})`}/>)}
    </g>}
    {name==='boxes' && <g transform="translate(160 134) scale(1 .51) rotate(45)">
      {repeat(14).map(i=><rect key={i} x={-78+i*6} y={-78+i*6} width="156" height="156" transform="translate(-42 -42)" fill="#402739" stroke="#ffb2d8" strokeWidth="2"/>)}
    </g>}
    {name==='pulse' && <g stroke="#ffacbf">
      {repeat(27).map(i=><path key={i} strokeWidth="1.2" opacity={1-i*.024}
        d={`M0 ${140+i} H74 Q90 ${105+i*2} 106 ${140+i} L124 155 L${148+i} ${42+i*2} L${178+i} ${210-i} L207 ${140+i} Q232 ${70+i*2} 258 ${140+i} H320`}/>)}
    </g>}
    {name==='radar' && <g transform="translate(160 135)" stroke="#72f4cf">
      {repeat(6).map(i=><circle key={i} r={20+i*18} opacity=".5"/>)}
      <path d="M-122 0H122M0 -122V122" opacity=".4"/>
      <path d="M0 0L-12 -110A111 111 0 0 1 94 -58Z" fill="#5dfbc3" fillOpacity=".19"/>
      <path d="M0 0L94 -58" strokeWidth="3"/>
      <g fill="#aeffe8"><circle cx="-31" cy="57" r="4"/><circle cx="63" cy="-46" r="6"/><circle cx="-73" cy="-30" r="3"/></g>
    </g>}
    {name==='sorter' && <g strokeLinejoin="round">
      <path d="M38 194L86 73L192 109V139" stroke="#7293b0" strokeWidth="22"/>
      {[[38,194],[86,73],[192,109]].map(([x,y])=><circle key={x} cx={x} cy={y} r="17" fill="#b5e3ff" stroke="#354d67" strokeWidth="6"/>)}
      <path d="M168 169V142H216V169" stroke="#d5ecff" strokeWidth="7"/>
      {['#ff674f','#56d6a0','#609dff'].map((color,i)=><rect key={color} x={120+i*55} y={i===1?151:181} width="34" height="34" rx="4" fill={color}/>)}
      <path d="M15 220H300" stroke="#7293b0" strokeWidth="5"/>
    </g>}
    {name==='syntax' && <g stroke="#cab6ff" strokeWidth="2" fill="#412563">
      <path fill="none" d="M160 65L93 132L54 202M160 65L227 132L266 202M93 132L126 202M227 132L194 202"/>
      {[[160,65],[93,132],[227,132],[54,202],[126,202],[194,202],[266,202]].map(([x,y],i)=>
        <g key={x}><circle cx={x} cy={y} r="22"/><text x={x} y={y+6} stroke="none" fill="white" textAnchor="middle" fontFamily="monospace" fontSize="20">{['+','×','−','a','b','c','d'][i]}</text></g>)}
    </g>}
    {name==='stock' && <g transform="translate(160 139) rotate(-15)">
      {repeat(35).map(i=><rect key={i} x={i%7*32-110} y={Math.floor(i/7)*32-78} width="26" height="26" rx="4"
        fill={i===17?'#fff8c4':i%4?'#c48d3e':'none'} stroke="#ffda87"/>)}
    </g>}
    {!name && <g stroke="currentColor" strokeWidth="5">
      {repeat(12).map(i=><path key={i} transform={`rotate(${15*i} 160 160)`} d="M160 50V270"/>)}
    </g>}
  </svg>
}
