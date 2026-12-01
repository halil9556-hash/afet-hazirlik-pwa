import { useState } from 'react';
import {
  Building2,
  Layers,
  Flame,
  Users,
  Baby,
  Accessibility,
  PawPrint,
  Pill,
  BatteryCharging,
  Plus,
  Minus,
  ArrowRight,
  ArrowLeft,
  CheckCircle2,
  X,
} from 'lucide-react';
import { DEFAULT_HOUSEHOLD } from '../data/defaultItems';

const BUILDING_AGES = [
  {
    id: '1999-oncesi',
    title: '1999 ve Öncesi',
    badge: 'Yüksek Risk',
    badgeClass: 'bg-red-950 text-red-400 border-red-900',
    desc: 'Deprem yönetmeliği öncesi yapı stoğu',
  },
  {
    id: '2000-2018',
    title: '2000 - 2018 Arası',
    badge: 'Orta Risk',
    badgeClass: 'bg-amber-950 text-amber-400 border-amber-900',
    desc: '2007 yönetmeliği dönemi yapısı',
  },
  {
    id: '2018-sonrasi',
    title: '2018 Sonrası',
    badge: 'Güncel Yönetmelik',
    badgeClass: 'bg-emerald-950 text-emerald-400 border-emerald-900',
    desc: 'TBDY 2018 standartlarına uygun yapı',
  },
];

const FLOOR_OPTIONS = [
  { id: 'giris-bodrum', label: 'Giriş / Bodrum' },
  { id: '1-4-kat', label: '1 - 4. Kat' },
  { id: '5-ve-uzeri', label: '5. Kat ve Üzeri' },
];

export default function Wizard({ initialData, onComplete, onCancel }) {
  const [step, setStep] = useState(1);

  const [formData, setFormData] = useState(() => ({
    ...DEFAULT_HOUSEHOLD,
    buildingAge: initialData?.buildingAge || '2018-sonrasi',
    floorGroup: initialData?.floorGroup || '1-4-kat',
    hasIndoorGasValve: initialData?.hasIndoorGasValve ?? true,
    adults: initialData?.adults ?? 2,
    children: initialData?.children ?? 0,
    elderly: initialData?.elderly ?? 0,
    pets: initialData?.pets ?? 0,
    chronicMeds: initialData?.chronicMeds ?? false,
    hasBackupPower: initialData?.hasBackupPower ?? false,
  }));

  const updateField = (key, value) => {
    setFormData((prev) => ({ ...prev, [key]: value }));
  };

  const adjustCount = (key, delta, min = 0) => {
    setFormData((prev) => ({
      ...prev,
      [key]: Math.max(min, (prev[key] || 0) + delta),
    }));
  };

  const handleFinish = () => {
    const totalPeople =
      (formData.adults || 0) +
      (formData.children || 0) +
      (formData.elderly || 0);

    onComplete({
      ...formData,
      totalPeople: Math.max(1, totalPeople),
      updatedAt: new Date().toISOString(),
    });
  };

  const progressPercent = (step / 3) * 100;

  return (
    <div className="space-y-5">
      {/* Üst Adım Göstergesi ve Turuncu İlerleme Çubuğu */}
      <div className="bg-[#121212] border border-neutral-900 rounded-2xl p-4 space-y-3">
        <div className="flex items-center justify-between gap-2">
          <div>
            <span className="text-xs font-extrabold uppercase tracking-wider text-[#F97316]">
              Adım {step}/3
            </span>
            <h2 className="text-base font-bold text-[#FFFFFF] mt-0.5">
              {step === 1 && 'Bina ve Konum Riski'}
              {step === 2 && 'Hane Nüfusu ve Özel İhtiyaçlar'}
              {step === 3 && 'Sağlık ve Kritik Altyapı'}
            </h2>
          </div>

          {onCancel && (
            <button
              type="button"
              onClick={onCancel}
              aria-label="Düzenlemeyi İptal Et"
              className="p-2 rounded-xl bg-[#000000] border border-neutral-800 text-neutral-400 hover:text-white"
            >
              <X className="w-4 h-4" />
            </button>
          )}
        </div>

        {/* İlerleme Çubuğu */}
        <div className="w-full h-2 bg-[#000000] rounded-full overflow-hidden border border-neutral-900">
          <div
            className="h-full bg-[#F97316] transition-all duration-300 ease-out rounded-full"
            style={{ width: `${progressPercent}%` }}
          />
        </div>
      </div>

      {/* ADIM 1: Bina ve Konum Riski */}
      {step === 1 && (
        <div className="space-y-5">
          {/* Bina Yapım Yılı */}
          <section className="space-y-2.5">
            <div className="flex items-center gap-2 text-sm font-bold text-[#FFFFFF]">
              <Building2 className="w-4 h-4 text-[#F97316]" />
              <h3>Bina Yapım Yılı</h3>
            </div>

            <div className="space-y-2.5">
              {BUILDING_AGES.map((option) => {
                const isSelected = formData.buildingAge === option.id;

                return (
                  <button
                    key={option.id}
                    type="button"
                    onClick={() => updateField('buildingAge', option.id)}
                    className={`w-full text-left p-4 rounded-2xl border transition-all flex items-center justify-between gap-3 ${
                      isSelected
                        ? 'bg-[#121212] border-[#F97316] ring-1 ring-[#F97316]'
                        : 'bg-[#121212] border-neutral-900 hover:border-neutral-700'
                    }`}
                  >
                    <div className="space-y-1">
                      <div className="flex items-center gap-2 flex-wrap">
                        <span className="text-base font-extrabold text-[#FFFFFF]">
                          {option.title}
                        </span>
                        <span
                          className={`text-[11px] font-bold px-2 py-0.5 rounded-full border ${option.badgeClass}`}
                        >
                          {option.badge}
                        </span>
                      </div>
                      <p className="text-xs text-neutral-400">{option.desc}</p>
                    </div>

                    <div
                      className={`w-6 h-6 rounded-full border-2 flex items-center justify-center shrink-0 ${
                        isSelected
                          ? 'border-[#F97316] bg-[#F97316] text-black'
                          : 'border-neutral-700'
                      }`}
                    >
                      {isSelected && (
                        <span className="w-2.5 h-2.5 rounded-full bg-[#000000]" />
                      )}
                    </div>
                  </button>
                );
              })}
            </div>
          </section>

          {/* Bulunulan Kat Seçimi */}
          <section className="space-y-2.5">
            <div className="flex items-center gap-2 text-sm font-bold text-[#FFFFFF]">
              <Layers className="w-4 h-4 text-[#F97316]" />
              <h3>Bulunulan Kat</h3>
            </div>

            <div className="grid grid-cols-3 gap-2">
              {FLOOR_OPTIONS.map((floor) => {
                const isSelected = formData.floorGroup === floor.id;

                return (
                  <button
                    key={floor.id}
                    type="button"
                    onClick={() => updateField('floorGroup', floor.id)}
                    className={`min-h-[56px] px-2 py-3 rounded-xl border text-xs font-extrabold text-center transition-all ${
                      isSelected
                        ? 'bg-[#F97316] text-[#000000] border-[#F97316]'
                        : 'bg-[#121212] text-[#FFFFFF] border-neutral-900 hover:border-neutral-700'
                    }`}
                  >
                    {floor.label}
                  </button>
                );
              })}
            </div>
          </section>

          {/* Doğalgaz / Kombi Vanası */}
          <section className="bg-[#121212] border border-neutral-900 rounded-2xl p-4 space-y-3">
            <div className="flex items-start gap-2.5">
              <Flame className="w-5 h-5 text-[#F97316] shrink-0 mt-0.5" />
              <div>
                <h3 className="text-sm font-bold text-[#FFFFFF]">
                  Doğalgaz / Kombi vanası evin içinde mi?
                </h3>
                <p className="text-xs text-neutral-400 mt-0.5">
                  Sarsıntı sonrası kapatma aksiyonu planına eklenir
                </p>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-2.5">
              {[
                { val: true, label: 'Evet, Evin İçinde' },
                { val: false, label: 'Hayır / Yok' },
              ].map((opt) => {
                const isSelected = formData.hasIndoorGasValve === opt.val;

                return (
                  <button
                    key={String(opt.val)}
                    type="button"
                    onClick={() => updateField('hasIndoorGasValve', opt.val)}
                    className={`min-h-[48px] rounded-xl border text-xs font-extrabold transition-all ${
                      isSelected
                        ? 'bg-[#F97316] text-[#000000] border-[#F97316]'
                        : 'bg-[#000000] text-neutral-300 border-neutral-800'
                    }`}
                  >
                    {opt.label}
                  </button>
                );
              })}
            </div>
          </section>
        </div>
      )}

      {/* ADIM 2: Hane Nüfusu ve Özel İhtiyaçlar */}
      {step === 2 && (
        <div className="space-y-3">
          {[
            {
              key: 'adults',
              label: 'Yetişkin Sayısı',
              sub: '18 yaş ve üzeri bireyler',
              icon: Users,
              min: 1,
            },
            {
              key: 'children',
              label: 'Çocuk / Bebek Sayısı',
              sub: 'Ekstra su, mama ve hijyen ihtiyacı hesaplanır',
              icon: Baby,
              min: 0,
            },
            {
              key: 'elderly',
              label: 'Yaşlı / Hareket Kısıtlı Birey',
              sub: 'Tahliye önceliği ve destek planı eklenir',
              icon: Accessibility,
              min: 0,
            },
            {
              key: 'pets',
              label: 'Evcil Hayvan Sayısı',
              sub: 'Kuru mama, su ve taşıma çantası eklenir',
              icon: PawPrint,
              min: 0,
            },
          ].map(({ key, label, sub, icon: Icon, min }) => {
            const count = formData[key] || 0;
            const isMinReached = count <= min;

            return (
              <div
                key={key}
                className="bg-[#121212] border border-neutral-900 rounded-2xl p-4 flex items-center justify-between gap-3"
              >
                <div className="flex items-start gap-3 min-w-0">
                  <div className="w-10 h-10 rounded-xl bg-[#000000] border border-neutral-800 flex items-center justify-center shrink-0">
                    <Icon className="w-5 h-5 text-[#F97316]" />
                  </div>
                  <div className="min-w-0">
                    <h3 className="text-sm font-extrabold text-[#FFFFFF] leading-tight">
                      {label}
                    </h3>
                    <p className="text-xs text-neutral-400 mt-1 leading-snug">
                      {sub}
                    </p>
                  </div>
                </div>

                {/* Büyük Dokunmatik +/- Sayaç */}
                <div className="flex items-center gap-2 shrink-0">
                  <button
                    type="button"
                    disabled={isMinReached}
                    onClick={() => adjustCount(key, -1, min)}
                    aria-label={`${label} azalt`}
                    className={`w-11 h-11 rounded-xl border flex items-center justify-center transition-colors ${
                      isMinReached
                        ? 'bg-[#000000] border-neutral-900 text-neutral-700 cursor-not-allowed'
                        : 'bg-[#000000] border-neutral-700 text-white active:border-[#F97316]'
                    }`}
                  >
                    <Minus className="w-5 h-5" />
                  </button>

                  <span className="w-8 text-center text-lg font-black text-[#FFFFFF] tabular-nums">
                    {count}
                  </span>

                  <button
                    type="button"
                    onClick={() => adjustCount(key, 1, min)}
                    aria-label={`${label} artır`}
                    className="w-11 h-11 rounded-xl bg-[#000000] border border-neutral-700 text-[#F97316] active:bg-[#F97316] active:text-black flex items-center justify-center transition-colors"
                  >
                    <Plus className="w-5 h-5 stroke-[2.5]" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* ADIM 3: Sağlık ve Kritik Altyapı */}
      {step === 3 && (
        <div className="space-y-4">
          {/* Düzenli Kullanılan Kritik İlaç */}
          <section className="bg-[#121212] border border-neutral-900 rounded-2xl p-4 space-y-3.5">
            <div className="flex items-start gap-3">
              <div className="w-10 h-10 rounded-xl bg-[#000000] border border-neutral-800 flex items-center justify-center shrink-0">
                <Pill className="w-5 h-5 text-[#F97316]" />
              </div>
              <div>
                <h3 className="text-base font-extrabold text-[#FFFFFF] leading-snug">
                  Düzenli kullanılan kritik ilaç var mı?
                </h3>
                <p className="text-xs text-neutral-400 mt-1">
                  İnsülin, tansiyon, kalp veya astım ilaçları için 7 günlük yedek uyarısı eklenir.
                </p>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3">
              {[
                { val: true, label: 'Evet, Var' },
                { val: false, label: 'Hayır, Yok' },
              ].map((opt) => {
                const isSelected = formData.chronicMeds === opt.val;

                return (
                  <button
                    key={String(opt.val)}
                    type="button"
                    onClick={() => updateField('chronicMeds', opt.val)}
                    className={`min-h-[54px] rounded-xl border text-sm font-extrabold transition-all ${
                      isSelected
                        ? 'bg-[#F97316] text-[#000000] border-[#F97316]'
                        : 'bg-[#000000] text-neutral-300 border-neutral-800 hover:border-neutral-700'
                    }`}
                  >
                    {opt.label}
                  </button>
                );
              })}
            </div>
          </section>

          {/* Kesintisiz Güç Kaynağı */}
          <section className="bg-[#121212] border border-neutral-900 rounded-2xl p-4 space-y-3.5">
            <div className="flex items-start gap-3">
              <div className="w-10 h-10 rounded-xl bg-[#000000] border border-neutral-800 flex items-center justify-center shrink-0">
                <BatteryCharging className="w-5 h-5 text-[#F97316]" />
              </div>
              <div>
                <h3 className="text-base font-extrabold text-[#FFFFFF] leading-snug">
                  Evde kesintisiz güç kaynağı (Powerbank / Güneş paneli) var mı?
                </h3>
                <p className="text-xs text-neutral-400 mt-1">
                  Elektrik kesintisinde haberleşme süresi hesaplaması için kullanılır.
                </p>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3">
              {[
                { val: true, label: 'Evet, Hazır' },
                { val: false, label: 'Hayır, Yok' },
              ].map((opt) => {
                const isSelected = formData.hasBackupPower === opt.val;

                return (
                  <button
                    key={String(opt.val)}
                    type="button"
                    onClick={() => updateField('hasBackupPower', opt.val)}
                    className={`min-h-[54px] rounded-xl border text-sm font-extrabold transition-all ${
                      isSelected
                        ? 'bg-[#F97316] text-[#000000] border-[#F97316]'
                        : 'bg-[#000000] text-neutral-300 border-neutral-800 hover:border-neutral-700'
                    }`}
                  >
                    {opt.label}
                  </button>
                );
              })}
            </div>
          </section>
        </div>
      )}

      {/* Alt İleri / Geri ve Tamamlama Kontrolleri */}
      <div className="pt-2 flex items-center gap-3">
        {step > 1 && (
          <button
            type="button"
            onClick={() => setStep((s) => s - 1)}
            className="min-h-[56px] px-4 rounded-2xl bg-[#121212] border border-neutral-800 text-[#FFFFFF] font-bold text-sm inline-flex items-center justify-center gap-1.5 active:bg-neutral-900 shrink-0"
          >
            <ArrowLeft className="w-4 h-4" />
            Geri
          </button>
        )}

        {step < 3 ? (
          <button
            type="button"
            onClick={() => setStep((s) => s + 1)}
            className="flex-1 min-h-[56px] px-5 rounded-2xl bg-[#F97316] active:bg-orange-600 text-[#000000] font-black text-base inline-flex items-center justify-center gap-2 transition-transform active:scale-[0.99]"
          >
            <span>Devam Et</span>
            <ArrowRight className="w-5 h-5 stroke-[2.5]" />
          </button>
        ) : (
          <button
            type="button"
            onClick={handleFinish}
            className="flex-1 min-h-[56px] px-5 rounded-2xl bg-[#F97316] active:bg-orange-600 text-[#000000] font-black text-base inline-flex items-center justify-center gap-2 shadow-lg transition-transform active:scale-[0.99]"
          >
            <CheckCircle2 className="w-5 h-5 stroke-[2.5]" />
            <span>72 Saatlik Planımı Oluştur</span>
          </button>
        )}
      </div>
    </div>
  );
}