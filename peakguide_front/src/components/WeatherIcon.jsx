import './WeatherIcon.css';

const icons = {
  clear: <><circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M2 12h2m16 0h2M5 5l2 2m10 10 2 2M5 19l2-2M17 7l2-2"/></>,
  partly: <><circle cx="8" cy="8" r="4"/><path d="M8 1v1M1 8h1m1-5 1 1M6 20a5 5 0 1 1 2-9 6 6 0 0 1 11 3 3 3 0 1 1 0 6H6Z"/></>,
  cloudy: <path d="M6 19a5 5 0 1 1 2-9 6 6 0 0 1 11 3 3 3 0 1 1 0 6H6Z"/>,
  fog: <><path d="M6 12a4 4 0 1 1 2-7 5 5 0 0 1 9 3 3 3 0 0 1 3 4M3 16h18M5 20h14"/></>,
  snow: <><path d="M12 2v20M3 7l18 10M3 17L21 7M9 4l3 3 3-3M9 20l3-3 3 3M3 11l4-1-1-4m12 12-1-4 4-1M3 13l4 1-1 4m12-12-1 4 4 1"/></>,
  thunder: <><path d="M6 14a5 5 0 1 1 2-9 6 6 0 0 1 11 3 3 3 0 0 1 1 6M13 12l-4 6h5l-3 5"/></>,
  temperature: <><path d="M9 14.8V5a3 3 0 0 1 6 0v9.8a5 5 0 1 1-6 0Z"/><path d="M12 8v10"/><circle cx="12" cy="18" r="1"/></>,
  wind: <><path d="M3 8h12a3 3 0 1 0-3-3M3 12h16a3 3 0 1 1-3 3M3 16h6a3 3 0 1 1-3 3"/></>,
  gust: <><path d="M2 7h13a3 3 0 1 0-3-3M2 12h17a3 3 0 1 1-3 3M2 17h8"/><path d="m11 20 3-3-3-3"/></>,
  rain: <><path d="M12 3s-7 8-7 12a7 7 0 0 0 14 0c0-4-7-12-7-12Z"/><path d="M9 16a3 3 0 0 0 3 3"/></>,
  sunrise: <><path d="M2 18h20M5 15a7 7 0 0 1 14 0M12 2v7m-3-3 3-3 3 3M3 7l2 2m14 0 2-2"/></>,
  sunset: <><path d="M2 18h20M5 15a7 7 0 0 1 14 0M12 2v7m-3-3 3 3 3-3M3 7l2 2m14 0 2-2"/></>,
  dawn: <><path d="M2 18h20M5 15a7 7 0 0 1 14 0M12 3v2M4 7l2 2m12 0 2-2"/></>,
  dusk: <><path d="M2 18h20M5 15a7 7 0 0 1 14 0M20 3a4 4 0 0 1-5 5 4 4 0 0 0 5-5Z"/></>,
};

const cloud = 'M24 58h50a14 14 0 0 0-4-27 20 20 0 0 0-38 6 11 11 0 0 0-8 21z';
const animatedIcons = {
  clear: <><g className="wx-anim-rays">{[[50,8,50,20],[50,80,50,92],[8,50,20,50],[80,50,92,50],[20,20,28,28],[72,72,80,80],[20,80,28,72],[72,28,80,20]].map(([x1,y1,x2,y2]) => <line key={`${x1}-${y1}`} x1={x1} y1={y1} x2={x2} y2={y2}/>)}</g><circle className="wx-anim-sun" cx="50" cy="50" r="18"/></>,
  partly: <><circle className="wx-anim-sun" cx="38" cy="40" r="14"/><path className="wx-anim-cloud wx-anim-drift" d="M30 72h44a14 14 0 0 0-4-27 20 20 0 0 0-38 6 11 11 0 0 0-2 21z"/></>,
  cloudy: <path className="wx-anim-cloud wx-anim-drift" d={cloud}/>,
  rain: <><path className="wx-anim-cloud wx-anim-cloud--dark" d={cloud}/><g className="wx-anim-drops">{[36,52,68].map((x,i) => <line key={x} className="wx-anim-drop" style={{animationDelay:`${i*0.3}s`}} x1={x} y1="66" x2={x-3} y2="74"/>)}</g></>,
  snow: <><path className="wx-anim-cloud" d={cloud}/>{[36,52,68].map((x,i) => <circle key={x} className="wx-anim-flake" style={{animationDelay:`${i*0.3}s`}} cx={x} cy="70" r="3.5"/>)}</>,
  thunder: <><path className="wx-anim-cloud wx-anim-cloud--storm" d="M24 54h50a14 14 0 0 0-4-27 20 20 0 0 0-38 6 11 11 0 0 0-8 21z"/><path className="wx-anim-bolt" d="M54 56 44 74h10l-6 18 18-24H56l6-12Z"/></>,
};

// Decorative pictograms. Sky icons are selected only from supplied WMO codes.
// `animated` is opt-in so forecast and peak pages keep static icons.
export default function WeatherIcon({ kind, className, animated = false }) {
  if (animated && animatedIcons[kind]) return <svg className={['wx-anim', `wx-anim--${kind}`, className].filter(Boolean).join(' ')} viewBox="0 0 100 100" aria-hidden="true" focusable="false">{animatedIcons[kind]}</svg>;
  if (!icons[kind]) return null;
  return <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false">{icons[kind]}</svg>;
}
