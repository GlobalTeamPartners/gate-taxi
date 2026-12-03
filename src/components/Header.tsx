import { Car, Building2, TrendingUp, ShieldCheck } from 'lucide-react';
import type { LangCode, ViewMode } from '../types';
import { I18N, LANGUAGES } from '../data/i18n';

interface HeaderProps {
  lang: LangCode;
  setLang: (lang: LangCode) => void;
  viewMode: ViewMode;
  setViewMode: (mode: ViewMode) => void;
}

export function Header({ lang, setLang, viewMode, setViewMode }: HeaderProps) {
  const t = I18N[lang];

  return (
    <>
      <div className="topbar">
        <div className="container topbar-inner">
          <div className="topbar-left">
            <span className="live-dot" />
            <span>{t.topbarStatus}</span>
            <span className="boundary-pill">
              <ShieldCheck size={12} style={{ verticalAlign: '-2px', marginRight: 4 }} />
              {t.topbarBoundary}
            </span>
          </div>
          <div className="lang-group" role="group" aria-label="Language switcher">
            {LANGUAGES.map((item) => (
              <button
                key={item.code}
                type="button"
                className={`lang-btn ${lang === item.code ? 'active' : ''}`}
                onClick={() => setLang(item.code)}
                title={item.nativeName}
              >
                {item.flag} {item.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      <header className="header">
        <div className="container header-inner">
          <a href="#top" className="brand" onClick={() => setViewMode('storefront')}>
            <div className="brand-mark">G</div>
            <div>
              <span className="brand-name">GATE · ШЛЮЗ ТАКСИ</span>
              <span className="brand-sub">B2B Витрина водителей · 5 языков</span>
            </div>
          </a>

          <div className="mode-tabs" role="tablist">
            <button
              type="button"
              role="tab"
              aria-selected={viewMode === 'storefront'}
              className={`mode-tab ${viewMode === 'storefront' ? 'active' : ''}`}
              onClick={() => setViewMode('storefront')}
            >
              <Car size={16} />
              {t.modeDriver}
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={viewMode === 'fleet_cabinet'}
              className={`mode-tab ${viewMode === 'fleet_cabinet' ? 'active' : ''}`}
              onClick={() => setViewMode('fleet_cabinet')}
            >
              <Building2 size={16} />
              {t.modeFleet}
            </button>
          </div>

          <div className="header-actions">
            <a href="./hub.html" className="btn btn-amber">
              <TrendingUp size={16} />
              {t.hubLink}
            </a>
          </div>
        </div>
      </header>
    </>
  );
}
