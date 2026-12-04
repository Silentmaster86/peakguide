import { createElement } from 'react';
import { Link } from 'react-router-dom';
import TranslationNotice from './TranslationNotice';

export default function CatalogueEntry({ to, title, location, image, lang, contentLang, children, heading = 'h2' }) {
  return (
    <Link to={to} className="catalogue-card catalogue-entry">
      <header className="catalogue-entry-heading">
        {image && <img className="catalogue-entry-photo" src={image} alt="" loading="lazy" decoding="async" />}
        <div>
          {createElement(heading, null, title)}
          <TranslationNotice contentLang={contentLang} lang={lang} />
          {location && <p>{location}</p>}
        </div>
        <span className="catalogue-entry-arrow" aria-hidden="true">→</span>
      </header>
      {children}
    </Link>
  );
}
