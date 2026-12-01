import { useState } from 'react';
import {
  Activity,
  Radio,
  HeartPulse,
  PhoneCall,
  AlertTriangle,
} from 'lucide-react';

const GUIDE_CATEGORIES = [
  {
    id: 'deprem-ani',
    label: 'Deprem Anı',
    icon: Activity,
    items: [
      {
        title: 'ÇÖK - KAPAN - TUTUN',
        instruction:
          'Sağlam bir masa veya koltuk yanına diz çök, başını ve enseni koru, sarsıntı bitene kadar sabit kal.',
      },
      {
        title: 'ASANSÖR VE MERDİVENLERİ KULLANMA',
        instruction:
          'Sarsıntı sırasında binadan koşarak çıkmaya çalışma; balkon ve pencerelerden uzak dur.',
      },
      {
        title: 'MUTFAK VE DEVRILEBİLECEK EŞYALARDAN UZAKLAŞ',
        instruction:
          'Sabitlenmemiş dolap, beyaz eşya ve cam yüzeylerin yanından hemen çekil.',
      },
      {
        title: 'SARSINTI DURUNCA VANALARI KAPAT',
        instruction:
          'Doğalgaz, su ve elektrik şalterini kapat; sadece acil durum çantanı alıp binayı terk et.',
      },
      {
        title: 'DIŞARIDAYSAN AÇIK ALANA GEÇ',
        instruction:
          'Binalardan, elektrik direklerinden, reklam panolarından ve deniz kıyısından uzaklaş.',
      },
    ],
  },
  {
    id: 'enkaz-altinda',
    label: 'Enkaz Altında',
    icon: Radio,
    items: [
      {
        title: 'ENERJİNİ KORU, GEREKSİZ BAĞIRMA',
        instruction:
          'Toz yutmamak ve oksijen tüketmemek için yalnızca dışarıdan ses duyduğunda bağır.',
      },
      {
        title: 'DÜDÜK VEYA SERT CİSİMLE RİTMİK SES ÇIKAR',
        instruction:
          'Boru, duvar veya metal bir yüzeye 3 kısa vuruşluk aralıklarla vurarak yerini belli et.',
      },
      {
        title: 'AĞIZ VE BURNUNU KIYAFETİNLE KAPAT',
        instruction:
          'Yoğun tozu solumamak için tişört, mendil veya bez parçasıyla solunum yolunu filtrele.',
      },
      {
        title: 'KIBRİT VEYA ÇAKMAK YAKMA',
        instruction:
          'Gaz sızıntısı patlamaya yol açabilir; ışık için yalnızca telefon ekranını veya el fenerini kullan.',
      },
      {
        title: 'TELEFON ŞARJINI TASARRUFLU KULLAN',
        instruction:
          'Ekran parlaklığını en düşüğe al, uçak modunu aç ve sadece acil sinyal veya arama için kullan.',
      },
    ],
  },
  {
    id: 'ilk-yardim',
    label: 'Temel İlk Yardım',
    icon: HeartPulse,
    items: [
      {
        title: 'KANAMAYA DOĞRUDAN BASKI UYGULA',
        instruction:
          'Temiz bir bez veya gazlı bezle yaranın üzerine kesintisiz bastır; kanamalı uzvu kalp seviyesinin üstüne kaldır.',
      },
      {
        title: 'YARALIYI ZORUNLU OLMADIKÇA HAREKET ETTİRME',
        instruction:
          'Boyun ve omurga kırığı şüphesinde yaralıyı yerinden oynatma; hayati tehlike varsa baş-boyun eksenini bozmadan çek.',
      },
      {
        title: 'SOLUNUM YOLUNU KONTROL ET',
        instruction:
          'Bilinci kapalı kişinin ağzındaki yabancı cisimleri temizle, başını hafifçe geriye yatırarak nefes almasını sağla.',
      },
      {
        title: 'VÜCUT ISISINI KORU (ŞOK ÖNLEMİ)',
        instruction:
          'Yaralının üzerini termal battaniye veya montla ört; bilinci tam açık değilse su veya yiyecek verme.',
      },
    ],
  },
];

export default function Guides() {
  const [activeCategoryId, setActiveCategoryId] = useState('deprem-ani');

  const activeCategory =
    GUIDE_CATEGORIES.find((cat) => cat.id === activeCategoryId) ||
    GUIDE_CATEGORIES[0];

  return (
    <div className="space-y-4">
      {/* Üst Kategori Sekmeleri (Pill Buttons) */}
      <div
        role="tablist"
        aria-label="Afet Rehberi Kategorileri"
        className="flex gap-2 overflow-x-auto pb-1 no-scrollbar"
      >
        {GUIDE_CATEGORIES.map(({ id, label, icon: Icon }) => {
          const isSelected = activeCategoryId === id;

          return (
            <button
              key={id}
              type="button"
              role="tab"
              aria-selected={isSelected}
              onClick={() => setActiveCategoryId(id)}
              className={`inline-flex items-center justify-center gap-1.5 px-3.5 py-2.5 rounded-full text-xs font-bold whitespace-nowrap transition-colors shrink-0 border ${
                isSelected
                  ? 'bg-[#F97316] text-[#000000] border-[#F97316]'
                  : 'bg-[#121212] text-neutral-300 border-neutral-800 hover:border-neutral-700'
              }`}
            >
              <Icon className="w-4 h-4 stroke-[2.25]" />
              <span>{label}</span>
            </button>
          );
        })}
      </div>

      {/* Seçili Kategorinin Aksiyon Kartları */}
      <section aria-label={activeCategory.label} className="space-y-3">
        {activeCategory.items.map((item, index) => (
          <article
            key={item.title}
            className="bg-[#121212] border-y border-r border-neutral-900 border-l-4 border-l-[#F97316] rounded-r-xl rounded-l-sm p-4"
          >
            <div className="flex items-start gap-2.5">
              <span className="inline-flex items-center justify-center w-6 h-6 rounded-md bg-[#000000] border border-neutral-800 text-xs font-extrabold text-[#F97316] shrink-0 mt-0.5">
                {index + 1}
              </span>
              <div className="space-y-1">
                <h2 className="text-base sm:text-lg font-extrabold text-[#FFFFFF] leading-snug tracking-tight">
                  {item.title}
                </h2>
                <p className="text-sm sm:text-base font-medium text-neutral-200 leading-snug">
                  {item.instruction}
                </p>
              </div>
            </div>
          </article>
        ))}
      </section>

      {/* Tek Dokunuşla 112 Acil Çağrı Kartı */}
      <section
        aria-label="Acil Çağrı"
        className="pt-2"
      >
        <a
          href="tel:112"
          className="flex items-center justify-between gap-4 w-full bg-[#F97316] active:bg-orange-600 text-[#000000] rounded-2xl p-4 shadow-lg transition-transform active:scale-[0.99]"
        >
          <div className="flex items-center gap-3.5 min-w-0">
            <div className="w-12 h-12 rounded-xl bg-[#000000] text-[#F97316] flex items-center justify-center shrink-0">
              <PhoneCall className="w-6 h-6 stroke-[2.5]" />
            </div>
            <div className="min-w-0">
              <div className="flex items-center gap-1.5">
                <AlertTriangle className="w-4 h-4 stroke-[2.5] shrink-0" />
                <span className="text-lg font-black tracking-tight leading-none">
                  112 ACİL ÇAĞRI
                </span>
              </div>
              <p className="text-xs font-bold text-black/80 mt-1 leading-tight">
                Tek dokunuşla ara • Şebeke yoksa bile acil arama dener
              </p>
            </div>
          </div>

          <span className="px-3 py-1.5 rounded-lg bg-[#000000] text-[#FFFFFF] text-xs font-extrabold tracking-wide shrink-0">
            ARA
          </span>
        </a>
      </section>
    </div>
  );
}