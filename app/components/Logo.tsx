/** Shared vector mark. Two passes let the orbit cross behind the neural core. */
export default function Logo({size=32}:{size?:number}) {
  return (
    <svg aria-hidden="true" width={size} height={size} viewBox="0 0 48 48" fill="none" className="neural-logo" xmlns="http://www.w3.org/2000/svg">
      <g transform="rotate(-39 24 24)">
        <ellipse cx="24" cy="24" rx="25" ry="5.3" stroke="#145cff" strokeWidth="1.65"/>
        <circle cx="24" cy="24" r="11.9" fill="#061d5a" stroke="#387eff" strokeWidth="1.3"/>
        <path d="M13 24 18 15 26 14 34 20 35 28 29 34 20 35 13 24Z" fill="#124dce" fillOpacity=".75"/>
        <g className="neural-core" strokeLinejoin="round">
          <path d="M14 21 21 15 28 17 34 23 30 32 22 34 15 28Z M14 21 24 24 21 15 M28 17 24 24 34 23 M22 34 24 24 30 32 M15 28 24 24" stroke="#83b9ff" strokeWidth="1.15"/>
          <g fill="#bbd8ff">
            <circle cx="14" cy="21" r="1.6"/><circle cx="21" cy="15" r="1.6"/>
            <circle cx="28" cy="17" r="1.55"/><circle cx="34" cy="23" r="1.65"/>
            <circle cx="30" cy="32" r="1.5"/><circle cx="22" cy="34" r="1.45"/>
            <circle cx="15" cy="28" r="1.55"/>
          </g>
          <circle cx="24" cy="24" r="4.4" fill="#699fff" opacity=".7"/>
          <circle cx="24" cy="24" r="2.45" fill="white"/>
        </g>
        <path d="M-1 24a25 5.3 0 0 0 50 0" stroke="#032c98" strokeWidth="4.2"/>
        <path d="M-1 24a25 5.3 0 0 0 50 0" stroke="#347aff" strokeWidth="2.35"/>
        <path d="M-1 24a25 5.3 0 0 0 50 0" stroke="#eaf3ff" pathLength="100" strokeDasharray="11 89" strokeWidth="1.8" strokeLinecap="round" className="neural-signal"/>
      </g>
    </svg>
  );
}
