import {
  Droplets,
  Utensils,
  AlertTriangle,
  Building2,
  ArrowUpFromLine,
  Baby,
  Accessibility,
  PawPrint,
  Pill,
  Flame,
  BatteryWarning,
  Backpack,
  SlidersHorizontal,
  ChevronRight,
  Users,
  ShieldCheck,
} from 'lucide-react';
import { useLocalStorage } from '../hooks/useLocalStorage';
import { DEFAULT_HOUSEHOLD, DEFAULT_BAG_ITEMS } from '../data/defaultItems';

export default function Dashboard({
  household: propHousehold,
  onEditProfile,
  onNavigateBag,
}) {
  
  const [storedHousehold] = useLocalStorage('household', DEFAULT_HOUSEHOLD);
  const [bagItems] = useLocalStorage('bagItems', DEFAULT_BAG_ITEMS);

  const profile = propHousehold || storedHousehold || DEFAULT_HOUSEHOLD;

  
  const adults = Number(profile.adults) || 0;
  const children = Number(profile.children) || 0;
  const elderly = Number(profile.elderly) || 0;
  const pets = Number(profile.pets) || 0;

  const totalPeople = Math.max(1, adults + children + elderly);

  
  const petWater = pets > 0 ? pets * 2 : 0;
  const totalWaterLiters = totalPeople * 9 + petWater;

  
  const totalFoodPortions = totalPeople * 9;

  
  const safeBagList = Array.isArray(bagItems) && bagItems.length > 0 ? bagItems : DEFAULT_BAG_ITEMS;
  const checkedCount = safeBagList.filter((item) => item.checked).length;
  const bagProgress = Math.round((checkedCount / safeBagList.length) * 100);

  
  const isHighRiskBuilding = profile.buildingAge === '1999-oncesi';
  const isHighFloor = profile.floorGroup === '5-ve-uzeri';

  
  const specialActions = [];

  if (profile.chronicMeds) {
    specialActions.push({
      id: 'chronic-meds',
      tag: 'Kritik Sağlık',
      icon: Pill,
      text: 'Kronik ilaçlarınız için en az 7 günlük yedek stoğu ve reçete fotokopisini çantanın en üst gözüne koyun.',
    });
  }

  if (children > 0) {
    specialActions.push({
      id: 'children',
      tag: `Çocuk / Bebek (${children})`,
      icon: Baby,
      text: 'Bebek maması, biberon, ıslak mendil, yedek bez ve çocuğun kimlik/iletişim bilekliğini çantaya sabitleyin.',
    });
  }

  if (elderly > 0) {
    specialActions.push({
      id: 'elderly',
      tag: `Yaşlı / Özel Destek (${elderly})`,
      icon: Accessibility,
      text: 'Yedek gözlük, işitme cihazı pili ve tahliye sırasında destek olacak sorumlu aile bireyini şimdiden belirleyin.',
    });
  }

  if (pets > 0) {
    specialActions.push({
      id: 'pets',
      tag: `Evcil Hayvan (${pets})`,
      icon: PawPrint,
      text: 'En az 3 günlük kuru mama, katlanır su kabı, tasma ve taşıma çantasını çıkış kapısına yakın tutun.',
    });
  }

  if (profile.hasIndoorGasValve) {
    specialActions.push({
      id: 'gas-valve',
      tag: 'Doğalgaz Güvenliği',
      icon: Flame,
      text: 'Sarsıntı durduğu an ev içindeki doğalgaz/kombi ana vanasını ve elektrik sigortasını kapatarak binayı terk edin.',
    });
  }

  if (profile.hasBackupPower === false) {
    specialActions.push({
      id: 'backup-power',
      tag: 'Enerji Eksikliği',
      icon: BatteryWarning,
      text: 'Kesintisiz güç kaynağınız yok; en az 10.000 mAh tam dolu bir powerbank edinip çantanıza ekleyin.',
    });
  }

  return (
    <div className="space-y-5">
      {/* Üst Başlık ve Hane Özeti Şeridi */}
      <div className="flex items-center justify-between gap-2">
        <div>
          <span className="text-[11px] font-extrabold uppercase tracking-wider text-[#F97316]">
            Kişisel Afet Planı
          </span>
          <h2 className="text-lg font-black text-[#FFFFFF] tracking-tight">
            72 Saatlik Hayatta Kalma Planı
          </h2>
        </div>

        <div className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#121212] border border-neutral-800 text-xs font-bold text-neutral-200 shrink-0">
          <Users className="w-3.5 h-3.5 text-[#F97316]" />
          <span>
            {totalPeople} Kişi{pets > 0 ? ` + ${pets} Pati` : ''}
          </span>
        </div>
      </div>

      {/* 1. ÜST ÖZET KARTI: Hane İhtiyaç Hesaplayıcı */}
      <section
        aria-label="72 Saatlik Temel İhtiyaç Hesaplayıcı"
        className="bg-[#121212] border border-neutral-800 rounded-2xl p-4 space-y-3.5"
      >
        <div className="flex items-center justify-between">
          <span className="text-xs font-extrabold uppercase tracking-wider text-neutral-400">
            72 Saat (3 Gün) Minimum Stok
          </span>
          <span className="text-[11px] font-bold text-[#F97316] bg-[#000000] border border-neutral-800 px-2.5 py-0.5 rounded-full">
            AFAD Standartı
          </span>
        </div>

        <div className="grid grid-cols-2 gap-3">
          {/* Minimum İçme Suyu */}
          <div className="bg-[#000000] border border-neutral-900 rounded-xl p-3.5 flex flex-col justify-between">
            <div className="flex items-center gap-2 text-[#F97316]">
              <Droplets className="w-5 h-5 shrink-0 stroke-[2.25]" />
              <span className="text-xs font-bold text-neutral-300">
                İçme Suyu
              </span>
            </div>

            <div className="my-2">
              <span className="text-3xl sm:text-4xl font-black text-[#FFFFFF] tabular-nums tracking-tight">
                {totalWaterLiters}
              </span>
              <span className="text-base font-extrabold text-[#F97316] ml-1">
                Litre
              </span>
            </div>

            <p className="text-[11px] text-neutral-400 leading-tight">
              {totalPeople} kişi × 9L{pets > 0 ? ` (+${petWater}L evcil)` : ''}
            </p>
          </div>

          {/* Minimum Gıda Porsiyonu */}
          <div className="bg-[#000000] border border-neutral-900 rounded-xl p-3.5 flex flex-col justify-between">
            <div className="flex items-center gap-2 text-[#F97316]">
              <Utensils className="w-5 h-5 shrink-0 stroke-[2.25]" />
              <span className="text-xs font-bold text-neutral-300">
                Hazır Gıda
              </span>
            </div>

            <div className="my-2">
              <span className="text-3xl sm:text-4xl font-black text-[#FFFFFF] tabular-nums tracking-tight">
                {totalFoodPortions}
              </span>
              <span className="text-base font-extrabold text-[#F97316] ml-1">
                Öğün
              </span>
            </div>

            <p className="text-[11px] text-neutral-400 leading-tight">
              Kişi başı günlük 3 öğün × 3 gün
            </p>
          </div>
        </div>
      </section>

      {/* 2. BİNA VE RİSK DURUMUNA ÖZEL KRİTİK UYARILAR */}
      {(isHighRiskBuilding || isHighFloor) && (
        <section
          aria-label="Kritik Yapı ve Kat Uyarıları"
          className="space-y-3"
        >
          <h3 className="text-xs font-extrabold uppercase tracking-wider text-neutral-400">
            Kritik Yapı ve Konum Uyarıları
          </h3>

          {isHighRiskBuilding && (
            <div className="bg-[#121212] border-2 border-red-500/80 rounded-2xl p-4 flex items-start gap-3 shadow-[0_0_20px_rgba(239,68,68,0.12)]">
              <div className="w-10 h-10 rounded-xl bg-red-950/80 border border-red-800 text-red-400 flex items-center justify-center shrink-0 mt-0.5">
                <Building2 className="w-5 h-5 stroke-[2.25]" />
              </div>
              <div className="space-y-1">
                <div className="flex items-center gap-1.5">
                  <AlertTriangle className="w-4 h-4 text-red-400 shrink-0" />
                  <span className="text-xs font-black uppercase tracking-wide text-red-400">
                    1999 Öncesi Yapı — Yüksek Risk
                  </span>
                </div>
                <p className="text-sm font-bold text-[#FFFFFF] leading-snug">
                  Bina yaşı nedeniyle yapısal risk yüksek. Yatak başucunda mutlaka düdük, fener ve sağlam ayakkabı bulundurun.
                </p>
              </div>
            </div>
          )}

          {isHighFloor && (
            <div className="bg-[#121212] border-2 border-[#F97316] rounded-2xl p-4 flex items-start gap-3">
              <div className="w-10 h-10 rounded-xl bg-orange-950/70 border border-[#F97316]/50 text-[#F97316] flex items-center justify-center shrink-0 mt-0.5">
                <ArrowUpFromLine className="w-5 h-5 stroke-[2.25]" />
              </div>
              <div className="space-y-1">
                <span className="text-xs font-black uppercase tracking-wide text-[#F97316] block">
                  5. Kat ve Üzeri Tahliye Kuralı
                </span>
                <p className="text-sm font-bold text-[#FFFFFF] leading-snug">
                  Deprem anında kesinlikle merdivenlere ve asansöre yönelmeyin; iç duvar kenarında yaşam üçgeni oluşturun.
                </p>
              </div>
            </div>
          )}
        </section>
      )}

      {/* Hane Profiline Özel Eylem Maddeleri */}
      {specialActions.length > 0 && (
        <section
          aria-label="Haneye Özel Eylem Maddeleri"
          className="space-y-2.5"
        >
          <h3 className="text-xs font-extrabold uppercase tracking-wider text-neutral-400">
            Hanenize Özel Öncelikli Aksiyonlar
          </h3>

          <div className="space-y-2.5">
            {specialActions.map(({ id, tag, icon: Icon, text }) => (
              <div
                key={id}
                className="bg-[#121212] border border-neutral-900 border-l-4 border-l-[#F97316] rounded-r-xl rounded-l-sm p-3.5 flex items-start gap-3"
              >
                <div className="w-9 h-9 rounded-lg bg-[#000000] border border-neutral-800 flex items-center justify-center shrink-0 mt-0.5">
                  <Icon className="w-4 h-4 text-[#F97316]" />
                </div>
                <div className="space-y-1 min-w-0">
                  <span className="text-[11px] font-extrabold uppercase tracking-wide text-[#F97316] block">
                    {tag}
                  </span>
                  <p className="text-sm font-semibold text-[#FFFFFF] leading-snug">
                    {text}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      {}
      <section aria-label="Hızlı Aksiyonlar" className="space-y-3 pt-1">
        {}
        <button
          type="button"
          onClick={() => onNavigateBag && onNavigateBag()}
          className="w-full text-left bg-[#121212] border border-neutral-800 hover:border-[#F97316] rounded-2xl p-4 transition-colors group"
        >
          <div className="flex items-center justify-between gap-3">
            <div className="flex items-center gap-3 min-w-0">
              <div className="w-11 h-11 rounded-xl bg-[#F97316] text-[#000000] flex items-center justify-center shrink-0">
                <Backpack className="w-6 h-6 stroke-[2.25]" />
              </div>
              <div className="min-w-0">
                <div className="flex items-center gap-2">
                  <span className="text-base font-black text-[#FFFFFF] group-hover:text-[#F97316] transition-colors">
                    Çantamı Kontrol Et
                  </span>
                  <span className="text-xs font-black px-2 py-0.5 rounded-full bg-[#000000] border border-neutral-800 text-[#F97316] tabular-nums">
                    %{bagProgress}
                  </span>
                </div>
                <p className="text-xs text-neutral-400 mt-0.5">
                  {checkedCount} / {safeBagList.length} temel malzeme hazırlandı
                </p>
              </div>
            </div>

            <ChevronRight className="w-5 h-5 text-neutral-500 group-hover:text-[#F97316] shrink-0 transition-transform group-hover:translate-x-0.5" />
          </div>

          {/* Mini İlerleme Çubuğu */}
          <div className="w-full h-2 bg-[#000000] rounded-full overflow-hidden border border-neutral-900 mt-3">
            <div
              className="h-full bg-[#F97316] transition-all duration-300 rounded-full"
              style={{ width: `${bagProgress}%` }}
            />
          </div>
        </button>

        {/* Hane Bilgilerini Güncelle Butonu */}
        <button
          type="button"
          onClick={onEditProfile}
          className="w-full min-h-[52px] px-4 rounded-2xl bg-[#000000] border border-neutral-800 hover:border-neutral-600 active:bg-[#121212] text-neutral-200 font-bold text-sm inline-flex items-center justify-center gap-2 transition-colors"
        >
          <SlidersHorizontal className="w-4 h-4 text-[#F97316]" />
          <span>Hane Bilgilerini Güncelle</span>
        </button>

        {/* Güvenlik Notu */}
        <div className="flex items-center justify-center gap-1.5 text-[11px] text-neutral-500 pt-1">
          <ShieldCheck className="w-3.5 h-3.5 text-neutral-600" />
          <span>Tüm hesaplamalar cihazınızda çevrimdışı saklanır</span>
        </div>
      </section>
    </div>
  );
}