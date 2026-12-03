import { useMemo, useState } from 'react';
import { PhoneCall, CheckCircle2, MapPin, Fuel, ShieldCheck, ArrowRight } from 'lucide-react';
import { Header } from './components/Header';
import { CallTrackingModal } from './components/CallTrackingModal';
import { FleetCabinetSection } from './components/FleetCabinetSection';
import { INITIAL_CARS, INITIAL_LEADS } from './data/carsData';
import { I18N } from './data/i18n';
import type { CarClass, CarListing, DepositMode, LangCode, LeadRecord, ViewMode } from './types';

export function App() {
  const [lang, setLang] = useState<LangCode>('ru');
  const [viewMode, setViewMode] = useState<ViewMode>('storefront');
  const [cars, setCars] = useState<CarListing[]>(INITIAL_CARS);
  const [leads, setLeads] = useState<LeadRecord[]>(INITIAL_LEADS);
  const [unlockedIds, setUnlockedIds] = useState<Record<string, boolean>>({});
  const [activeCar, setActiveCar] = useState<CarListing | null>(null);

  // Filters
  const [cityFilter, setCityFilter] = useState<string>('all');
  const [classFilter, setClassFilter] = useState<string>('all');
  const [depositFilter, setDepositFilter] = useState<string>('all');

  const t = I18N[lang];

  const filteredCars = useMemo(() => {
    return cars.filter((c) => {
      if (cityFilter !== 'all' && c.city !== cityFilter) return false;
      if (classFilter !== 'all' && c.carClass !== classFilter) return false;
      if (depositFilter !== 'all' && c.depositMode !== depositFilter) return false;
      return true;
    });
  }, [cars, cityFilter, classFilter, depositFilter]);

  const classLabel = (cc: CarClass) => {
    if (cc === 'economy') return t.classEconomy;
    if (cc === 'comfort') return t.classComfort;
    if (cc === 'comfort_plus') return t.classComfortPlus;
    return t.classBusiness;
  };

  const depositLabel = (dm: DepositMode, rub: number) => {
    if (dm === 'no_deposit') return t.depositNone;
    if (dm === 'nominal_bank') return `${t.depositNominal} (${rub.toLocaleString('ru-RU')} ₽)`;
    return `${t.depositFleet} (${rub.toLocaleString('ru-RU')} ₽)`;
  };

  const handleQualify = (car: CarListing) => {
    setUnlockedIds((prev) => ({ ...prev, [car.id]: true }));
    const newLead: LeadRecord = {
      id: `LD-${Math.floor(4100 + Math.random() * 899)}`,
      carId: car.id,
      carTitle: `${car.brandModel} (${car.year})`,
      fleetName: car.fleetName,
      driverLang: lang,
      maskedPhone: car.maskedPhone,
      status: 'qualified',
      durationSec: 42,
      timestamp: 'только что',
    };
    setLeads((prev) => [newLead, ...prev]);
  };

  return (
    <div id="top">
      <Header lang={lang} setLang={setLang} viewMode={viewMode} setViewMode={setViewMode} />

      <section className="hero">
        <div className="container hero-grid">
          <div>
            <div className="hero-eyebrow">{t.heroEyebrow}</div>
            <h1>{t.heroTitle}</h1>
            <p className="hero-sub">{t.heroSubtitle}</p>
            <div className="hero-ctas">
              <button
                type="button"
                className="btn btn-amber btn-lg"
                onClick={() => setViewMode('storefront')}
              >
                {t.heroCtaDriver}
                <ArrowRight size={17} />
              </button>
              <button
                type="button"
                className="btn btn-outline btn-lg"
                style={{ background: 'rgba(255,255,255,0.08)', color: '#fff', borderColor: 'rgba(255,255,255,0.22)' }}
                onClick={() => setViewMode('fleet_cabinet')}
              >
                {t.heroCtaFleet}
              </button>
            </div>
          </div>

          <div className="hero-stats">
            <div className="stat-card">
              <div className="stat-val">{t.stat1Val}</div>
              <div className="stat-lbl">{t.stat1Lbl}</div>
            </div>
            <div className="stat-card">
              <div className="stat-val">{t.stat2Val}</div>
              <div className="stat-lbl">{t.stat2Lbl}</div>
            </div>
            <div className="stat-card">
              <div className="stat-val">{t.stat3Val}</div>
              <div className="stat-lbl">{t.stat3Lbl}</div>
            </div>
            <div className="stat-card">
              <div className="stat-val">{t.stat4Val}</div>
              <div className="stat-lbl">{t.stat4Lbl}</div>
            </div>
          </div>
        </div>
      </section>

      {viewMode === 'storefront' ? (
        <section className="section">
          <div className="container">
            <div className="filter-bar">
              <select value={cityFilter} onChange={(e) => setCityFilter(e.target.value)} className="filter-select">
                <option value="all">{t.filterCityAll}</option>
                <option value="Москва">Москва</option>
                <option value="Санкт-Петербург">Санкт-Петербург</option>
                <option value="Казань">Казань</option>
              </select>

              <select value={classFilter} onChange={(e) => setClassFilter(e.target.value)} className="filter-select">
                <option value="all">{t.filterClassAll}</option>
                <option value="economy">{t.classEconomy}</option>
                <option value="comfort">{t.classComfort}</option>
                <option value="comfort_plus">{t.classComfortPlus}</option>
                <option value="business">{t.classBusiness}</option>
              </select>

              <select value={depositFilter} onChange={(e) => setDepositFilter(e.target.value)} className="filter-select">
                <option value="all">{t.filterDepositAll}</option>
                <option value="no_deposit">{t.depositNone}</option>
                <option value="nominal_bank">{t.depositNominal}</option>
                <option value="fleet_deposit">{t.depositFleet}</option>
              </select>

              <div style={{ marginLeft: 'auto', fontSize: 13, color: 'var(--muted)', fontWeight: 600 }}>
                Найдено машин: <span className="mono" style={{ color: 'var(--navy)' }}>{filteredCars.length}</span>
              </div>
            </div>

            <div className="cars-grid">
              {filteredCars.map((car) => {
                const unlocked = Boolean(unlockedIds[car.id]);
                return (
                  <article key={car.id} className={`car-card ${car.isPromotedSlot ? 'promoted' : ''}`}>
                    <div className="car-top">
                      <div>
                        <h3 className="car-title">
                          {car.brandModel} <span style={{ color: 'var(--muted)', fontWeight: 600 }}>{car.year}</span>
                        </h3>
                        <div className="car-meta">
                          <MapPin size={12} style={{ verticalAlign: '-2px', marginRight: 4 }} />
                          {car.city} · {car.district}
                        </div>
                      </div>
                      <div className="price-box">
                        <div className="price-val">{car.dailyRateRub.toLocaleString('ru-RU')}</div>
                        <div className="price-unit">{t.perDay}</div>
                      </div>
                    </div>

                    <div className="tags-row">
                      <span className="tag tag-cobalt">{classLabel(car.carClass)}</span>
                      <span className="tag">
                        <Fuel size={11} style={{ verticalAlign: '-1px', marginRight: 3 }} />
                        {car.fuel}
                      </span>
                      <span className="tag">{t.schedule} {car.schedule}</span>
                      <span className={`tag ${car.depositMode === 'no_deposit' || car.depositMode === 'nominal_bank' ? 'tag-emerald' : ''}`}>
                        <ShieldCheck size={11} style={{ verticalAlign: '-1px', marginRight: 3 }} />
                        {depositLabel(car.depositMode, car.depositRub)}
                      </span>
                      {car.badge && <span className="tag tag-amber">{car.badge}</span>}
                    </div>

                    <div className="car-fleet-row">
                      <span>{car.fleetName} · ★ {car.fleetRating}</span>
                      <span className="mono">{t.seatsLeft}: {car.seatsAvailable}</span>
                    </div>

                    {unlocked ? (
                      <button
                        type="button"
                        className="btn btn-emerald"
                        onClick={() => setActiveCar(car)}
                      >
                        <CheckCircle2 size={16} />
                        {t.directUnlocked}: {car.directPhone}
                      </button>
                    ) : (
                      <button
                        type="button"
                        className="btn btn-primary"
                        onClick={() => setActiveCar(car)}
                      >
                        <PhoneCall size={16} />
                        {t.callViaGate}
                      </button>
                    )}
                  </article>
                );
              })}
            </div>
          </div>
        </section>
      ) : (
        <FleetCabinetSection
          lang={lang}
          leads={leads}
          onAddCar={(car) => {
            setCars((prev) => [car, ...prev]);
          }}
        />
      )}

      <footer className="footer">
        <div className="container" style={{ display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: 12 }}>
          <div>{t.footerNote}</div>
          <div>
            <a href="./hub.html" style={{ color: '#FCD34D', fontWeight: 700, textDecoration: 'none' }}>
              {t.hubLink} →
            </a>
          </div>
        </div>
      </footer>

      <CallTrackingModal
        car={activeCar}
        lang={lang}
        isUnlocked={activeCar ? Boolean(unlockedIds[activeCar.id]) : false}
        onClose={() => setActiveCar(null)}
        onQualify={handleQualify}
      />
    </div>
  );
}

export default App;
