import { useState } from 'react';
import { PhoneCall, CheckCircle2, Shield, X } from 'lucide-react';
import type { CarListing, LangCode } from '../types';
import { I18N } from '../data/i18n';

interface CallTrackingModalProps {
  car: CarListing | null;
  lang: LangCode;
  isUnlocked: boolean;
  onClose: () => void;
  onQualify: (car: CarListing) => void;
}

export function CallTrackingModal({
  car,
  lang,
  isUnlocked,
  onClose,
  onQualify,
}: CallTrackingModalProps) {
  const [calling, setCalling] = useState(false);
  const t = I18N[lang];

  if (!car) return null;

  const handleSimulate = () => {
    setCalling(true);
    setTimeout(() => {
      setCalling(false);
      onQualify(car);
    }, 900);
  };

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="modal-box" onClick={(e) => e.stopPropagation()}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: 12 }}>
          <div>
            <h3 style={{ margin: 0, fontSize: 20, fontWeight: 800 }}>{t.modalTitle}</h3>
            <p style={{ margin: '6px 0 0', fontSize: 13.5, color: 'var(--slate)' }}>{t.modalSubtitle}</p>
          </div>
          <button
            type="button"
            onClick={onClose}
            style={{
              background: 'var(--surface-alt)',
              border: 'none',
              borderRadius: 8,
              width: 34,
              height: 34,
              display: 'grid',
              placeItems: 'center',
              cursor: 'pointer',
            }}
            aria-label={t.modalClose}
          >
            <X size={18} />
          </button>
        </div>

        <div className="masked-phone-banner">
          <div>
            <div style={{ fontSize: 12, color: '#94A3B8' }}>{t.modalMaskedLabel}</div>
            <div className="mono" style={{ fontSize: 20, fontWeight: 800, color: '#FCD34D' }}>
              {car.maskedPhone}
            </div>
          </div>
          <div style={{ textAlign: 'right', fontSize: 12.5 }}>
            <div style={{ fontWeight: 700 }}>{car.brandModel}</div>
            <div style={{ color: '#CBD5E1' }}>{car.fleetName}</div>
          </div>
        </div>

        <div style={{ display: 'grid', gap: 8, fontSize: 13.5, color: 'var(--slate)', marginBottom: 18 }}>
          <div>{t.modalStep1}</div>
          <div>{t.modalStep2}</div>
          <div>{t.modalStep3}</div>
        </div>

        {isUnlocked ? (
          <div
            style={{
              background: 'var(--emerald-soft)',
              border: '1px solid #A7F3D0',
              borderRadius: 12,
              padding: 16,
              marginBottom: 16,
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: 8, fontWeight: 800, color: 'var(--emerald)' }}>
              <CheckCircle2 size={18} />
              {t.modalQualified}
            </div>
            <div style={{ marginTop: 10, fontSize: 13, color: 'var(--slate)' }}>{t.modalDirectPhone}</div>
            <div className="mono" style={{ fontSize: 22, fontWeight: 800, color: 'var(--navy)', marginTop: 2 }}>
              {car.directPhone}
            </div>
          </div>
        ) : (
          <button
            type="button"
            className="btn btn-emerald btn-lg"
            style={{ width: '100%', marginBottom: 12 }}
            onClick={handleSimulate}
            disabled={calling}
          >
            <PhoneCall size={18} />
            {calling ? t.modalCalling : t.modalSimulateCall}
          </button>
        )}

        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: 8,
            fontSize: 12,
            color: 'var(--muted)',
            background: 'var(--bg)',
            padding: '10px 12px',
            borderRadius: 8,
          }}
        >
          <Shield size={15} />
          <span>152-ФЗ РФ: запись разговора хранится на серверах в России. Пассажирские поездки не распределяются.</span>
        </div>
      </div>
    </div>
  );
}
