export const SITE_VERSION = "V8.1";

export default function Logo({size=38}:{size?:number}){
  return <svg className="neural-logo" width={size} height={size} viewBox="0 0 48 48" fill="none" aria-hidden="true">
    <g stroke="#238aff" strokeWidth="1.15">
      {[0,1].map(i=><g key={i} transform={`translate(24 24) rotate(${i ? -30 : 26})`}>
        <ellipse rx={i ? 23 : 20} ry={i ? 7 : 9}/>
        <ellipse rx={i ? 23 : 20} ry={i ? 7 : 9} pathLength="100" stroke="#c0ecff" strokeDasharray="16 84" className="neural-signal"/>
      </g>)}
    </g>
    <g className="neural-core" fill="#b5e2ff"><circle cx="17" cy="28" r="1.15"/><circle cx="31" cy="20" r="1.15"/></g>
  </svg>;
}
