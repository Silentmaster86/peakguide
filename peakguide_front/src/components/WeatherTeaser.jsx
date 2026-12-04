import { useCallback, useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import locations from '../../netlify/functions/lib/peak-locations.json';
import { fetchDailyWeather } from '../features/weather/extendedApi';
import { useWeatherResource } from '../features/weather/useWeatherResource';
import { weatherPageText } from '../features/weather/pageText';
import { homeWeatherText } from '../features/weather/homeWeatherText';
import ForecastDays from '../features/weather/ForecastDays';
import '../features/weather/page.css';
import './WeatherTeaser.css';

function sessionDraw() {
  try {
    const key = 'home-weather-draw';
    const stored = sessionStorage.getItem(key);
    if (stored !== null && Number(stored) >= 0 && Number(stored) < 1) return Number(stored);
    const draw = Math.random();
    sessionStorage.setItem(key, String(draw));
    return draw;
  } catch { return Math.random(); }
}

export default function WeatherTeaser({ lang = 'pl', peaks = [], cataloguePending = false }) {
  const t = weatherPageText[lang], copy = homeWeatherText[lang];
  const [draw] = useState(sessionDraw);
  const choices = peaks.filter(p => Object.hasOwn(locations, p.slug)).sort((a,b) => a.slug.localeCompare(b.slug, 'en'));
  const peak = choices[Math.floor(draw * choices.length)];
  const [point, setPoint] = useState(null);
  const [geoStatus, setGeoStatus] = useState('idle');
  const [near, setNear] = useState(() => typeof IntersectionObserver === 'undefined');
  const [retry, setRetry] = useState(0);
  const section = useRef(null);
  useEffect(() => {
    if (!window.IntersectionObserver) return;
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) { setNear(true); observer.disconnect(); }
    }, { rootMargin: '200px' });
    observer.observe(section.current);
    return () => observer.disconnect();
  }, []);
  const kind = point ? 'point' : 'peak';
  const value = point || peak?.slug || 'rysy';
  const load = useCallback(signal => fetchDailyWeather({ kind, value }, lang, signal), [kind, value, lang]);
  const ready = near && (point || !cataloguePending);
  const forecast = useWeatherResource(ready ? [kind,value,lang,retry].join(':') : '', load);
  function locate() {
    if (!navigator.geolocation) { setGeoStatus('failed'); return; }
    setGeoStatus('locating');
    navigator.geolocation.getCurrentPosition(({ coords }) => {
      setPoint([coords.latitude, coords.longitude].map(n => n.toFixed(2)).join(','));
      setGeoStatus('idle');
    }, () => setGeoStatus('failed'), { timeout: 10000, maximumAge: 300000 });
  }
  return <section id="weather" ref={section} className="home-weather-teaser catalogue-card">
    <header><h2>{t.title}{(point || !cataloguePending) && <> · {point ? copy.area : peak?.peak_name || 'Rysy'}</>}</h2>
      <button type="button" disabled={geoStatus === 'locating'} onClick={locate}>{geoStatus === 'locating' ? copy.locating : copy.locate}</button>
    </header>
    {geoStatus === 'failed' && <p role="status">{copy.failed}</p>}
    {forecast.status === 'loading' && <p role="status">{t.loading}</p>}
    {forecast.status === 'error' && <p role="alert">{t[forecast.error] || t.unavailable} <button onClick={() => setRetry(n => n+1)}>{t.retry}</button></p>}
    {forecast.status === 'success' && <>
      <ForecastDays days={forecast.data.days.slice(0,1)} zone={forecast.data.time_zone} lang={lang} t={t} compact/>
      <small>{t.timezone}: {forecast.data.time_zone} · <a href="https://open-meteo.com/">Open-Meteo</a> · <a href="https://creativecommons.org/licenses/by/4.0/">CC BY 4.0</a></small>
    </>}
    <Link className="home-weather-link" to={cataloguePending && !point ? '/weather' : '/weather?' + new URLSearchParams({ [kind]: value })}>{copy.full} →</Link>
  </section>;
}
