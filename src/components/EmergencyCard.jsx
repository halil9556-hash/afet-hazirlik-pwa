import { useState } from 'react';
import {
  MapPin,
  PhoneCall,
  Users,
  Plus,
  Trash2,
  Edit3,
  Download,
  Copy,
  CheckCircle2,
  ShieldAlert,
  HeartPulse,
  Check,
} from 'lucide-react';
import { useLocalStorage } from '../hooks/useLocalStorage';
import { DEFAULT_EMERGENCY_CARD } from '../data/defaultItems';
import { exportEmergencyCardAsPNG } from '../utils/cardExporter';

const BLOOD_GROUPS = ['A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', '0+', '0-'];

export default function EmergencyCard({ household }) {
  const [cardData, setCardData] = useLocalStorage(
    'emergencyCard',
    DEFAULT_EMERGENCY_CARD
  );

  
  const [isEditing, setIsEditing] = useState(
    () => !Boolean(cardData?.primaryMeetingPoint?.trim())
  );

  
  const [downloadSuccess, setDownloadSuccess] = useState(false);
  const [copySuccess, setCopySuccess] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  
  const [memberName, setMemberName] = useState('');
  const [memberBlood, setMemberBlood] = useState('A+');
  const [memberNote, setMemberNote] = useState('');

  const safeCard = {
    ...DEFAULT_EMERGENCY_CARD,
    ...cardData,
    familyMembers: Array.isArray(cardData?.familyMembers)
      ? cardData.familyMembers
      : [],
  };

  const updateCardField = (field, value) => {
    setCardData((prev) => ({
      ...DEFAULT_EMERGENCY_CARD,
      ...prev,
      [field]: value,
    }));
  };

  const handleAddMember = (e) => {
    e.preventDefault();
    const cleanName = memberName.trim();
    if (!cleanName) return;

    const newMember = {
      id: `member-${Date.now()}`,
      name: cleanName,
      bloodType: memberBlood,
      medicalNote: memberNote.trim(),
    };

    updateCardField('familyMembers', [...safeCard.familyMembers, newMember]);
    setMemberName('');
    setMemberBlood('A+');
    setMemberNote('');
  };

  const handleRemoveMember = (id) => {
    updateCardField(
      'familyMembers',
      safeCard.familyMembers.filter((m) => m.id !== id)
    );
  };

  const handleDownloadPNG = () => {
    setErrorMsg('');
    try {
      exportEmergencyCardAsPNG(safeCard, household);
      setDownloadSuccess(true);
      setTimeout(() => setDownloadSuccess(false), 4000);
    } catch (err) {
      setErrorMsg(err?.message || 'Görsel oluşturulurken bir hata oluştu.');
    }
  };

  const handleCopyText = async () => {
    const membersText =
      safeCard.familyMembers.length > 0
        ? safeCard.familyMembers
            .map(
              (m, idx) =>
                `${idx + 1}. ${m.name} (${m.bloodType || 'Kan Grubu Belirtilmedi'})${
                  m.medicalNote ? ` - Not: ${m.medicalNote}` : ''
                }`
            )
            .join('\n')
        : '• Henüz aile bireyi eklenmedi';

    const formattedText = [
      '🚨 ACİL DURUM AİLE BULUŞMA KARTI 🚨',
      '',
      `📍 1. Buluşma Noktası: ${safeCard.primaryMeetingPoint || 'Belirtilmedi'}`,
      `📍 2. Yedek Nokta: ${safeCard.secondaryMeetingPoint || 'Belirtilmedi'}`,
      `📞 Şehir Dışı İletişim: ${safeCard.outOfCityContactName || 'Belirtilmedi'} (${
        safeCard.outOfCityContactPhone || 'Tel Yok'
      })`,
      '',
      '👨‍👩‍👧‍👦 AİLE BİREYLERİ:',
      membersText,
      '',
      'İnternet ve GSM kesintisinde bu noktada buluşulacaktır.',
    ].join('\n');

    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        await navigator.clipboard.writeText(formattedText);
      } else {
        const textArea = document.createElement('textarea');
        textArea.value = formattedText;
        document.body.appendChild(textArea);
        textArea.select();
        document.execCommand('copy');
        document.body.removeChild(textArea);
      }
      setCopySuccess(true);
      setTimeout(() => setCopySuccess(false), 3000);
    } catch {
      setErrorMsg('Metin panoya kopyalanamadı.');
    }
  };

  return (
    <div className="space-y-4">
      {/* Üst Bildirim Banner'ı */}
      {downloadSuccess && (
        <div
          role="status"
          className="bg-emerald-950/90 border border-emerald-600 text-emerald-200 rounded-2xl p-3.5 flex items-center gap-2.5 text-xs font-extrabold"
        >
          <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0" />
          <span>Görsel galerinize indirildi! (acil-durum-bulusma-karti.png)</span>
        </div>
      )}

      {errorMsg && (
        <div
          role="alert"
          className="bg-red-950 border border-red-700 text-red-200 rounded-2xl p-3.5 text-xs font-bold"
        >
          {errorMsg}
        </div>
      )}

      {/* 1. ÖNİZLEME MODU: DİJİTAL ACİL DURUM KARTI */}
      {!isEditing ? (
        <section
          aria-label="Dijital Acil Durum Kartı"
          className="bg-[#121212] border-2 border-[#F97316] rounded-2xl overflow-hidden shadow-[0_0_25px_rgba(249,115,22,0.12)]"
        >
          {/* Kart Üst Başlık Şeridi */}
          <div className="bg-[#F97316] px-4 py-3 flex items-center justify-between gap-2">
            <div className="flex items-center gap-2 min-w-0">
              <ShieldAlert className="w-5 h-5 text-[#000000] stroke-[2.5] shrink-0" />
              <h2 className="text-xs sm:text-sm font-black tracking-tight text-[#000000] uppercase truncate">
                Acil Durum Aile Buluşma Kartı
              </h2>
            </div>

            <button
              type="button"
              onClick={() => setIsEditing(true)}
              className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-[#000000] text-[#FFFFFF] text-xs font-bold hover:bg-neutral-900 shrink-0"
            >
              <Edit3 className="w-3.5 h-3.5 text-[#F97316]" />
              <span>Düzenle</span>
            </button>
          </div>

          {/* Kart İçeriği */}
          <div className="p-4 space-y-3.5">
            {/* 1. Buluşma Noktası */}
            <div className="bg-[#000000] border border-neutral-800 border-l-4 border-l-[#F97316] rounded-r-xl rounded-l-sm p-3">
              <span className="text-[10px] font-extrabold uppercase tracking-wider text-[#F97316] block">
                1. Buluşma Noktası (Mahalle / Toplanma Alanı)
              </span>
              <p className="text-sm sm:text-base font-extrabold text-[#FFFFFF] mt-1 leading-snug">
                {safeCard.primaryMeetingPoint || 'Belirtilmedi'}
              </p>
            </div>

            {/* 2. Yedek Buluşma Noktası */}
            <div className="bg-[#000000] border border-neutral-800 border-l-4 border-l-neutral-600 rounded-r-xl rounded-l-sm p-3">
              <span className="text-[10px] font-extrabold uppercase tracking-wider text-neutral-400 block">
                2. Yedek Buluşma Noktası (Uzak Nokta)
              </span>
              <p className="text-sm font-bold text-[#FFFFFF] mt-1 leading-snug">
                {safeCard.secondaryMeetingPoint || 'Belirtilmedi'}
              </p>
            </div>

            {/* Şehir Dışı Ortak İletişim Kişisi */}
            <div className="bg-[#000000] border border-neutral-800 rounded-xl p-3 flex items-center justify-between gap-3">
              <div className="min-w-0">
                <span className="text-[10px] font-extrabold uppercase tracking-wider text-[#F97316] block">
                  Şehir Dışı Ortak İletişim Kişisi
                </span>
                <p className="text-sm font-extrabold text-[#FFFFFF] mt-0.5 truncate">
                  {safeCard.outOfCityContactName || 'İsim Girilmedi'}
                </p>
                <p className="text-xs font-bold text-neutral-300 mt-0.5">
                  {safeCard.outOfCityContactPhone || 'Telefon Girilmedi'}
                </p>
              </div>

              {safeCard.outOfCityContactPhone && (
                <a
                  href={`tel:${safeCard.outOfCityContactPhone.replace(/\s+/g, '')}`}
                  aria-label="Şehir dışı kişiyi ara"
                  className="w-11 h-11 rounded-xl bg-[#F97316] text-[#000000] flex items-center justify-center shrink-0 active:scale-95"
                >
                  <PhoneCall className="w-5 h-5 stroke-[2.5]" />
                </a>
              )}
            </div>

            {/* Aile Bireyleri Listesi */}
            <div className="bg-[#000000] border border-neutral-800 rounded-xl p-3 space-y-2.5">
              <div className="flex items-center justify-between">
                <span className="text-[10px] font-extrabold uppercase tracking-wider text-[#F97316]">
                  Aile Bireyleri & Kan Grupları
                </span>
                <span className="text-[11px] font-bold text-neutral-500">
                  {safeCard.familyMembers.length} Kişi
                </span>
              </div>

              {safeCard.familyMembers.length === 0 ? (
                <p className="text-xs text-neutral-500 py-1">
                  Henüz aile bireyi eklenmedi. Düzenle butonundan ekleyebilirsiniz.
                </p>
              ) : (
                <div className="space-y-2">
                  {safeCard.familyMembers.map((member) => (
                    <div
                      key={member.id}
                      className="bg-[#121212] border border-neutral-900 rounded-xl p-2.5 flex items-start justify-between gap-2"
                    >
                      <div className="min-w-0">
                        <p className="text-sm font-extrabold text-[#FFFFFF] leading-tight">
                          {member.name}
                        </p>
                        {member.medicalNote && (
                          <p className="text-[11px] font-semibold text-orange-300 mt-1 flex items-center gap-1">
                            <HeartPulse className="w-3.5 h-3.5 text-[#F97316] shrink-0" />
                            <span>{member.medicalNote}</span>
                          </p>
                        )}
                      </div>

                      <span className="px-2.5 py-1 rounded-lg bg-red-950 border border-red-800 text-xs font-black text-red-300 shrink-0">
                        {member.bloodType}
                      </span>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Alt Sabit Uyarı Notu */}
            <p className="text-[11px] text-center font-semibold text-neutral-400 pt-1">
              İnternet ve GSM kesintisinde bu noktada buluşulacaktır.
            </p>
          </div>
        </section>
      ) : (
        /* 2. DÜZENLEME MODU: ANLIK KAYITLI FORM */
        <section
          aria-label="Acil Durum Kartı Düzenleme Formu"
          className="bg-[#121212] border border-neutral-800 rounded-2xl p-4 space-y-4"
        >
          <div className="flex items-center justify-between gap-2 border-b border-neutral-800 pb-3">
            <div>
              <span className="text-[11px] font-extrabold uppercase tracking-wider text-[#F97316]">
                Otomatik Kaydedilir
              </span>
              <h2 className="text-base font-black text-[#FFFFFF]">
                Buluşma ve Aile Bilgileri
              </h2>
            </div>

            {safeCard.primaryMeetingPoint?.trim() && (
              <button
                type="button"
                onClick={() => setIsEditing(false)}
                className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-[#F97316] text-[#000000] text-xs font-black"
              >
                <Check className="w-4 h-4 stroke-[2.5]" />
                <span>Kartı Gör</span>
              </button>
            )}
          </div>

          {/* Buluşma Noktaları */}
          <div className="space-y-3">
            <div>
              <label className="flex items-center gap-1.5 text-xs font-bold text-[#FFFFFF] mb-1.5">
                <MapPin className="w-4 h-4 text-[#F97316]" />
                <span>1. Buluşma Noktası (Mahalle / Toplanma Alanı) *</span>
              </label>
              <input
                type="text"
                placeholder="Örn: Cumhuriyet İlkokulu Bahçesi / Mahalle Parkı"
                value={safeCard.primaryMeetingPoint}
                onChange={(e) =>
                  updateCardField('primaryMeetingPoint', e.target.value)
                }
                className="w-full h-12 px-3.5 rounded-xl bg-[#000000] border border-neutral-800 focus:border-[#F97316] focus:outline-none text-sm text-white placeholder:text-neutral-600"
              />
            </div>

            <div>
              <label className="flex items-center gap-1.5 text-xs font-bold text-neutral-300 mb-1.5">
                <MapPin className="w-4 h-4 text-neutral-500" />
                <span>2. Yedek Buluşma Noktası (Uzak Nokta)</span>
              </label>
              <input
                type="text"
                placeholder="Örn: İlçe Stadyumu Otoparkı / Belediye Meydanı"
                value={safeCard.secondaryMeetingPoint}
                onChange={(e) =>
                  updateCardField('secondaryMeetingPoint', e.target.value)
                }
                className="w-full h-12 px-3.5 rounded-xl bg-[#000000] border border-neutral-800 focus:border-[#F97316] focus:outline-none text-sm text-white placeholder:text-neutral-600"
              />
            </div>
          </div>

          {/* Şehir Dışı Ortak İletişim Kişisi */}
          <div className="pt-2 border-t border-neutral-800 space-y-2.5">
            <label className="flex items-center gap-1.5 text-xs font-bold text-[#FFFFFF]">
              <PhoneCall className="w-4 h-4 text-[#F97316]" />
              <span>Şehir Dışı Ortak İletişim Kişisi</span>
            </label>
            <p className="text-[11px] text-neutral-400 leading-snug">
              Bölge içi hatlar kilitlendiğinde tüm aile bireylerinin SMS atacağı şehir dışı yakınınız.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              <input
                type="text"
                placeholder="Ad Soyad (Örn: Ahmet Yılmaz - Ankara)"
                value={safeCard.outOfCityContactName}
                onChange={(e) =>
                  updateCardField('outOfCityContactName', e.target.value)
                }
                className="w-full h-12 px-3.5 rounded-xl bg-[#000000] border border-neutral-800 focus:border-[#F97316] focus:outline-none text-sm text-white placeholder:text-neutral-600"
              />

              <input
                type="tel"
                placeholder="05XX XXX XX XX"
                value={safeCard.outOfCityContactPhone}
                onChange={(e) =>
                  updateCardField('outOfCityContactPhone', e.target.value)
                }
                className="w-full h-12 px-3.5 rounded-xl bg-[#000000] border border-neutral-800 focus:border-[#F97316] focus:outline-none text-sm text-white placeholder:text-neutral-600"
              />
            </div>
          </div>

          {/* Aile Bireyleri Ekle/Çıkar */}
          <div className="pt-2 border-t border-neutral-800 space-y-3">
            <div className="flex items-center justify-between">
              <span className="flex items-center gap-1.5 text-xs font-bold text-[#FFFFFF]">
                <Users className="w-4 h-4 text-[#F97316]" />
                <span>Aile Bireyleri ({safeCard.familyMembers.length})</span>
              </span>
            </div>

            {/* Kayıtlı Bireyler */}
            {safeCard.familyMembers.length > 0 && (
              <div className="space-y-2">
                {safeCard.familyMembers.map((m) => (
                  <div
                    key={m.id}
                    className="bg-[#000000] border border-neutral-800 rounded-xl p-3 flex items-center justify-between gap-2"
                  >
                    <div className="min-w-0">
                      <div className="flex items-center gap-2">
                        <span className="text-sm font-bold text-white truncate">
                          {m.name}
                        </span>
                        <span className="px-2 py-0.5 rounded bg-red-950 border border-red-800 text-[11px] font-black text-red-300 shrink-0">
                          {m.bloodType}
                        </span>
                      </div>
                      {m.medicalNote && (
                        <p className="text-[11px] text-orange-300 mt-0.5 truncate">
                          Not: {m.medicalNote}
                        </p>
                      )}
                    </div>

                    <button
                      type="button"
                      onClick={() => handleRemoveMember(m.id)}
                      aria-label={`${m.name} sil`}
                      className="p-2 rounded-lg text-neutral-500 hover:text-red-400 hover:bg-neutral-900 shrink-0"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                ))}
              </div>
            )}

            {/* Yeni Birey Ekleme Alt Formu */}
            <form
              onSubmit={handleAddMember}
              className="bg-[#000000] border border-neutral-800 rounded-xl p-3 space-y-2.5"
            >
              <div className="grid grid-cols-3 gap-2">
                <input
                  type="text"
                  placeholder="Birey Adı Soyadı"
                  value={memberName}
                  onChange={(e) => setMemberName(e.target.value)}
                  className="col-span-2 h-11 px-3 rounded-lg bg-[#121212] border border-neutral-800 focus:border-[#F97316] focus:outline-none text-xs font-semibold text-white placeholder:text-neutral-500"
                />

                <select
                  aria-label="Kan Grubu"
                  value={memberBlood}
                  onChange={(e) => setMemberBlood(e.target.value)}
                  className="h-11 px-2.5 rounded-lg bg-[#121212] border border-neutral-800 focus:border-[#F97316] focus:outline-none text-xs font-black text-red-400"
                >
                  {BLOOD_GROUPS.map((bg) => (
                    <option key={bg} value={bg}>
                      {bg}
                    </option>
                  ))}
                </select>
              </div>

              <div className="flex gap-2">
                <input
                  type="text"
                  placeholder="Kritik Sağlık / İlaç / Alerji Notu (Opsiyonel)"
                  value={memberNote}
                  onChange={(e) => setMemberNote(e.target.value)}
                  className="flex-1 h-11 px-3 rounded-lg bg-[#121212] border border-neutral-800 focus:border-[#F97316] focus:outline-none text-xs text-white placeholder:text-neutral-500"
                />

                <button
                  type="submit"
                  className="h-11 px-3.5 rounded-lg bg-[#F97316] text-[#000000] text-xs font-black inline-flex items-center gap-1 shrink-0 active:scale-95"
                >
                  <Plus className="w-4 h-4 stroke-[2.5]" />
                  <span>Ekle</span>
                </button>
              </div>
            </form>
          </div>

          {/* Kart Önizlemesine Geçiş Butonu */}
          <button
            type="button"
            onClick={() => setIsEditing(false)}
            className="w-full min-h-[48px] rounded-xl bg-neutral-900 border border-neutral-700 hover:border-[#F97316] text-xs font-extrabold text-[#FFFFFF] transition-colors"
          >
            Kaydet ve Kart Önizlemesini Göster
          </button>
        </section>
      )}

      {/* 3. ALT AKSİYON BUTONLARI */}
      <div className="space-y-2.5 pt-1">
        <button
          type="button"
          onClick={handleDownloadPNG}
          className="w-full min-h-[56px] px-4 rounded-2xl bg-[#F97316] active:bg-orange-600 text-[#000000] font-black text-sm sm:text-base inline-flex items-center justify-center gap-2 shadow-lg transition-transform active:scale-[0.99]"
        >
          <Download className="w-5 h-5 stroke-[2.5] shrink-0" />
          <span>Kartı PNG Olarak İndir (Kilit Ekranı İçin)</span>
        </button>

        <button
          type="button"
          onClick={handleCopyText}
          className="w-full min-h-[50px] px-4 rounded-2xl bg-[#121212] border border-neutral-800 hover:border-neutral-600 active:bg-neutral-900 text-[#FFFFFF] font-bold text-sm inline-flex items-center justify-center gap-2 transition-colors"
        >
          {copySuccess ? (
            <>
              <CheckCircle2 className="w-4 h-4 text-emerald-400" />
              <span className="text-emerald-400">Panoya Kopyalandı!</span>
            </>
          ) : (
            <>
              <Copy className="w-4 h-4 text-[#F97316]" />
              <span>Metin Olarak Kopyala</span>
            </>
          )}
        </button>
      </div>
    </div>
  );
}