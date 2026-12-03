import { useState } from 'react';
import { Calculator, PlusCircle, PhoneIncoming, CheckCircle2, FileText } from 'lucide-react';
import type { CarClass, CarListing, DepositMode, LangCode, LeadRecord } from '../types';
import { I18N } from '../data/i18n';

interface FleetCabinetSectionProps {
  lang: LangCode;
  leads: LeadRecord[];
  onAddCar: (car: CarListing) => void;
}

export function FleetCabinetSection({ lang, leads, onAddCar }: FleetCabinetSectionProps) {
  const t = I18N[lang];

  // Slide 4 Calculator defaults
  const [fleetSize, setFleetSize] = useState(80);
  const [idlePercent, setIdlePercent] = useState(20);
  const [dailyRate, setDailyRate] = useState(2500);
  const [seatingsPerMonth, setSeatingsPerMonth] = useState(12);
  const [daysSavedPerSeating] = useState(9); // 14 -> 5 days
  const [tierPrice, setTierPrice] = useState<25000 | 45000 | 80000>(45000);

  // Publish car form
  const [brandModel, setBrandModel] = useState('Chery Tiggo 4 Pro');
  const [city, setCity] = useState<'Москва' | 'Санкт-Петербург' | 'Казань'>('Москва');
  const [district, setDistrict] = useState('ЮВАО · Марьино');
  const [carClass, setCarClass] = useState<CarClass>('comfort');
  const [rate, setRate] = useState(2700);
  const [depositMode, setDepositMode] = useState<DepositMode>('nominal_bank');
  const [publishedMsg, setPublishedMsg] = useState('');

  const idleCars = Math.round((fleetSize * idlePercent) / 100);
  const monthlyIdleLoss = idleCars * dailyRate * 30;
  const savedOnSeatings = seatingsPerMonth * daysSavedPerSeating * dailyRate;
  const subShare = savedOnSeatings > 0 ? Math.round((tierPrice / savedOnSeatings) * 100) : 0;

  const fmt = (n: number) => n.toLocaleString('ru-RU');

  const handlePublish = (e: React.FormEvent) => {
    e.preventDefault();
    const num = Math.floor(10 + Math.random() * 89);
    const newCar: CarListing = {
      id: `GATE-${110 + num}`,
      brandModel,
      year: 2025,
      carClass,
      city,
      district,
      fleetName: 'Ваш автопарк (Триал 30 дней)',
      fleetRating: 5.0,
      dailyRateRub: rate,
      schedule: '6/1',
      fuel: 'Метан / Газ',
      transmission: 'АКПП',
      depositMode,
      depositRub: depositMode === 'no_deposit' ? 0 : 10000,
      maskedPhone: `+7 (495) 008-99-${num}`,
      directPhone: '+7 (926) 555-01-99',
      idleDays: 5,
      seatsAvailable: 3,
      badge: 'Новое объявление · 5 языков',
      isPromotedSlot: true,
    };
    onAddCar(newCar);
    setPublishedMsg(`Машина «${brandModel}» опубликована на витрине (RU/UZ/TJ/KG/KZ) с подменным номером ${newCar.maskedPhone}`);
  };

  return (
    <section className="section">
      <div className="container" style={{ display: 'grid', gap: 24 }}>
        {/* Calculator + Offer */}
        <div className="two-col">
          <div className="panel">
            <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 8 }}>
              <Calculator size={20} color="var(--cobalt)" />
              <h2 style={{ margin: 0, fontSize: 19, fontWeight: 800 }}>{t.calcTitle}</h2>
            </div>
            <p style={{ margin: '0 0 18px', fontSize: 13.5, color: 'var(--slate)' }}>{t.calcSubtitle}</p>

            <div className="range-row">
              <div className="range-header">
                <span>Машин в парке</span>
                <span className="mono">{fleetSize} авто</span>
              </div>
              <input
                type="range"
                min={20}
                max={300}
                step={5}
                value={fleetSize}
                onChange={(e) => setFleetSize(Number(e.target.value))}
                className="range-input"
              />
            </div>

            <div className="range-row">
              <div className="range-header">
                <span>Текущий простой парка</span>
                <span className="mono">{idlePercent}% ({idleCars} маш.)</span>
              </div>
              <input
                type="range"
                min={5}
                max={40}
                step={1}
                value={idlePercent}
                onChange={(e) => setIdlePercent(Number(e.target.value))}
                className="range-input"
              />
            </div>

            <div className="range-row">
              <div className="range-header">
                <span>Сутки аренды</span>
                <span className="mono">{fmt(dailyRate)} ₽</span>
              </div>
              <input
                type="range"
                min={1600}
                max={5500}
                step={100}
                value={dailyRate}
                onChange={(e) => setDailyRate(Number(e.target.value))}
                className="range-input"
              />
            </div>

            <div className="range-row">
              <div className="range-header">
                <span>Посадок в месяц / Ускорение (с 14 до 5 дн.)</span>
                <span className="mono">{seatingsPerMonth} посадок · -{daysSavedPerSeating} дн.</span>
              </div>
              <input
                type="range"
                min={4}
                max={40}
                step={1}
                value={seatingsPerMonth}
                onChange={(e) => setSeatingsPerMonth(Number(e.target.value))}
                className="range-input"
              />
            </div>

            <div style={{ display: 'flex', gap: 8, marginBottom: 18, flexWrap: 'wrap' }}>
              {([25000, 45000, 80000] as const).map((p) => (
                <button
                  key={p}
                  type="button"
                  className={`btn ${tierPrice === p ? 'btn-primary' : 'btn-outline'}`}
                  onClick={() => setTierPrice(p)}
                >
                  Тариф {fmt(p)} ₽/мес
                </button>
              ))}
            </div>

            <div className="kpi-grid">
              <div className="kpi-box">
                <div className="kpi-num">{fmt(monthlyIdleLoss)} ₽</div>
                <div className="kpi-label">Потери простоя {idleCars} машин в месяц</div>
              </div>
              <div className="kpi-box highlight">
                <div className="kpi-num" style={{ color: 'var(--emerald)' }}>+{fmt(savedOnSeatings)} ₽</div>
                <div className="kpi-label">Возврат выручки за счёт ускорения {seatingsPerMonth} посадок</div>
              </div>
              <div className="kpi-box">
                <div className="kpi-num">{fmt(tierPrice)} ₽</div>
                <div className="kpi-label">Подписка GATE (после 30 дн. триала)</div>
              </div>
              <div className="kpi-box highlight">
                <div className="kpi-num" style={{ color: 'var(--emerald)' }}>{subShare}%</div>
                <div className="kpi-label">Доля подписки от спасённой выручки</div>
              </div>
            </div>
          </div>

          {/* Right column: Trial Offer + Publish Car */}
          <div style={{ display: 'grid', gap: 20 }}>
            <div className="panel" style={{ background: 'var(--navy)', color: '#FFFFFF' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 8, color: '#FCD34D', fontWeight: 700, fontSize: 13 }}>
                <FileText size={16} />
                ОФЕРТА ПАРКУ · УСЛОВИЯ ТРИАЛА
              </div>
              <h3 style={{ margin: '8px 0 12px', fontSize: 20 }}>Цена называется в день триала</h3>
              <ul style={{ margin: 0, paddingLeft: 18, display: 'grid', gap: 8, fontSize: 13.5, color: '#CBD5E1' }}>
                <li><strong style={{ color: '#fff' }}>Срок триала:</strong> 30 дней на витрине, 5 языков, подменный номер GATE.</li>
                <li><strong style={{ color: '#fff' }}>Тарифы после триала:</strong> 25 000 / 45 000 / 80 000 ₽ в месяц (фиксируется в договоре).</li>
                <li><strong style={{ color: '#fff' }}>Гарантия заявок:</strong> квалифицированных разговоров не было — счёт за следующий месяц не выставляется.</li>
                <li><strong style={{ color: '#fff' }}>Залог на триале:</strong> остаётся у парка как сейчас; номинальный счёт банка подключается отдельным этапом.</li>
              </ul>
            </div>

            <form className="panel" onSubmit={handlePublish}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 12 }}>
                <PlusCircle size={20} color="var(--emerald)" />
                <h3 style={{ margin: 0, fontSize: 18, fontWeight: 800 }}>Опубликовать стоящую машину</h3>
              </div>
              <div className="two-col" style={{ gap: 12, marginBottom: 12 }}>
                <label style={{ display: 'grid', gap: 4, fontSize: 12.5, fontWeight: 700 }}>
                  Марка и модель
                  <input
                    type="text"
                    value={brandModel}
                    onChange={(e) => setBrandModel(e.target.value)}
                    className="filter-select"
                    required
                  />
                </label>
                <label style={{ display: 'grid', gap: 4, fontSize: 12.5, fontWeight: 700 }}>
                  Город
                  <select value={city} onChange={(e) => setCity(e.target.value as any)} className="filter-select">
                    <option value="Москва">Москва</option>
                    <option value="Санкт-Петербург">Санкт-Петербург</option>
                    <option value="Казань">Казань</option>
                  </select>
                </label>
                <label style={{ display: 'grid', gap: 4, fontSize: 12.5, fontWeight: 700 }}>
                  Район / база
                  <input
                    type="text"
                    value={district}
                    onChange={(e) => setDistrict(e.target.value)}
                    className="filter-select"
                    required
                  />
                </label>
                <label style={{ display: 'grid', gap: 4, fontSize: 12.5, fontWeight: 700 }}>
                  Аренда (₽/сутки)
                  <input
                    type="number"
                    min={1200}
                    max={10000}
                    step={50}
                    value={rate}
                    onChange={(e) => setRate(Number(e.target.value))}
                    className="filter-select"
                    required
                  />
                </label>
                <label style={{ display: 'grid', gap: 4, fontSize: 12.5, fontWeight: 700 }}>
                  Класс авто
                  <select value={carClass} onChange={(e) => setCarClass(e.target.value as CarClass)} className="filter-select">
                    <option value="economy">Эконом</option>
                    <option value="comfort">Комфорт</option>
                    <option value="comfort_plus">Комфорт+</option>
                    <option value="business">Бизнес</option>
                  </select>
                </label>
                <label style={{ display: 'grid', gap: 4, fontSize: 12.5, fontWeight: 700 }}>
                  Контур залога
                  <select value={depositMode} onChange={(e) => setDepositMode(e.target.value as DepositMode)} className="filter-select">
                    <option value="nominal_bank">Номинальный счёт банка</option>
                    <option value="no_deposit">Без залога</option>
                    <option value="fleet_deposit">Залог в парке</option>
                  </select>
                </label>
              </div>
              <button type="submit" className="btn btn-emerald" style={{ width: '100%' }}>
                Опубликовать на 5 языках и выдать подменный номер
              </button>
              {publishedMsg && (
                <div
                  style={{
                    marginTop: 12,
                    padding: '10px 12px',
                    background: 'var(--emerald-soft)',
                    color: 'var(--emerald)',
                    borderRadius: 8,
                    fontSize: 13,
                    fontWeight: 600,
                    display: 'flex',
                    alignItems: 'center',
                    gap: 8,
                  }}
                >
                  <CheckCircle2 size={16} />
                  {publishedMsg}
                </div>
              )}
            </form>
          </div>
        </div>

        {/* Live Qualified Call-Tracking Journal */}
        <div className="panel">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 14, flexWrap: 'wrap', gap: 10 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
              <PhoneIncoming size={20} color="var(--cobalt)" />
              <h3 style={{ margin: 0, fontSize: 18, fontWeight: 800 }}>Журнал квалифицированных звонков (Колл-трекинг)</h3>
            </div>
            <span className="tag tag-emerald">Всего квалифицировано: {leads.length}</span>
          </div>
          <div style={{ overflowX: 'auto' }}>
            <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: 13.5 }}>
              <thead>
                <tr style={{ textAlign: 'left', borderBottom: '1px solid var(--border)', color: 'var(--muted)' }}>
                  <th style={{ padding: '8px 10px' }}>ID</th>
                  <th style={{ padding: '8px 10px' }}>Автомобиль</th>
                  <th style={{ padding: '8px 10px' }}>Парк</th>
                  <th style={{ padding: '8px 10px' }}>Язык водителя</th>
                  <th style={{ padding: '8px 10px' }}>Подменный номер</th>
                  <th style={{ padding: '8px 10px' }}>Длительность</th>
                  <th style={{ padding: '8px 10px' }}>Статус</th>
                </tr>
              </thead>
              <tbody>
                {leads.map((ld) => (
                  <tr key={ld.id} style={{ borderBottom: '1px solid var(--border)' }}>
                    <td className="mono" style={{ padding: '10px', fontWeight: 700 }}>{ld.id}</td>
                    <td style={{ padding: '10px', fontWeight: 700 }}>{ld.carTitle}</td>
                    <td style={{ padding: '10px' }}>{ld.fleetName}</td>
                    <td style={{ padding: '10px' }}>
                      <span className="tag tag-cobalt">{ld.driverLang.toUpperCase()}</span>
                    </td>
                    <td className="mono" style={{ padding: '10px' }}>{ld.maskedPhone}</td>
                    <td className="mono" style={{ padding: '10px' }}>{ld.durationSec} сек</td>
                    <td style={{ padding: '10px' }}>
                      <span className="tag tag-emerald">Квалифицирован · {ld.timestamp}</span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </section>
  );
}
