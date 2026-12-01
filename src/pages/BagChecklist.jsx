import { useState, useEffect } from 'react';
import {
  Check,
  Plus,
  Trash2,
  AlertTriangle,
  Calendar,
  Droplets,
  HeartPulse,
  Flashlight,
  Briefcase,
  Sparkles,
  RotateCcw,
} from 'lucide-react';
import { useLocalStorage } from '../hooks/useLocalStorage';
import { DEFAULT_HOUSEHOLD } from '../data/defaultItems';

const CATEGORIES = [
  { id: 'Su & Gıda', icon: Droplets },
  { id: 'İlk Yardım & İlaç', icon: HeartPulse },
  { id: 'Aydınlatma & İletişim', icon: Flashlight },
  { id: 'Kişisel & Evrak', icon: Briefcase },
];

const INITIAL_CHECKLIST_TEMPLATES = [
  
  {
    id: 'su-icme',
    category: 'Su & Gıda',
    name: 'İçme Suyu (72 Saatlik)',
    perPerson: 9,
    unit: 'Litre',
    hasExpiry: true,
    checked: false,
    expiryDate: '',
  },
  {
    id: 'gida-konserve',
    category: 'Su & Gıda',
    name: 'Yüksek Kalorili Konserve Gıda',
    perPerson: 3,
    unit: 'Adet',
    hasExpiry: true,
    checked: false,
    expiryDate: '',
  },
  {
    id: 'gida-kuru',
    category: 'Su & Gıda',
    name: 'Kuru Meyve, Kuruyemiş & Enerji Barı',
    perPerson: 3,
    unit: 'Paket',
    hasExpiry: true,
    checked: false,
    expiryDate: '',
  },

  
  {
    id: 'saglik-ilkyardim',
    category: 'İlk Yardım & İlaç',
    name: 'Temel İlk Yardım Seti (Sargı bezi, antiseptik, yara bandı)',
    fixedQty: 1,
    unit: 'Set',
    hasExpiry: true,
    checked: false,
    expiryDate: '',
  },
  {
    id: 'saglik-maske',
    category: 'İlk Yardım & İlaç',
    name: 'Toz Maskesi (N95 / FFP2)',
    perPerson: 3,
    unit: 'Adet',
    hasExpiry: false,
    checked: false,
    expiryDate: '',
  },

  
  {
    id: 'guvenlik-duduk',
    category: 'Aydınlatma & İletişim',
    name: 'Yüksek Sesli Acil Durum Düdüğü',
    perPerson: 1,
    unit: 'Adet',
    hasExpiry: false,
    checked: false,
    expiryDate: '',
  },
  {
    id: 'guvenlik-fener',
    category: 'Aydınlatma & İletişim',
    name: 'El Feneri / Kafa Lambası + Yedek Pil',
    fixedQty: 1,
    unit: 'Set',
    hasExpiry: false,
    checked: false,
    expiryDate: '',
  },
  {
    id: 'guvenlik-powerbank',
    category: 'Aydınlatma & İletişim',
    name: 'Tam Dolu Powerbank (Min. 10.000 mAh) ve Kablo',
    fixedQty: 1,
    unit: 'Adet',
    hasExpiry: false,
    checked: false,
    expiryDate: '',
  },
  {
    id: 'guvenlik-radyo',
    category: 'Aydınlatma & İletişim',
    name: 'Pilli veya Dinamolu Taşınabilir Radyo',
    fixedQty: 1,
    unit: 'Adet',
    hasExpiry: false,
    checked: false,
    expiryDate: '',
  },

  
  {
    id: 'kisisel-termal',
    category: 'Kişisel & Evrak',
    name: 'Acil Durum Termal Battaniyesi',
    perPerson: 1,
    unit: 'Adet',
    hasExpiry: false,
    checked: false,
    expiryDate: '',
  },
  {
    id: 'kisisel-hijyen',
    category: 'Kişisel & Evrak',
    name: 'Islak Mendil, Dezenfektan ve Hijyen Paketi',
    perPerson: 1,
    unit: 'Paket',
    hasExpiry: true,
    checked: false,
    expiryDate: '',
  },
  {
    id: 'kisisel-kiyafet',
    category: 'Kişisel & Evrak',
    name: 'Yedek İç Çamaşırı, Çorap ve Yağmurluk',
    perPerson: 1,
    unit: 'Takım',
    hasExpiry: false,
    checked: false,
    expiryDate: '',
  },
  {
    id: 'kisisel-evrak',
    category: 'Kişisel & Evrak',
    name: 'Kimlik, Tapu, DASK Fotokopileri (Su geçirmez poşette) & Nakit',
    fixedQty: 1,
    unit: 'Dosya',
    hasExpiry: false,
    checked: false,
    expiryDate: '',
  },
];

function getExpiryStatus(expiryDateStr) {
  if (!expiryDateStr) return null;

  const today = new Date();
  today.setHours(0, 0, 0, 0);

  const expDate = new Date(expiryDateStr);
  expDate.setHours(0, 0, 0, 0);

  const diffDays = Math.ceil((expDate - today) / (1000 * 60 * 60 * 24));

  if (diffDays < 0) {
    return {
      isUrgent: true,
      label: `SKT Geçti (${Math.abs(diffDays)} gün)`,
    };
  }

  if (diffDays <= 30) {
    return {
      isUrgent: true,
      label: diffDays === 0 ? 'Bugün Doluyor!' : `Son ${diffDays} Gün!`,
    };
  }

  return {
    isUrgent: false,
    label: `${diffDays} gün kaldı`,
  };
}

export default function BagChecklist({ household: propHousehold }) {
  const [storedHousehold] = useLocalStorage('household', DEFAULT_HOUSEHOLD);
  const profile = propHousehold || storedHousehold || DEFAULT_HOUSEHOLD;

  const adults = Number(profile.adults) || 0;
  const children = Number(profile.children) || 0;
  const elderly = Number(profile.elderly) || 0;
  const pets = Number(profile.pets) || 0;
  const hasChronicMeds = Boolean(profile.chronicMeds);
  const totalPeople = Math.max(1, adults + children + elderly);

  
  const [items, setItems] = useLocalStorage('bagItems', []);

  
  const [isAdding, setIsAdding] = useState(false);
  const [newName, setNewName] = useState('');
  const [newCategory, setNewCategory] = useState('Su & Gıda');
  const [newQuantity, setNewQuantity] = useState('1 Adet');
  const [newHasExpiry, setNewHasExpiry] = useState(false);

  useEffect(() => {
    setItems((prevItems) => {
      const existingMap = new Map(
        (Array.isArray(prevItems) ? prevItems : []).map((item) => [item.id, item])
      );

      const dynamicPriorityItems = [];

      if (hasChronicMeds) {
        dynamicPriorityItems.push({
          id: 'auto-kronik-ilac',
          category: 'İlk Yardım & İlaç',
          name: '7 Günlük Yedek İlaç ve Reçete Fotokopisi',
          fixedQty: 1,
          unit: 'Kutu / Set',
          hasExpiry: true,
          isPriority: true,
          priorityTag: 'Kronik İlaç İhtiyacı',
        });
      }

      if (children > 0) {
        dynamicPriorityItems.push({
          id: 'auto-bebek-bakim',
          category: 'Kişisel & Evrak',
          name: 'Bebek Bezi ve Maması (72 Saatlik Stok)',
          customQty: children * 3,
          unit: 'Günlük Set',
          hasExpiry: true,
          isPriority: true,
          priorityTag: `${children} Çocuk / Bebek`,
        });
      }

      if (pets > 0) {
        dynamicPriorityItems.push({
          id: 'auto-evcil-hayvan',
          category: 'Su & Gıda',
          name: 'Evcil Hayvan Maması ve Suyu (+2L Su Dahil)',
          customQty: pets * 3,
          unit: 'Günlük Paket',
          hasExpiry: true,
          isPriority: true,
          priorityTag: `${pets} Evcil Hayvan`,
        });
      }

      const mergedList = [];

      
      dynamicPriorityItems.forEach((tmpl) => {
        const old = existingMap.get(tmpl.id);
        const qty = tmpl.customQty ?? tmpl.fixedQty ?? 1;
        mergedList.push({
          ...tmpl,
          quantityLabel: `${qty} ${tmpl.unit}`,
          checked: old ? old.checked : false,
          expiryDate: old ? old.expiryDate : '',
        });
      });

      
      INITIAL_CHECKLIST_TEMPLATES.forEach((tmpl) => {
        const old = existingMap.get(tmpl.id);
        const computedQty = tmpl.perPerson
          ? tmpl.perPerson * totalPeople
          : tmpl.fixedQty || 1;

        mergedList.push({
          ...tmpl,
          quantityLabel: `${computedQty} ${tmpl.unit}`,
          checked: old ? old.checked : false,
          expiryDate: old ? old.expiryDate : '',
        });
      });

      
      if (Array.isArray(prevItems)) {
        prevItems.forEach((item) => {
          if (item.isCustom) {
            mergedList.push(item);
          }
        });
      }

      return mergedList;
    });
  }, [totalPeople, children, pets, hasChronicMeds, setItems]);

  const toggleItem = (id) => {
    setItems((prev) =>
      prev.map((item) =>
        item.id === id ? { ...item, checked: !item.checked } : item
      )
    );
  };

  const updateExpiryDate = (id, dateValue) => {
    setItems((prev) =>
      prev.map((item) =>
        item.id === id ? { ...item, expiryDate: dateValue } : item
      )
    );
  };

  const deleteCustomItem = (id) => {
    setItems((prev) => prev.filter((item) => item.id !== id));
  };

  const handleAddCustomItem = (e) => {
    e.preventDefault();
    const trimmedName = newName.trim();
    if (!trimmedName) return;

    const isExpiryCategory =
      newCategory === 'Su & Gıda' || newCategory === 'İlk Yardım & İlaç';

    const customItem = {
      id: `custom-${Date.now()}`,
      category: newCategory,
      name: trimmedName,
      quantityLabel: newQuantity.trim() || '1 Adet',
      hasExpiry: newHasExpiry || isExpiryCategory,
      checked: false,
      expiryDate: '',
      isCustom: true,
    };

    setItems((prev) => [...prev, customItem]);
    setNewName('');
    setNewQuantity('1 Adet');
    setNewHasExpiry(false);
    setIsAdding(false);
  };

  const handleResetChecks = () => {
    setItems((prev) => prev.map((item) => ({ ...item, checked: false })));
  };

  const safeItems = Array.isArray(items) ? items : [];
  const totalCount = safeItems.length;
  const readyCount = safeItems.filter((i) => i.checked).length;
  const progressPercent =
    totalCount > 0 ? Math.round((readyCount / totalCount) * 100) : 0;

  const urgentExpiryCount = safeItems.filter(
    (i) => getExpiryStatus(i.expiryDate)?.isUrgent
  ).length;

  const priorityItems = safeItems.filter((i) => i.isPriority);

  const renderItemCard = (item) => {
    const expiryStatus = item.hasExpiry
      ? getExpiryStatus(item.expiryDate)
      : null;

    const showExpiryPicker =
      item.hasExpiry ||
      item.category === 'Su & Gıda' ||
      item.category === 'İlk Yardım & İlaç';

    return (
      <div
        key={item.id}
        className={`bg-[#121212] border rounded-2xl p-3.5 transition-colors ${
          expiryStatus?.isUrgent
            ? 'border-red-500/80'
            : item.checked
              ? 'border-neutral-900 opacity-75'
              : item.isPriority
                ? 'border-[#F97316]/60'
                : 'border-neutral-900'
        }`}
      >
        <div className="flex items-start gap-3">
          {/* Büyük Dokunmatik Onay Kutusu */}
          <button
            type="button"
            role="checkbox"
            aria-checked={item.checked}
            aria-label={`${item.name} hazırlandı olarak işaretle`}
            onClick={() => toggleItem(item.id)}
            className={`w-11 h-11 rounded-xl border-2 flex items-center justify-center shrink-0 transition-all active:scale-95 ${
              item.checked
                ? 'bg-[#F97316] border-[#F97316] text-[#000000]'
                : 'bg-[#000000] border-neutral-700 hover:border-[#F97316] text-transparent'
            }`}
          >
            <Check className="w-6 h-6 stroke-[3]" />
          </button>

          {/* Madde Bilgileri */}
          <div className="flex-1 min-w-0">
            <div className="flex items-start justify-between gap-2">
              <button
                type="button"
                onClick={() => toggleItem(item.id)}
                className="text-left flex-1 min-w-0"
              >
                {item.isPriority && (
                  <span className="inline-flex items-center gap-1 text-[10px] font-black uppercase tracking-wider px-2 py-0.5 rounded-full bg-[#F97316]/15 text-[#F97316] border border-[#F97316]/30 mb-1">
                    <Sparkles className="w-3 h-3" />
                    {item.priorityTag}
                  </span>
                )}

                <h4
                  className={`text-sm font-bold leading-snug ${
                    item.checked
                      ? 'line-through text-neutral-500'
                      : 'text-[#FFFFFF]'
                  }`}
                >
                  {item.name}
                </h4>
              </button>

              {item.isCustom && (
                <button
                  type="button"
                  onClick={() => deleteCustomItem(item.id)}
                  aria-label="Özel maddeyi sil"
                  className="p-2 -mr-1 -mt-1 text-neutral-500 hover:text-red-400 rounded-lg"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              )}
            </div>

            {/* Miktar Rozeti ve SKT Seçici */}
            <div className="flex flex-wrap items-center gap-2 mt-2">
              <span className="inline-flex items-center px-2.5 py-1 rounded-lg bg-[#000000] border border-neutral-800 text-xs font-extrabold text-[#F97316] tabular-nums">
                {item.quantityLabel}
              </span>

              {showExpiryPicker && (
                <label className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-[#000000] border border-neutral-800 text-[11px] font-semibold text-neutral-300 cursor-pointer hover:border-neutral-600">
                  <Calendar className="w-3.5 h-3.5 text-[#F97316] shrink-0" />
                  <span className="text-neutral-400">SKT:</span>
                  <input
                    type="date"
                    value={item.expiryDate || ''}
                    onChange={(e) => updateExpiryDate(item.id, e.target.value)}
                    className="bg-transparent text-white text-[11px] font-bold focus:outline-none [color-scheme:dark] max-w-[112px]"
                  />
                </label>
              )}

              {expiryStatus?.isUrgent && (
                <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-red-950 border border-red-700 text-[11px] font-black text-red-300">
                  <AlertTriangle className="w-3.5 h-3.5 text-red-400 shrink-0" />
                  {expiryStatus.label}
                </span>
              )}
            </div>
          </div>
        </div>
      </div>
    );
  };

  return (
    <div className="space-y-5">
      {/* 1. ÜST İLERLEME ÇUBUĞU VE SAYAÇ */}
      <section
        aria-label="Çanta Hazırlık Durumu"
        className="bg-[#121212] border border-neutral-900 rounded-2xl p-4 space-y-3"
      >
        <div className="flex items-center justify-between gap-2">
          <div>
            <span className="text-[11px] font-extrabold uppercase tracking-wider text-[#F97316]">
              Akıllı Acil Durum Çantası
            </span>
            <h2 className="text-lg font-black text-[#FFFFFF] tracking-tight">
              {readyCount} / {totalCount} Malzeme Hazır
            </h2>
          </div>

          <div className="text-right">
            <span className="text-2xl font-black text-[#F97316] tabular-nums">
              %{progressPercent}
            </span>
            <span className="block text-[10px] font-bold text-neutral-400">
              {totalPeople} Kişilik Hesap
            </span>
          </div>
        </div>

        {/* Turuncu İlerleme Çubuğu */}
        <div className="w-full h-3 bg-[#000000] rounded-full overflow-hidden border border-neutral-900">
          <div
            className="h-full bg-[#F97316] transition-all duration-300 ease-out rounded-full"
            style={{ width: `${progressPercent}%` }}
          />
        </div>

        {/* SKT Uyarısı veya Sıfırlama Kısayolu */}
        <div className="flex items-center justify-between gap-2 pt-0.5">
          {urgentExpiryCount > 0 ? (
            <span className="inline-flex items-center gap-1.5 text-xs font-bold text-red-400">
              <AlertTriangle className="w-4 h-4 shrink-0" />
              {urgentExpiryCount} ürünün SKT süresi yaklaştı / doldu
            </span>
          ) : (
            <span className="text-xs text-neutral-400">
              Gıda ve ilaçların SKT tarihlerini düzenli güncelleyin
            </span>
          )}

          {readyCount > 0 && (
            <button
              type="button"
              onClick={handleResetChecks}
              className="inline-flex items-center gap-1 text-[11px] font-bold text-neutral-400 hover:text-white shrink-0"
            >
              <RotateCcw className="w-3 h-3" />
              Sıfırla
            </button>
          )}
        </div>
      </section>

      {/* Özel Madde Ekleme Butonu / Formu */}
      {!isAdding ? (
        <button
          type="button"
          onClick={() => setIsAdding(true)}
          className="w-full min-h-[48px] px-4 rounded-2xl bg-[#121212] border border-dashed border-neutral-700 hover:border-[#F97316] text-sm font-bold text-[#F97316] inline-flex items-center justify-center gap-2 transition-colors"
        >
          <Plus className="w-5 h-5 stroke-[2.5]" />
          <span>Çantaya Özel Malzeme Ekle</span>
        </button>
      ) : (
        <form
          onSubmit={handleAddCustomItem}
          className="bg-[#121212] border border-[#F97316] rounded-2xl p-4 space-y-3"
        >
          <h3 className="text-sm font-black text-[#FFFFFF]">
            Yeni Özel Malzeme Ekle
          </h3>

          <div className="space-y-2.5">
            <input
              type="text"
              required
              placeholder="Malzeme adı (örn: Yedek Gözlük, Çakmak)"
              value={newName}
              onChange={(e) => setNewName(e.target.value)}
              className="w-full h-11 px-3.5 rounded-xl bg-[#000000] border border-neutral-800 focus:border-[#F97316] focus:outline-none text-sm text-white placeholder:text-neutral-500"
            />

            <div className="grid grid-cols-2 gap-2.5">
              <select
                value={newCategory}
                onChange={(e) => setNewCategory(e.target.value)}
                className="h-11 px-3 rounded-xl bg-[#000000] border border-neutral-800 focus:border-[#F97316] focus:outline-none text-xs font-bold text-white"
              >
                {CATEGORIES.map((cat) => (
                  <option key={cat.id} value={cat.id}>
                    {cat.id}
                  </option>
                ))}
              </select>

              <input
                type="text"
                placeholder="Miktar (örn: 2 Adet)"
                value={newQuantity}
                onChange={(e) => setNewQuantity(e.target.value)}
                className="h-11 px-3.5 rounded-xl bg-[#000000] border border-neutral-800 focus:border-[#F97316] focus:outline-none text-xs font-bold text-white placeholder:text-neutral-500"
              />
            </div>

            <label className="flex items-center gap-2 text-xs font-semibold text-neutral-300 cursor-pointer pt-1">
              <input
                type="checkbox"
                checked={newHasExpiry}
                onChange={(e) => setNewHasExpiry(e.target.checked)}
                className="w-4 h-4 accent-[#F97316]"
              />
              <span>Son Kullanma Tarihi (SKT) takibi ekle</span>
            </label>
          </div>

          <div className="flex items-center gap-2 pt-1">
            <button
              type="button"
              onClick={() => setIsAdding(false)}
              className="flex-1 h-11 rounded-xl bg-[#000000] border border-neutral-800 text-xs font-bold text-neutral-300"
            >
              Vazgeç
            </button>
            <button
              type="submit"
              className="flex-1 h-11 rounded-xl bg-[#F97316] text-[#000000] text-xs font-black"
            >
              Listeye Ekle
            </button>
          </div>
        </form>
      )}

      {/* 2. HANEYE ÖZEL ÖNCELİKLİ MADDELER (Varsa En Üstte) */}
      {priorityItems.length > 0 && (
        <section aria-label="Haneye Özel Öncelikli Malzemeler" className="space-y-2.5">
          <div className="flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-wider text-[#F97316]">
            <Sparkles className="w-4 h-4" />
            <h3>Hanenize Özel Öncelikli Malzemeler</h3>
          </div>
          <div className="space-y-2.5">
            {priorityItems.map((item) => renderItemCard(item))}
          </div>
        </section>
      )}

      {/* 3. KATEGORİLERE GÖRE GRUPLANMIŞ MALZEMELER */}
      {CATEGORIES.map(({ id: categoryName, icon: CategoryIcon }) => {
        const categoryItems = safeItems.filter(
          (item) => item.category === categoryName && !item.isPriority
        );

        if (categoryItems.length === 0) return null;

        const catReady = categoryItems.filter((i) => i.checked).length;

        return (
          <section
            key={categoryName}
            aria-label={categoryName}
            className="space-y-2.5"
          >
            <div className="flex items-center justify-between pt-1">
              <div className="flex items-center gap-2">
                <CategoryIcon className="w-4 h-4 text-[#F97316]" />
                <h3 className="text-xs font-extrabold uppercase tracking-wider text-neutral-300">
                  {categoryName}
                </h3>
              </div>
              <span className="text-[11px] font-bold text-neutral-500 tabular-nums">
                {catReady}/{categoryItems.length}
              </span>
            </div>

            <div className="space-y-2.5">
              {categoryItems.map((item) => renderItemCard(item))}
            </div>
          </section>
        );
      })}
    </div>
  );
}