export const SITE_VERSION = "V8";

export default function Logo({size=38}:{size?:number}){
  return <svg className="neural-logo" width={size} height={size} viewBox="0 0 48 48" fill="none" aria-hidden="true">
    <g stroke="#238aff" strokeWidth="1.8">
      {[0,1].map(i=><g key={i} transform={"translate("+(i?30:18)+" 24)"}>
        <ellipse rx="16" ry="10.5"/>
        <ellipse rx="16" ry="10.5" pathLength="100" stroke="#c0ecff" strokeDasharray="16 84" className="neural-signal"/>
      </g>)}
    </g>
    <g className="neural-core" fill="#b5e2ff"><circle cx="24" cy="20.5" r="1.15"/><circle cx="24" cy="27.5" r="1.15"/></g>
  </svg>;
}
