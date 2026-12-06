import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../../auth/useAuth';
import { useAsync } from '../../hooks/useAsync';
import { fetchPeaks } from '../../api/peakguide';
import { readSummits, setSummit } from './api';
import { text } from './text';
import './summits.css';

export default function PersonalSummits(props) {
  const { user, status } = useAuth();
  if (status !== 'authed' || !user?.id) return null;
  return <Summits key={JSON.stringify([user.id, props.peakId, props.lang])} {...props} userId={user.id} />;
}

function Summits({ userId, peakId, lang, peaks, catalogueReady = true }) {
  const t = text[lang] || text.pl;
  const [revision, setRevision] = useState(0);
  const [saving, setSaving] = useState(false);
  const [failed, setFailed] = useState(false);
  const list = peakId == null && peaks == null;
  const state = useAsync(() => Promise.all([
    readSummits(userId),
    list ? fetchPeaks({ lang }) : Promise.resolve(null),
  ]), [userId, revision, lang, list]);
  const [marked, catalogue] = state.data || [];
  const loaded = state.status === 'success';
  const done = marked?.has(peakId);
  async function toggle() {
    setSaving(true);
    setFailed(false);
    try {
      await setSummit(userId, peakId, !done);
      setRevision(value => value + 1);
    } catch {
      setFailed(true);
    } finally {
      setSaving(false);
    }
  }
  let content;
  if (state.status === 'error') {
    content = <p role="alert">{t.error} <button onClick={() => setRevision(v => v + 1)}>{t.retry}</button></p>;
  } else if (!loaded) {
    content = <p role="status">{t.loading}</p>;
  } else if (peakId != null) {
    content = (
      <button type="button" disabled={saving} onClick={toggle}>
        {done && <span className="summit-flag" aria-hidden="true">⚑ </span>}
        {done ? t.undo : t.mark}
      </button>
    );
  } else if (list) {
    const entries = catalogue.filter(peak => marked.has(peak.id));
    const crown = catalogue.filter(peak => peak.is_korona);
    const climbed = entries.filter(peak => peak.is_korona).length;
    content = <>
      {crown.length > 0 && <p>{t.progress} <strong>{climbed} / {crown.length}</strong>
        <progress aria-label={t.progress} value={climbed} max={crown.length} />
      </p>}
      {entries.length ? (
      <ul>{entries.map(peak => (
        <li key={peak.id}><Link to={'/peaks/' + peak.slug}>{peak.peak_name}</Link></li>
      ))}</ul>
    ) : <p>{t.empty} <Link to="/peaks">{t.browse}</Link></p>}
    </>;
  } else {
    const crown = peaks.filter(peak => peak.active && peak.is_korona);
    const count = crown.filter(peak => marked.has(peak.id)).length;
    content = (
      <>
        {catalogueReady && (
          <p>
            {t.progress} <strong>{count} / {crown.length}</strong>
            {crown.length > 0 && <progress aria-label={t.progress} value={count} max={crown.length} />}
          </p>
        )}
        <Link to="/panel">{t.title}</Link>
      </>
    );
  }
  return (
    <section className="personal-summits">
      <h2>{t.title}</h2>
      {content}
      {failed && <p role="alert">{t.saveError}</p>}
    </section>
  );
}
