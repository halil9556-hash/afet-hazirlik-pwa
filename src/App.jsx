import { useState, useRef } from 'react';
import {
  Shield,
  SlidersHorizontal,
  Download,
  Upload,
  DatabaseBackup,
  CheckCircle2,
  AlertTriangle,
} from 'lucide-react';
import {
  useLocalStorage,
  exportStorageToJson,
  importStorageFromJson,
} from './hooks/useLocalStorage';
import Navbar from './components/Navbar';
import OfflineBadge from './components/OfflineBadge';
import EmergencyCard from './components/EmergencyCard';
import Wizard from './pages/Wizard';
import Dashboard from './pages/Dashboard';
import BagChecklist from './pages/BagChecklist';
import Guides from './pages/Guides';

export default function App() {
  const [household, setHousehold] = useLocalStorage('household', null);
  const [activeTab, setActiveTab] = useState('planim');
  const [isEditingProfile, setIsEditingProfile] = useState(false);

  
  const [backupStatus, setBackupStatus] = useState(null); 
  const fileInputRef = useRef(null);

  const isProfileReady = Boolean(household) && !isEditingProfile;

  const handleSaveHousehold = (newProfile) => {
    setHousehold(newProfile);
    setIsEditingProfile(false);
    setActiveTab('planim');
  };

  const handleExportBackup = () => {
    setBackupStatus(null);
    try {
      exportStorageToJson();
      setBackupStatus({
        type: 'success',
        text: 'Tüm verileriniz JSON yedek dosyası olarak indirildi.',
      });
      setTimeout(() => setBackupStatus(null), 4000);
    } catch (error) {
      setBackupStatus({
        type: 'error',
        text: error?.message || 'Yedek dosyası oluşturulamadı.',
      });
    }
  };

  const handleImportFileChange = async (event) => {
    const selectedFile = event.target.files?.[0];
    if (!selectedFile) return;

    setBackupStatus(null);
    try {
      await importStorageFromJson(selectedFile);
      setBackupStatus({
        type: 'success',
        text: 'Yedek başarıyla geri yüklendi! Tüm plan ve kart verileriniz güncellendi.',
      });
      setTimeout(() => setBackupStatus(null), 4500);
    } catch (error) {
      setBackupStatus({
        type: 'error',
        text: error?.message || 'Yedek dosyası içe aktarılamadı.',
      });
    } finally {
      
      event.target.value = '';
    }
  };

  return (
    <div className="min-h-screen bg-[#000000] text-[#FFFFFF]">
      <div className="min-h-screen max-w-md mx-auto bg-[#000000] border-x border-neutral-900 flex flex-col relative">
        {/* Sabit Üst Başlık */}
        <header className="sticky top-0 z-20 bg-[#000000]/95 backdrop-blur-sm border-b border-neutral-900 px-4 py-3.5 flex items-center justify-between gap-3">
          <div className="flex items-center gap-2.5 min-w-0">
            <Shield className="w-6 h-6 text-[#F97316] shrink-0 stroke-[2.2]" />
            <h1 className="font-bold text-base tracking-tight text-[#FFFFFF] truncate">
              Afet Hazırlık
            </h1>
          </div>

          <OfflineBadge />
        </header>

        {/* Ana İçerik Alanı */}
        <main className={`flex-1 px-4 pt-4 ${isProfileReady ? 'pb-24' : 'pb-8'}`}>
          {!isProfileReady ? (
            <Wizard
              initialData={household}
              onComplete={handleSaveHousehold}
              onCancel={household ? () => setIsEditingProfile(false) : null}
            />
          ) : (
            <>
              {activeTab === 'planim' && (
                <Dashboard
                  household={household}
                  onEditProfile={() => setIsEditingProfile(true)}
                  onNavigateBag={() => setActiveTab('cantam')}
                />
              )}

              {activeTab === 'cantam' && <BagChecklist household={household} />}

              {activeTab === 'kartim' && (
                <div className="space-y-4">
                  {/* Dijital Acil Durum Kartı */}
                  <EmergencyCard household={household} />

                  {/* Hane Profili Hızlı Erişim Kartı */}
                  <div className="bg-[#121212] border border-neutral-900 rounded-2xl p-3.5 flex items-center justify-between gap-3">
                    <div>
                      <h3 className="text-xs font-extrabold text-[#FFFFFF]">
                        Hane & Yapı Risk Profili
                      </h3>
                      <p className="text-[11px] text-neutral-400 mt-0.5">
                        {household.totalPeople || 1} Kişi •{' '}
                        {household.buildingAge === '1999-oncesi'
                          ? '1999 Öncesi Yapı'
                          : household.buildingAge === '2000-2018'
                            ? '2000-2018 Yapı'
                            : '2018 Sonrası Yapı'}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => setIsEditingProfile(true)}
                      className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-[#000000] border border-neutral-800 hover:border-[#F97316] text-xs font-bold text-[#F97316] shrink-0 transition-colors"
                    >
                      <SlidersHorizontal className="w-3.5 h-3.5" />
                      <span>Profili Güncelle</span>
                    </button>
                  </div>

                  {/* JSON Veri Yedekleme ve Geri Yükleme Bölümü */}
                  <section
                    aria-label="Veri Yedekleme ve Geri Yükleme"
                    className="bg-[#121212] border border-neutral-900 rounded-2xl p-4 space-y-3"
                  >
                    <div className="flex items-start gap-2.5">
                      <div className="w-9 h-9 rounded-xl bg-[#000000] border border-neutral-800 flex items-center justify-center shrink-0">
                        <DatabaseBackup className="w-4 h-4 text-[#F97316]" />
                      </div>
                      <div>
                        <h3 className="text-xs font-extrabold text-[#FFFFFF]">
                          Çevrimdışı Veri Yedekleme (JSON)
                        </h3>
                        <p className="text-[11px] text-neutral-400 mt-0.5 leading-snug">
                          Hane profilinizi, çanta listenizi ve aile kartınızı cihazınıza yedekleyin veya başka bir telefondan geri yükleyin.
                        </p>
                      </div>
                    </div>

                    {backupStatus && (
                      <div
                        role="status"
                        className={`rounded-xl p-3 flex items-start gap-2 text-xs font-bold border ${
                          backupStatus.type === 'success'
                            ? 'bg-emerald-950/80 border-emerald-700 text-emerald-200'
                            : 'bg-red-950/80 border-red-700 text-red-200'
                        }`}
                      >
                        {backupStatus.type === 'success' ? (
                          <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                        ) : (
                          <AlertTriangle className="w-4 h-4 text-red-400 shrink-0 mt-0.5" />
                        )}
                        <span>{backupStatus.text}</span>
                      </div>
                    )}

                    <div className="grid grid-cols-2 gap-2.5 pt-0.5">
                      <button
                        type="button"
                        onClick={handleExportBackup}
                        className="min-h-[46px] px-3 rounded-xl bg-[#000000] border border-neutral-800 hover:border-[#F97316] active:bg-neutral-900 text-xs font-extrabold text-[#FFFFFF] inline-flex items-center justify-center gap-1.5 transition-colors"
                      >
                        <Download className="w-4 h-4 text-[#F97316] shrink-0" />
                        <span>Yedeği İndir</span>
                      </button>

                      <button
                        type="button"
                        onClick={() => fileInputRef.current?.click()}
                        className="min-h-[46px] px-3 rounded-xl bg-[#000000] border border-neutral-800 hover:border-[#F97316] active:bg-neutral-900 text-xs font-extrabold text-[#FFFFFF] inline-flex items-center justify-center gap-1.5 transition-colors"
                      >
                        <Upload className="w-4 h-4 text-[#F97316] shrink-0" />
                        <span>Yedek Yükle</span>
                      </button>
                    </div>

                    {/* Gizli JSON Dosya Seçici */}
                    <input
                      ref={fileInputRef}
                      type="file"
                      accept=".json,application/json"
                      onChange={handleImportFileChange}
                      className="hidden"
                    />
                  </section>
                </div>
              )}

              {activeTab === 'rehber' && <Guides />}
            </>
          )}
        </main>

        {/* Alt Sabit Navigasyon Menüsü */}
        {isProfileReady && (
          <Navbar activeTab={activeTab} setActiveTab={setActiveTab} />
        )}
      </div>
    </div>
  );
}