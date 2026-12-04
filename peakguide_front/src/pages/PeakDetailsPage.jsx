import PersonalSummits from '../features/summits/PersonalSummits';
import NotFoundPage from './NotFoundPage';
import TranslationNotice from '../components/TranslationNotice';
import { useEffect, useMemo, useState } from 'react';
import { Link, useParams, useSearchParams } from 'react-router-dom';
import { PeakSEO } from '../seo/SEO';
import {
  fetchPeakBySlug,
  fetchPeakPoisBySlug,
  fetchPeakTrailsBySlug,
  fetchNearbyPeaksBySlug,
} from '../api/peakguide';
import { useMediaQuery } from '../hooks/useMediaQuery';
import PeakMap from '../components/PeakMap';
import PeakWeatherCard from '../features/weather/PeakWeatherCard';
import TrailPracticalCard from '../components/TrailPracticalCard';
import TrailElevationProfile from '../features/elevation/TrailElevationProfile';
import ComingSoonBox from '../components/ComingSoonBox';
import { safeUrl } from '../utils/practical.mjs';
import { formatDuration } from '../utils/format';
import { parseCoordinates } from '../utils/coordinates';
import PeakDaylightCard from '../features/daylight/PeakDaylightCard';
import { useHeightVariable } from '../hooks/useHeightVariable';
import PeakAccessNotice from '../features/access-notices/PeakAccessNotice';

export default function PeakDetailsPage({ lang = 'pl' }) {
  const measureTabs = useHeightVariable('--peak-tabs-height');
  const { slug } = useParams();
  const isMobile = useMediaQuery('(max-width: 900px)');

  const [searchParams, setSearchParams] = useSearchParams();
  const [retryKey, setRetryKey] = useState(0);
  const [status, setStatus] = useState('loading'); // loading | success | error
  const [error, setError] = useState(null);
  const [peak, setPeak] = useState(null);

  const [trailsStatus, setTrailsStatus] = useState('idle'); // idle
  const [trails, setTrails] = useState([]);
  const [poisStatus, setPoisStatus] = useState('idle'); // idle
  const [pois, setPois] = useState([]);

  const [nearbyStatus, setNearbyStatus] = useState('idle'); // idle | loading | success | error
  const [nearbyPeaks, setNearbyPeaks] = useState([]);

  const labels = useMemo(() => getLabels(lang), [lang]);

  const requestedTab = searchParams.get('tab');

  const tab = requestedTab === 'trails' || requestedTab === 'pois' ? requestedTab : 'overview';

  function changeTab(nextTab) {
    setSearchParams((current) => {
      const next = new URLSearchParams(current);

      if (nextTab === 'overview') {
        next.delete('tab');
      } else {
        next.set('tab', nextTab);
      }

      return next;
    });
  }


  const selectedTrail = searchParams.get('trail');
  useEffect(() => {
    if (status !== 'success' || tab !== 'trails' || trailsStatus !== 'success' || !selectedTrail) return;
    const article = document.getElementById(`trail-${selectedTrail}`);
    article?.scrollIntoView?.({ block: 'start' });
    article?.focus({ preventScroll: true });
  }, [selectedTrail, tab, trailsStatus, trails, status]);
  const retryLabel = ({ pl: 'Spróbuj ponownie', en: 'Retry', ua: 'Спробувати ще раз', zh: '重试' })[lang] || 'Retry';

  const gridStyle = useMemo(
    () => ({
      display: 'grid',
      gridTemplateColumns: isMobile ? '1fr' : '1.6fr 0.9fr',
      gap: 14,
      alignItems: 'start',
    }),
    [isMobile]
  );

  useEffect(() => {
    let alive = true;

    (async () => {
      try {
        setStatus('loading');
        setError(null);
        setPeak(null);

        // Load peak details by slug
        const data = await fetchPeakBySlug(lang, slug);

        if (!alive) return;
        setPeak(data);
        setStatus('success');
      } catch (e) {
        if (!alive) return;
        setError(e?.message || 'Failed to load peak');
        setStatus('error');
      }
    })();

    return () => {
      alive = false;
    };
  }, [lang, slug, retryKey]);

  useEffect(() => {
    let cancelled = false;

    async function loadExtras() {
      setTrailsStatus('loading');
      setPoisStatus('loading');
      setTrails([]);
      setPois([]);

      const [trailsResult, poisResult] = await Promise.allSettled([
        fetchPeakTrailsBySlug(lang, slug),
        fetchPeakPoisBySlug(lang, slug),
      ]);

      if (cancelled) return;

      if (trailsResult.status === 'fulfilled') {
        setTrails(Array.isArray(trailsResult.value) ? trailsResult.value : []);
        setTrailsStatus('success');
      } else {
        setTrails([]);
        setTrailsStatus('error');
      }

      if (poisResult.status === 'fulfilled') {
        setPois(Array.isArray(poisResult.value) ? poisResult.value : []);
        setPoisStatus('success');
      } else {
        setPois([]);
        setPoisStatus('error');
      }
    }

    loadExtras();

    return () => {
      cancelled = true;
    };
  }, [lang, slug, retryKey]);

  useEffect(() => {
    let cancelled = false;

    async function loadNearby() {
      if (!slug) return;
      setNearbyStatus('loading');
      setNearbyPeaks([]);

      try {
        const items = await fetchNearbyPeaksBySlug(lang, slug);
        if (cancelled) return;
        setNearbyPeaks(items);
        setNearbyStatus('success');
      } catch {
        if (cancelled) return;
        setNearbyStatus('error');
      }
    }

    loadNearby();
    return () => {
      cancelled = true;
    };
  }, [lang, slug, peak?.slug, retryKey]);

  const coordinates = useMemo(() => {
    if (!peak) return null;

    return parseCoordinates(peak.latitude, peak.longitude);
  }, [peak]);

  const mapUrl = useMemo(() => {
    if (!coordinates) return null;

    return `https://www.google.com/maps?q=${coordinates.lat},${coordinates.lon}`;
  }, [coordinates]);

  const coordsText = useMemo(() => {
    if (!coordinates) return '';

    return `${coordinates.lat.toFixed(6)}, ${coordinates.lon.toFixed(6)}`;
  }, [coordinates]);

  async function handleCopy(text) {
    try {
      // Copy to clipboard (requires HTTPS or localhost)
      await navigator.clipboard.writeText(text);
    } catch {
      // Ignore copy errors silently for now
    }
  }

  // Loading state
  if (status === 'loading') {
    return (
      <div style={wrap}>
        <div style={skeletonHero} />
        <div style={gridStyle}>
          <div style={skeletonBody} />
          <div style={skeletonSide} />
        </div>
      </div>
    );
  }

  // Error state
  if (status === 'error') {
    return (
      <div style={wrap}>
        <div style={errorBox}>
          <div style={{ fontWeight: 900, marginBottom: 6 }}>{labels.errorTitle}</div>
          <div style={{ opacity: 0.9 }}>{error}</div><button type='button' onClick={() => setRetryKey((v) => v + 1)}>{retryLabel}</button>
          <div style={{ marginTop: 12 }}>
            <Link to="/peaks" style={backLink}>
              ← {labels.back}
            </Link>
          </div>
        </div>
      </div>
    );
  }

  // Not found state
  if (!peak) {
    return <NotFoundPage lang={lang} kind='peak' />;
  }

  const collectionLabel = getCollectionLabel(peak, lang);

  return (
    <div style={wrap}>
      {/* SEO */}
      <PeakSEO peak={peak} lang={lang} />
      {/* Breadcrumbs */}
      <nav style={crumbs} aria-label="Breadcrumb">
        <Link to="/peaks" style={crumbLink}>
          {labels.peaks}
        </Link>

        {peak.country_name ? (
          <>
            <span style={crumbSep}>›</span>
            <Link to={`/peaks?country=${encodeURIComponent(peak.country_slug)}`} style={crumbLink}>
              {peak.country_flag} {peak.country_name}
            </Link>
          </>
        ) : null}

        <span style={crumbSep}>›</span>

        <Link to="/ranges" style={crumbLink}>
          {labels.ranges}
        </Link>

        <span style={crumbSep}>›</span>

        {peak.range_slug ? (
          <Link
            to={`/ranges/${encodeURIComponent(peak.range_slug)}`}
            style={crumbLink}
            title={labels.range}
          >
            {peak.range_name || peak.range_slug}
          </Link>
        ) : (
          <span style={crumbCurrent}>{peak.range_name || '—'}</span>
        )}

        <span style={crumbSep}>›</span>
        <span style={crumbCurrent}>{peak.name}</span>
      </nav>

      {/* Keep the return action available at every viewport width. */}
      <div style={backRow}>
        <Link to="/peaks" style={backLink}>
          ← {labels.back}
        </Link>
      </div>

      {/* Hero */}
      <section style={hero}>
        {/* Optional small context pill (not duplicating Info) */}
        <div style={heroTopRow}>
          <div style={heroPillMuted}>{collectionLabel}</div>
        </div>

        <h1 style={heroTitle(isMobile)}>{peak.name}</h1>
          <TranslationNotice contentLang={peak.content_lang} lang={lang} />

        {peak.short_description ? (
          <p style={heroSubtitle}>{peak.short_description}</p>
        ) : (
          <p style={heroSubtitle}>{labels.descriptionMissing}</p>
        )}
      </section>

      {peak.cover_image_url ? (
        <figure style={coverFigure}>
          <div style={coverMedia}>
            <img
              src={peak.cover_image_url}
              alt={`${peak.name} — ${peak.range_name}`}
              loading="eager"
              decoding="async"
              fetchPriority="high"
              style={coverImage}
            />
          </div>

          {peak.cover_image_author ? (
            <figcaption style={coverCaption}>
              <span>
                {labels.photo}: {peak.cover_image_author}
              </span>

              {peak.cover_image_source_url ? (
                <>
                  <span aria-hidden="true">•</span>
                  <a
                    href={peak.cover_image_source_url}
                    target="_blank"
                    rel="noreferrer"
                    style={creditLink}
                  >
                    {labels.photoSource}
                  </a>
                </>
              ) : null}

              {peak.cover_image_license ? (
                <>
                  <span aria-hidden="true">•</span>
                  {peak.cover_image_license_url ? (
                    <a
                      href={peak.cover_image_license_url}
                      target="_blank"
                      rel="noreferrer"
                      style={creditLink}
                    >
                      {peak.cover_image_license}
                    </a>
                  ) : (
                    <span>{peak.cover_image_license}</span>
                  )}
                </>
              ) : null}

              <span>— {labels.cropped}</span>
            </figcaption>
          ) : null}
        </figure>
      ) : null}

      <PersonalSummits lang={lang} peakId={peak.id} />
      <PeakAccessNotice peak={peak} lang={lang} />

      {/* Tab navigation */}

      <nav ref={measureTabs} className="peak-detail-tabs" style={tabsWrap} aria-label={labels.sections}>
        <button
          type="button"
          onClick={() => changeTab('overview')}
          aria-pressed={tab === 'overview'}
          style={tabBtn(tab === 'overview')}
        >
          {labels.overview}
        </button>

        <button
          type="button"
          onClick={() => changeTab('trails')}
          aria-pressed={tab === 'trails'}
          style={tabBtn(tab === 'trails')}
        >
          {labels.trails}
          <span style={tabCount}>{trails.length}</span>
        </button>

        <button
          type="button"
          onClick={() => changeTab('pois')}
          aria-pressed={tab === 'pois'}
          style={tabBtn(tab === 'pois')}
        >
          {labels.pois}
          <span style={tabCount}>{pois.length}</span>
        </button>
      </nav>
      {tab === 'overview' && (
        <>
          {/* Main content */}
          <div style={gridStyle}>
            {/* Left column */}
            <section style={panel}>
              <h2 style={h2}>{labels.description}</h2>

              {peak.description ? (
                <div style={textBlock}>{peak.description}</div>
              ) : (
                <div style={muted}>{labels.descriptionMissing}</div>
              )}

              <div style={{ marginTop: 12 }}>
                <PeakMap
                  name={peak.name}
                  lat={peak.latitude}
                  lon={peak.longitude}
                  pois={poisStatus === 'success' ? pois : []}
                  lang={lang}
                />
              </div>
              <PeakWeatherCard key={peak.slug} slug={peak.slug} latitude={peak.latitude} longitude={peak.longitude} lang={lang} />
            </section>

            {/* Right info panel */}
            <aside style={sideStyle(isMobile)}>
              <div style={sideTitle}>{labels.info}</div>

              <div style={kv}>
                <div style={k}>{labels.elevation}</div>
                <div style={v}>{peak.elevation_m} m</div>
              </div>

              <div style={kv}>
                <div style={k}>{labels.range}</div>
                <div style={v}>{peak.range_name || '—'}</div>
              </div>

              <div style={kv}>
                <div style={k}>{labels.location}</div>
                <div style={v}>
                  {[peak.region_name, peak.country_name].filter(Boolean).join(', ') || '—'}
                </div>
              </div>

              <div style={divider} />

              <div style={kv}>
                <div style={k}>{labels.coords}</div>
                <div style={v}>
                  {coordsText ? (
                    <div style={coordsRow}>
                      <code style={code}>{coordsText}</code>
                      <button
                        type="button"
                        style={miniBtn}
                        onClick={() => handleCopy(coordsText)}
                        title={labels.copyCoordinates}
                      >
                        {labels.copy}
                      </button>
                    </div>
                  ) : (
                    '—'
                  )}
                </div>
              </div>

              {mapUrl && (
                <a href={mapUrl} target="_blank" rel="noreferrer" style={cta}>
                  🗺️ {labels.openMaps}
                </a>
              )}
              <PeakDaylightCard key={peak.slug} latitude={peak.latitude} longitude={peak.longitude} countryCode={peak.country_code} lang={lang} />
            </aside>
          </div>

          {/* Peaks in the same range */}
          <section style={rangeSection}>
            <h3 style={rangeTitle}>{labels.nearbyTitle}</h3>

            {nearbyStatus === 'loading' && <div style={muted}>{labels.loading}</div>}
            {nearbyStatus === 'error' && <div style={muted}>{labels.failedNearby}</div>}
            {nearbyStatus === 'success' && nearbyPeaks.length === 0 && <div style={muted}>—</div>}

            {nearbyStatus === 'success' && nearbyPeaks.length > 0 && (
              <div style={rangeGrid}>
                {nearbyPeaks.map((p) => (
                  <Link
                    key={p.slug}
                    to={`/peaks/${p.slug}`}
                    style={{ textDecoration: 'none', color: 'inherit' }}
                  >
                    <article style={miniCard}>
                      <div style={miniTitle}>{p.name || p.slug}</div>
                      <div style={miniMeta}>
                        ⛰️ {p.elevation_m} m {p.distance_km != null && <>· 📍 {p.distance_km} km</>}
                      </div>
                    </article>
                  </Link>
                ))}
              </div>
            )}
          </section>
        </>
      )}
      {/* Trails sections */}
      {tab === 'trails' && (
        <>
          <section style={block}>
            <div style={blockHead}>
              <h2 style={blockTitle}>{labels.trails}</h2>
              <span style={countPill}>{trails.length}</span>
            </div>

            {trailsStatus === 'loading' && <div style={mutedRow}>{labels.loading}</div>}
            {trailsStatus === 'error' && <div style={mutedRow}>{labels.failedTrails} <button type='button' onClick={() => setRetryKey((v) => v + 1)}>{retryLabel}</button></div>}
            {trailsStatus === 'success' && (trails?.length ?? 0) === 0 ? (
              <ComingSoonBox
                title={labels.trailsSoonTitle || 'Szlaki będą dostępne wkrótce'}
                text={
                  labels.trailsSoonText ||
                  'Dodajemy realne trasy, czasy przejść i linki do map. Wróć tu niedługo 🙂'
                }
              />
            ) : null}

            {(trails?.length ?? 0) > 0 &&
              trails.map((t) => (
                <article key={t.slug} id={`trail-${t.slug}`} tabIndex={-1} style={{ ...itemCard, scrollMarginTop: 'calc(var(--main-nav-height, 0px) + var(--peak-tabs-height, 0px) + 28px)' }}>
                  <div style={itemTop}>
                    <div style={itemTitle}>{t.name}<TranslationNotice contentLang={t.content_lang} lang={lang} /></div>
                    <div style={badgeRow}>
                      {t.difficulty ? (
                        <span style={badge}>{trailOptionLabel(t.difficulty, labels, lang)}</span>
                      ) : null}
                      {t.route_type ? (
                        <span style={badgeMuted}>{trailOptionLabel(t.route_type, labels, lang)}</span>
                      ) : null}
                    </div>
                  </div>

                  {t.description ? <div style={itemText}>{t.description}</div> : null}

                  <div style={trailMetricsGrid}>
                    {t.distance_km != null ? (
                      <TrailMetric
                        label={labels.distance}
                        value={`${Number(t.distance_km).toLocaleString(lang === 'ua' ? 'uk-UA' : lang)} km`}
                        sourceUrl={t.distance_source_url}
                        verifiedAt={t.distance_verified_at}
                        lang={lang}
                        labels={labels}
                      />
                    ) : null}
                    {t.elevation_gain_m != null ? (
                      <TrailMetric
                        label={labels.ascent}
                        value={`${t.elevation_gain_m} m`}
                        sourceUrl={t.elevation_gain_source_url}
                        verifiedAt={t.elevation_gain_verified_at}
                        lang={lang}
                        labels={labels}
                      />
                    ) : null}
                    {t.time_min != null ? (
                      <TrailMetric
                        label={labels.time}
                        value={`${formatDuration(t.time_min, lang)} (${({ pl: 'szacunkowo', en: 'estimated', ua: 'орієнтовно', zh: '估计' })[lang] || 'estimated'})`}

                        sourceUrl={t.time_source_url}
                        verifiedAt={t.time_verified_at}
                        lang={lang}
                        labels={labels}
                      />
                    ) : null}
                  </div>

                  {t.start_point_name || t.end_point_name ? (
                    <div style={routePoints}>
                      {t.start_point_name ? (
                        <div>
                          <strong>{t.route_type === 'out-and-back' ? ({ pl: 'Start i powrót', en: 'Start and return', ua: 'Старт і повернення', zh: '起点及返回点' })[lang] : labels.start}:</strong> {t.start_point_name}
                        </div>
                      ) : null}
                      {t.end_point_name ? (
                        <div>
                          <strong>{t.route_type === 'out-and-back' ? ({ pl: 'Punkt docelowy', en: 'Destination', ua: 'Ціль маршруту', zh: '目的地' })[lang] : labels.finish}:</strong> {t.end_point_name}
                        </div>
                      ) : null}
                    </div>
                  ) : null}

                  {t.notes ? <div style={notesBox}>{t.notes}</div> : null}
                  <SourceNotice url={t.source_url} date={t.last_verified_at} labels={labels} lang={lang}/>
                  <TrailPracticalCard trailId={t.id} lang={lang} />
                  <TrailElevationProfile trail={t} lang={lang} />

                  {t.map_url || t.gpx_url ? (
                    <div style={actionsRow}>
                      {t.map_url ? (
                        <a href={t.map_url} target="_blank" rel="noreferrer" style={actionBtn}>
                          🗺️ {labels.openMap}
                        </a>
                      ) : null}
                      {t.gpx_url ? (
                        <a href={t.gpx_url} target="_blank" rel="noreferrer" style={actionBtn}>
                          ⬇️ {labels.downloadGpx}
                        </a>
                      ) : null}
                    </div>
                  ) : null}
                </article>
              ))}
          </section>
        </>
      )}

      {/* POIs section */}

      {tab === 'pois' && (
        <>
          <section style={block}>
            <div style={blockHead}>
              <h2 style={blockTitle}>{labels.pois}</h2>
              <span style={countPill}>{pois.length}</span>
            </div>

            {poisStatus === 'loading' && <div style={mutedRow}>{labels.loading}</div>}
            {poisStatus === 'error' && <div style={mutedRow}>{labels.failedPois} <button type='button' onClick={() => setRetryKey((v) => v + 1)}>{retryLabel}</button></div>}
            {poisStatus === 'success' && (pois?.length ?? 0) === 0 ? (
              <ComingSoonBox
                title={labels.poisSoonTitle || 'Punkty POI będą dostępne wkrótce'}
                text={
                  labels.poisSoonText ||
                  'Parking, schroniska, punkty widokowe i inne przydatne miejsca pojawią się w kolejnych update’ach.'
                }
              />
            ) : null}

            {(pois?.length ?? 0) > 0 &&
              pois.map((poi) => (
                <article key={poi.id} style={itemCard}>
                  <div style={itemTop}>
                    <div style={itemTitle}>{poi.name || poi.type_name || labels.pois}</div>
                    {poi.type_name && <span style={badge}>{poi.type_name}</span>}
                  </div>
                  {poi.description && <div style={itemText}>{poi.description}</div>}
                  {poi.tips && <div style={notesBox}>{poi.tips}</div>}
                  <SourceNotice url={poi.source_url} date={poi.last_verified_at} labels={labels} lang={lang}/>
                  <div style={actionsRow}>
                    {safeExternalUrl(poi.google_maps_url) && (
                      <a
                        href={safeExternalUrl(poi.google_maps_url)}
                        target="_blank"
                        rel="noopener noreferrer"
                        style={actionBtn}
                      >
                        {labels.openMap}
                      </a>
                    )}
                    {safeExternalUrl(poi.website_url) && (
                      <a
                        href={safeExternalUrl(poi.website_url)}
                        target="_blank"
                        rel="noopener noreferrer"
                        style={actionBtn}
                      >
                        {labels.website}
                      </a>
                    )}
                  </div>
                </article>
              ))}
          </section>
        </>
      )}
    </div>
  );
}

/* ----------------------------- helpers ----------------------------- */

function safeExternalUrl(value) {
  try {
    const url = new URL(value);
    return ['https:', 'http:'].includes(url.protocol) ? url.href : null;
  } catch {
    return null;
  }
}

function getCollectionLabel(peak, lang) {
  const labels = {
    pl: {
      kgp: 'Korona Gór Polski',
      poland: 'Szczyty Polski',
      uk: 'UK Three Peaks',
      other: 'Szczyty górskie',
    },
    en: {
      kgp: 'Crown of Polish Mountains',
      poland: 'Peaks of Poland',
      uk: 'UK Three Peaks',
      other: 'Mountain peaks',
    },
    ua: {
      kgp: 'Корона польських гір',
      poland: 'Вершини Польщі',
      uk: 'Три вершини Великої Британії',
      other: 'Гірські вершини',
    },
    zh: {
      kgp: '波兰山峰王冠',
      poland: '波兰山峰',
      uk: '英国三峰',
      other: '山峰',
    },
  };
  const t = labels[lang] || labels.pl;

  if (peak.country_code === 'PL' && peak.is_korona) return t.kgp;
  if (peak.country_code === 'PL') return t.poland;
  if (['ben-nevis', 'scafell-pike', 'yr-wyddfa'].includes(peak.slug)) return t.uk;
  return t.other;
}

function trailOptionLabel(value, labels, lang) {
  const extra = { pl: { easy: 'łatwa', moderate: 'średnia', loop: 'pętla', 'point-to-point': 'z punktu do punktu' }, en: { easy: 'easy', moderate: 'moderate', loop: 'loop', 'point-to-point': 'point to point' }, ua: { easy: 'легкий', moderate: 'середній', loop: 'кільцевий', 'point-to-point': 'між двома точками' }, zh: { easy: '简单', moderate: '中等', loop: '环线', 'point-to-point': '点到点' } };
  if (extra[lang]?.[value]) return extra[lang][value];
  const normalized = String(value || '').toLowerCase();
  if (normalized === 'hard' || normalized === 'challenging') return labels.hard;
  if (normalized === 'out-and-back') return labels.outAndBack;
  return value;
}

function getLabels(lang) {
  const dict = {
    pl: {
      info: 'Informacje o szczycie',
      sections: 'Sekcje szczytu',
      copyCoordinates: 'Kopiuj współrzędne',
      metricSource: 'Źródło',
      metricVerified: 'Zweryfikowano',
      metricUnconfirmed: 'Brak potwierdzenia',
      peaks: 'Szczyty',
      nearbyTitle: 'W pobliżu warto zdobyć',
      ranges: 'Pasma',
      inRange: 'W tym paśmie',
      back: 'Wróć do listy',
      elevation: 'Wysokość',
      range: 'Pasmo',
      location: 'Lokalizacja',
      coords: 'Współrzędne',
      openMaps: 'Otwórz mapę',
      copy: 'Kopiuj',
      description: 'Opis',
      notFound: 'Nie znaleziono szczytu',
      photo: 'Zdjęcie',
      photoSource: 'Źródło',
      cropped: 'wykadrowane',

      errorTitle: 'Błąd',
      descriptionMissing: 'Opis nie został jeszcze dodany.',

      /* ------------------- trails and pois PL ------------------- */

      trails: 'Szlaki',
      pois: 'Punkty (POI)',
      loading: 'Ładowanie…',
      failedNearby: 'Nie udało się załadować pobliskich szczytów.',
      noTrails: 'Brak szlaków.',
      noPois: 'Brak punktów POI.',
      failedTrails: 'Nie udało się wczytać szlaków.',
      failedPois: 'Nie udało się wczytać POI.',
      openMap: 'Otwórz mapę',
      downloadGpx: 'Pobierz GPX',
      distance: 'Dystans',
      ascent: 'Podejście',
      time: 'Czas',
      start: 'Start',
      finish: 'Meta',
      hard: 'Trudna',
      outAndBack: 'Tam i z powrotem',
      website: 'Strona',
      overview: 'Opis',
      trailsSoonTitle: 'Szlaki będą dostępne wkrótce',
      trailsSoonText: 'Dodajemy realne trasy, czasy przejść i linki do map. Wróć tu niedługo 🙂',

      poisSoonTitle: 'Punkty POI będą dostępne wkrótce',
      poisSoonText:
        'Parking, schroniska, punkty widokowe i inne przydatne miejsca pojawią się w kolejnych aktualizacjach.',
    },
    en: {
      info: 'Peak information',
      sections: 'Peak sections',
      copyCoordinates: 'Copy coordinates',
      metricSource: 'Source',
      metricVerified: 'Verified',
      metricUnconfirmed: 'Not confirmed',
      peaks: 'Peaks',
      nearbyTitle: 'Nearby peaks worth hiking',
      ranges: 'Ranges',
      inRange: 'In this range',
      back: 'Back to list',
      elevation: 'Elevation',
      range: 'Range',
      location: 'Location',
      coords: 'Coordinates',
      openMaps: 'Open map',
      copy: 'Copy',
      description: 'Description',
      notFound: 'Peak not found',
      photo: 'Photo',
      photoSource: 'Source',
      cropped: 'cropped',

      errorTitle: 'Error',
      descriptionMissing: 'Description has not been added yet.',

      /* ------------------- trails and pois EN ------------------- */

      trails: 'Trails',
      pois: 'Points (POI)',
      loading: 'Loading…',
      noTrails: 'No trails yet.',
      failedNearby: 'Could not load nearby peaks.',
      noPois: 'No POIs yet.',
      failedTrails: 'Failed to load trails.',
      failedPois: 'Failed to load POIs.',
      openMap: 'Open map',
      downloadGpx: 'Download GPX',
      distance: 'Distance',
      ascent: 'Ascent',
      time: 'Time',
      start: 'Start',
      finish: 'Finish',
      hard: 'Hard',
      outAndBack: 'Out and back',
      website: 'Website',
      overview: 'Overview',
      trailsSoonTitle: 'Hiking trails coming soon',
      trailsSoonText:
        'We are adding real hiking routes with distances, time estimates, and map links. Check back soon 🙂',
      poisSoonTitle: 'Points of interest coming soon',
      poisSoonText:
        'Parking areas, mountain huts, viewpoints, and other useful locations will be added in upcoming updates.',
    },
    ua: {
      info: 'Інформація про вершину',
      sections: 'Розділи вершини',
      copyCoordinates: 'Копіювати координати',
      metricSource: 'Джерело',
      metricVerified: 'Перевірено',
      metricUnconfirmed: 'Не підтверджено',
      peaks: 'Вершини',
      nearbyTitle: 'Вершини поблизу, які варто підкорити',
      ranges: 'Хребти',
      inRange: 'У цьому хребті',
      back: 'Назад до списку',
      elevation: 'Висота',
      range: 'Хребет',
      location: 'Розташування',
      coords: 'Координати',
      openMaps: 'Відкрити мапу',
      copy: 'Копіювати',
      description: 'Опис',
      notFound: 'Вершину не знайдено',
      photo: 'Фото',
      photoSource: 'Джерело',
      cropped: 'обрізано',

      errorTitle: 'Помилка',
      descriptionMissing: 'Опис ще не додано.',

      /* ------------------- trails and pois UA------------------- */

      trails: 'Маршрути',
      pois: 'Пункти (POI)',
      loading: 'Завантаження…',
      failedNearby: 'Не вдалося завантажити вершини поблизу.',
      noTrails: 'Немає маршрутів.',
      noPois: 'Немає POI.',
      failedTrails: 'Не вдалося завантажити маршрути.',
      failedPois: 'Не вдалося завантажити POI.',
      openMap: 'Відкрити мапу',
      downloadGpx: 'Завантажити GPX',
      distance: 'Відстань',
      ascent: 'Набір висоти',
      time: 'Час',
      start: 'Старт',
      finish: 'Фініш',
      hard: 'Складний',
      outAndBack: 'Туди й назад',
      website: 'Вебсайт',
      overview: 'Огляд',
      trailsSoonTitle: 'Маршрути будуть доступні незабаром',
      trailsSoonText:
        'Ми додаємо реальні пішохідні маршрути з довжиною, часом проходження та посиланнями на карти. Завітайте знову трохи пізніше 🙂',

      poisSoonTitle: 'Корисні точки зʼявляться незабаром',
      poisSoonText:
        'Парковки, гірські притулки, оглядові точки та інші корисні місця будуть додані в наступних оновленнях.',
    },
    zh: {
      info: '山峰信息',
      sections: '山峰信息栏目',
      copyCoordinates: '复制坐标',
      metricSource: '来源',
      metricVerified: '核实日期',
      metricUnconfirmed: '未确认',
      peaks: '山峰',
      nearbyTitle: '附近值得攀登的山峰',
      ranges: '山脉',
      inRange: '同一山脉',
      back: '返回列表',
      elevation: '海拔',
      range: '山脉',
      location: '位置',
      coords: '坐标',
      openMaps: '打开地图',
      copy: '复制',
      description: '介绍',
      notFound: '未找到该山峰',
      photo: '照片',
      photoSource: '来源',
      cropped: '已裁剪',

      errorTitle: '错误',
      descriptionMissing: '尚未添加描述。',

      /* ------------------- trails and pois ZH ------------------- */

      trails: '路线',
      pois: '兴趣点 (POI)',
      loading: '加载中…',
      failedNearby: '无法加载附近的山峰。',
      noTrails: '暂无路线。',
      noPois: '暂无兴趣点。',
      failedTrails: '加载路线失败。',
      failedPois: '加载兴趣点失败。',
      openMap: '打开地图',
      downloadGpx: '下载 GPX',
      distance: '距离',
      ascent: '累计爬升',
      time: '时间',
      start: '起点',
      finish: '终点',
      hard: '困难',
      outAndBack: '往返',
      website: '网站',
      overview: '概览',
      trailsSoonTitle: '登山路线即将上线',
      trailsSoonText:
        '我们正在添加真实的登山路线，包括距离、预计时间和地图链接。欢迎稍后再来查看 🙂',

      poisSoonTitle: '兴趣点即将上线',
      poisSoonText: '停车场、山间小屋、观景点以及其他实用地点将在后续更新中加入。',
    },
  };

  return dict[lang] || dict.pl;
}

/* ----------------------------- styles ------------------------------ */

const wrap = {
  maxWidth: 1140,
  margin: '0 auto',
  padding: '8px 0 20px',
};

const crumbs = {
  display: 'flex',
  alignItems: 'center',
  flexWrap: 'wrap',
  gap: 8,
  rowGap: 6,
  marginBottom: 8,
  color: 'var(--muted)',
  fontSize: 13,
};

const crumbLink = {
  color: 'var(--muted)',
  textDecoration: 'none',
  fontWeight: 900,
  borderBottom: '1px dashed var(--ink)',
};

const crumbSep = { opacity: 0.6 };

const crumbCurrent = {
  color: 'var(--muted)',
  fontWeight: 900,
};

const hero = {
  border: '1px solid var(--border)',
  borderRadius: 22,
  padding: 18,
  background: 'var(--menu-bg)',
  boxShadow: 'var(--shadow-soft)',
  marginBottom: 14,
};

const heroTopRow = {
  display: 'flex',
  gap: 10,
  alignItems: 'center',
  flexWrap: 'wrap',
  marginBottom: 10,
};

const heroPillMuted = {
  display: 'inline-flex',
  alignItems: 'center',
  padding: '8px 12px',
  borderRadius: 999,
  border: '1px solid var(--border)',
  background: 'var(--pill-bg)',
  color: 'var(--muted)',
  fontWeight: 900,
  fontSize: 12,
};

const heroTitle = (isMobile) => ({
  margin: 0,
  fontSize: isMobile ? 28 : 34,
  letterSpacing: '-0.8px',
  lineHeight: 1.1,
});

const heroSubtitle = {
  margin: '10px 0 0',
  color: 'var(--muted)',
  maxWidth: 860,
  lineHeight: 1.6,
};

const panel = {
  border: '1px solid var(--border)',
  borderRadius: 22,
  padding: 16,
  background: 'var(--menu-bg)',
  boxShadow: 'var(--shadow-soft)',
};

const h2 = {
  margin: 0,
  fontSize: 16,
  letterSpacing: '-0.2px',
};

const textBlock = {
  marginTop: 10,
  lineHeight: 1.7,
  whiteSpace: 'pre-wrap',
};

const muted = {
  marginTop: 10,
  color: 'var(--text)',
};

const sideStyle = (isMobile) => ({
  // Keep sidebar sticky only on desktop
  position: isMobile ? 'static' : 'sticky',
  top: 'calc(var(--main-nav-height, 0px) + var(--peak-tabs-height, 0px) + 24px)',
  border: '1px solid var(--border)',
  borderRadius: 22,
  padding: 16,
  background: 'var(--menu-bg)',
  boxShadow: 'var(--shadow-soft)',
});

const sideTitle = {
  fontWeight: 1000,
  letterSpacing: '-0.2px',
  marginBottom: 12,
  overflow: 'hidden',
};

const kv = {
  display: 'grid',
  gridTemplateColumns: '120px 1fr',
  gap: 10,
  padding: '8px 0',
};

const k = { color: 'var(--muted)', fontSize: 13 };
const v = { fontWeight: 900 };

const divider = {
  height: 1,
  background: 'var(--border)',
  margin: '10px 0',
};

const coordsRow = {
  display: 'flex',
  gap: 8,
  alignItems: 'center',
  flexWrap: 'wrap',
};

const cta = {
  display: 'inline-flex',
  width: '100%',
  justifyContent: 'center',
  alignItems: 'center',
  gap: 8,
  marginTop: 12,
  padding: '10px 12px',
  borderRadius: 12,
  border: '1px solid var(--btn-border)',
  background: 'color-mix(in srgb, var(--primary) 14%, transparent)',
  color: 'var(--text)',
  fontWeight: 1000,
  fontSize: 13,
  textDecoration: 'none',
};

const code = {
  fontFamily: 'ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace',
  fontSize: 12,
  padding: '5px 8px',
  borderRadius: 10,
  border: '1px solid var(--ink)',
  background: 'var(--btn-bg)',
  color: 'var(--text)',
};

const miniBtn = {
  border: '1px solid var(--ink)',
  background: 'var(--btn-bg)',
  color: 'var(--text)',
  padding: '6px 10px',
  borderRadius: 12,
  cursor: 'pointer',
  fontWeight: 900,
  fontSize: 12,
};

const backLink = {
  textDecoration: 'none',
  color: 'var(--text)',
  fontWeight: 1000,
  border: '1px solid var(--border)',
  background: 'var(--btn-bg)',
  padding: '8px 10px',
  borderRadius: 14,
  display: 'inline-flex',
};

const backRow = {
  display: 'flex',
  alignItems: 'center',
  marginBottom: 12,
};

const errorBox = {
  border: '1px solid rgba(239,68,68,0.25)',
  borderRadius: 22,
  padding: 16,
  background: 'rgba(239,68,68,0.06)',
  boxShadow: 'var(--shadow-soft)',
};

const skeletonHero = {
  height: 160,
  borderRadius: 22,
  border: '1px solid var(--border)',
  boxShadow: 'var(--shadow-soft)',
  background:
    'linear-gradient(90deg, rgba(15,23,42,0.06) 0%, rgba(15,23,42,0.10) 50%, rgba(15,23,42,0.06) 100%)',
  backgroundSize: '200% 100%',
  animation: 'shimmer 1.2s infinite',
  marginBottom: 14,
};

const skeletonBody = {
  height: 340,
  borderRadius: 22,
  border: '1px solid var(--border)',
  boxShadow: 'var(--shadow-soft)',
  background:
    'linear-gradient(90deg, rgba(15,23,42,0.06) 0%, rgba(15,23,42,0.10) 50%, rgba(15,23,42,0.06) 100%)',
  backgroundSize: '200% 100%',
  animation: 'shimmer 1.2s infinite',
};

const skeletonSide = {
  height: 240,
  borderRadius: 22,
  border: '1px solid var(--border)',
  boxShadow: 'var(--shadow-soft)',
  background:
    'linear-gradient(90deg, rgba(15,23,42,0.06) 0%, rgba(15,23,42,0.10) 50%, rgba(15,23,42,0.06) 100%)',
  backgroundSize: '200% 100%',
  animation: 'shimmer 1.2s infinite',
};

const rangeSection = {
  marginTop: 14,
  border: '1px solid var(--border)',
  borderRadius: 22,
  padding: 16,
  background: 'var(--menu-bg)',
  boxShadow: 'var(--shadow-soft)',
};

const rangeTitle = {
  margin: 0,
  fontSize: 15,
  letterSpacing: '-0.2px',
  fontWeight: 1000,
};

const rangeGrid = {
  marginTop: 12,
  display: 'grid',
  gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
  gap: 10,
};

const miniCard = {
  border: '1px solid var(--ink)',
  borderRadius: 18,
  padding: 12,
  background: 'var(--surface-2)',
  boxShadow: 'var(--shadow-soft)',
  transition: 'transform 140ms ease, box-shadow 140ms ease',
};

const coverFigure = {
  margin: '0 0 14px',
};

const coverMedia = {
  height: 'clamp(145px, 24vw, 300px)',
  borderRadius: 22,
  overflow: 'hidden',
  border: '1px solid var(--border)',
  background: 'var(--surface-2)',
  boxShadow: 'var(--shadow-soft)',
};

const coverImage = {
  display: 'block',
  width: '100%',
  height: '100%',
  objectFit: 'cover',
  objectPosition: 'center 42%',
};

const coverCaption = {
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'flex-end',
  flexWrap: 'wrap',
  gap: '4px 7px',
  padding: '7px 4px 0',
  color: 'var(--muted)',
  fontSize: 11,
  lineHeight: 1.4,
};

const creditLink = {
  color: 'inherit',
  fontWeight: 800,
  textDecoration: 'underline',
  textUnderlineOffset: 2,
};

const miniTitle = {
  fontWeight: 1000,
  letterSpacing: '-0.2px',
};

const miniMeta = {
  marginTop: 6,
  color: 'var(--muted)',
  fontSize: 12,
  fontWeight: 900,
};

/* ------------------- trails and pois ------------------- */

const block = {
  marginTop: 14,
  border: '1px solid var(--border)',
  borderRadius: 22,
  padding: 16,
  background: 'var(--menu-bg)',
  boxShadow: 'var(--shadow-soft)',
};

const blockHead = {
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'space-between',
  gap: 10,
  marginBottom: 10,
};

const blockTitle = {
  margin: 0,
  fontSize: 16,
  letterSpacing: '-0.2px',
};

const countPill = {
  display: 'inline-flex',
  alignItems: 'center',
  justifyContent: 'center',
  minWidth: 34,
  height: 28,
  padding: '0 10px',
  borderRadius: 999,
  border: '1px solid var(--border)',
  background: 'var(--pill-bg)',
  color: 'var(--muted)',
  fontWeight: 1000,
  fontSize: 12,
};

const mutedRow = {
  color: 'var(--muted)',
  padding: '8px 0',
  fontWeight: 800,
};

const itemCard = {
  border: '1px solid rgba(255,255,255,0.12)',
  borderRadius: 18,
  padding: 14,
  marginTop: 10,
  background: 'color-mix(in srgb, var(--menu-bg) 60%, transparent)',
};

/*------------------Styles for Trails and POIs---------------*/

const itemTop = {
  display: 'flex',
  flexWrap: 'wrap',
  gap: 10,
  alignItems: 'flex-start',
  justifyContent: 'space-between',
};

const itemTitle = {
  fontWeight: 1000,
  letterSpacing: '-0.2px',
};

const itemText = {
  marginTop: 8,
  opacity: 0.95,
  lineHeight: 1.6,
  whiteSpace: 'pre-wrap',
};

const badgeRow = {
  display: 'flex',
  flexWrap: 'wrap',
  gap: 8,
};

const badge = {
  display: 'inline-flex',
  alignItems: 'center',
  padding: '6px 10px',
  borderRadius: 999,
  border: '1px solid var(--btn-border)',
  background: 'color-mix(in srgb, var(--primary) 14%, transparent)',
  fontWeight: 1000,
  fontSize: 12,
};

const badgeMuted = {
  display: 'inline-flex',
  alignItems: 'center',
  padding: '6px 10px',
  borderRadius: 999,
  border: '1px solid rgba(255,255,255,0.12)',
  background: 'rgba(255,255,255,0.03)',
  color: 'var(--muted)',
  fontWeight: 1000,
  fontSize: 12,
};

const actionsRow = {
  display: 'flex',
  flexWrap: 'wrap',
  gap: 10,
  marginTop: 12,
};

const routePoints = {
  display: 'grid',
  gap: 4,
  marginTop: 12,
  fontSize: 13,
  lineHeight: 1.5,
  color: 'var(--muted)',
};

const notesBox = {
  marginTop: 12,
  padding: 12,
  borderRadius: 14,
  border: '1px solid var(--border)',
  background: 'var(--surface-2)',
  fontSize: 13,
  lineHeight: 1.55,
  whiteSpace: 'pre-wrap',
};

const actionBtn = {
  display: 'inline-flex',
  alignItems: 'center',
  justifyContent: 'center',
  gap: 8,
  padding: '9px 12px',
  borderRadius: 12,
  border: '1px solid var(--btn-border)',
  background: 'var(--btn-bg)',
  color: 'var(--text)',
  fontWeight: 1000,
  fontSize: 13,
  textDecoration: 'none',
};

/* ------------------- tabs ------------------- */

const tabsWrap = {
  position: 'sticky',
  top: 'calc(var(--main-nav-height, 0px) + 10px)',
  zIndex: 5,
  display: 'flex',
  flexWrap: 'wrap',
  alignItems: 'center',
  gap: 8,
  padding: 10,
  marginBottom: 14,
  borderRadius: 18,
  border: '1px solid var(--border)',
  background: 'var(--menu-bg)',
  boxSizing: 'border-box',
  width: '100%',
};

const tabBtn = (active) => ({
  display: 'inline-flex',
  flex: '0 0 auto',
  alignItems: 'center',
  justifyContent: 'center',
  gap: 8,
  minHeight: 44,
  padding: '10px 12px',
  boxSizing: 'border-box',
  borderRadius: 12,
  border: active ? '1px solid var(--btn-border)' : '1px solid var(--border)',
  background: active ? 'color-mix(in srgb, var(--primary) 16%, transparent)' : 'var(--btn-bg)',
  color: 'var(--text)',
  fontFamily: 'inherit',
  fontSize: 14,
  fontWeight: 700,
  lineHeight: 1.2,
  whiteSpace: 'nowrap',
  cursor: 'pointer',
});

const tabCount = {
  display: 'inline-flex',
  flexShrink: 0,
  alignItems: 'center',
  justifyContent: 'center',
  minWidth: 22,
  height: 22,
  padding: '0 6px',
  boxSizing: 'border-box',
  borderRadius: 999,
  border: '1px solid var(--border)',
  color: 'var(--muted)',
  fontSize: 12,
  fontWeight: 700,
  lineHeight: 1,
};

// Use only the source and date assigned to this specific metric.
function TrailMetric({ label, value, sourceUrl, verifiedAt, lang, labels }) {
  const href = safeUrl(sourceUrl);
  const date = typeof verifiedAt === 'string' && verifiedAt.trim() ? new Date(verifiedAt) : null;
  const hasDate = date !== null && Number.isFinite(date.getTime());
  const locale = { pl: 'pl-PL', en: 'en-GB', ua: 'uk-UA', zh: 'zh-CN' }[lang] || 'pl-PL';
  return (
    <div style={trailMetricCard}>
      <div style={trailMetricLabel}>{label}</div>
      <div style={trailMetricValue}>{value}</div>
      <div style={trailMetricDetails}>
        {href ? (
          <a href={href} target="_blank" rel="noopener noreferrer" style={trailSourceLink}>
            {labels.metricSource}
          </a>
        ) : (
          <span>
            {labels.metricSource}: {labels.metricUnconfirmed}
          </span>
        )}
        <span>
          {labels.metricVerified}:{' '}
          {href && hasDate ? (
            <time dateTime={date.toISOString()}>
              {new Intl.DateTimeFormat(locale, {
                day: '2-digit',
                month: '2-digit',
                year: 'numeric',
                timeZone: 'UTC',
              }).format(date)}
            </time>
          ) : (
            labels.metricUnconfirmed
          )}
        </span>
      </div>
    </div>
  );
}

const trailMetricsGrid = {
  display: 'grid',
  gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 190px), 1fr))',
  gap: 10,
  marginTop: 12,
};
const trailMetricCard = {
  minWidth: 0,
  padding: 12,
  borderRadius: 14,
  border: '1px solid var(--border)',
  background: 'var(--surface)',
  overflowWrap: 'anywhere',
};
const trailMetricLabel = {
  fontSize: 12,
  color: 'var(--muted)',
  fontWeight: 700,
};
const trailMetricValue = { marginTop: 6, fontSize: 18, fontWeight: 800 };
const trailMetricDetails = {
  display: 'flex',
  flexDirection: 'column',
  alignItems: 'flex-start',
  gap: 6,
  marginTop: 10,
  fontSize: 12,
  lineHeight: 1.5,
  color: 'var(--muted)',
};
const trailSourceLink = {
  color: 'var(--text)',
  textDecoration: 'underline',
  textUnderlineOffset: 3,
};

function SourceNotice({url,date,labels,lang}){
 const href=safeUrl(url);if(!href)return null;
 const verified=new Date(date);
 return <p><a href={href} target="_blank" rel="noopener noreferrer">{labels.metricSource}</a>{date&&Number.isFinite(verified.getTime())&&<> · {labels.metricVerified}: <time dateTime={verified.toISOString()}>{verified.toLocaleDateString(lang==='ua'?'uk-UA':lang,{timeZone:'UTC'})}</time></>}</p>;
}
