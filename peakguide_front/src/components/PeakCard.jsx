import CatalogueEntry from './CatalogueEntry';

export default function PeakCard({ peak, lang }) {
  const elevation = ({ pl: 'Wysokość', en: 'Elevation', ua: 'Висота', zh: '海拔' })[lang] || 'Wysokość';
  return (
    <CatalogueEntry to={`/peaks/${peak.slug}`} title={peak.peak_name} heading="h3" location={peak.range_name}
      image={peak.cover_image_url} contentLang={peak.content_lang} lang={lang}>
      {peak.elevation_m != null && <div className="catalogue-entry-stats">
        <span>{elevation} <strong>{peak.elevation_m} m</strong></span>
      </div>}
    </CatalogueEntry>
  );
}
