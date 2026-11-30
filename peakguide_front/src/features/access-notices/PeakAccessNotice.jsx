import { useId } from 'react';
import { verifiedDate } from '../../utils/practical.mjs';
import { accessNoticeLabels, getPeakAccessNotice } from './notices';
import './access-notice.css';

export default function PeakAccessNotice({ peak, lang = 'pl' }) {
  const headingId = useId();
  const notice = getPeakAccessNotice(peak);
  if (!notice) return null;
  const text = notice.text[lang] || notice.text.en;
  const labels = accessNoticeLabels[lang] || accessNoticeLabels.en;

  return (
    <section className="peak-access-notice" aria-labelledby={headingId}>
      <span className="peak-access-notice__icon" aria-hidden="true">!</span>
      <div>
        <h2 id={headingId}>{text.title}</h2>
        <p>{text.body}</p>
        <dl className="peak-access-notice__dates">
          {notice.published_at && <div>
            <dt>{labels.published}</dt>
            <dd><time dateTime={notice.published_at}>{verifiedDate(notice.published_at, lang)}</time></dd>
          </div>}
          <div>
            <dt>{labels.reviewed}</dt>
            <dd><time dateTime={notice.reviewed_at}>{verifiedDate(notice.reviewed_at, lang)}</time></dd>
          </div>
        </dl>
        <div className="peak-access-notice__links">
          <a href={notice.source_url} target="_blank" rel="noopener noreferrer">{text.sourceLabel || labels.source}</a>
          <a href={notice.manager_url} target="_blank" rel="noopener noreferrer">{text.routeLabel || labels.latest}</a>
        </div>
      </div>
    </section>
  );
}
