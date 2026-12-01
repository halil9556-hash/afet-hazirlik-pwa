import { useState, useEffect, useCallback } from 'react';


export const APP_STORAGE_PREFIX = 'afet_hazirlik_';


 
 
function isLocalStorageAvailable() {
  try {
    const testKey = '__storage_test__';
    window.localStorage.setItem(testKey, testKey);
    window.localStorage.removeItem(testKey);
    return true;
  } catch {
    return false;
  }
}

/**
 * 
 * @param {string} key - Depolama anahtarı
 * @param {any} initialValue - Varsayılan başlangıç değeri
 */
export function useLocalStorage(key, initialValue) {
  const storageKey = key.startsWith(APP_STORAGE_PREFIX)
    ? key
    : `${APP_STORAGE_PREFIX}${key}`;

  const readValue = useCallback(() => {
    if (typeof window === 'undefined' || !isLocalStorageAvailable()) {
      return initialValue;
    }

    try {
      const rawItem = window.localStorage.getItem(storageKey);
      if (rawItem === null) {
        return initialValue;
      }
      return JSON.parse(rawItem);
    } catch (error) {
      console.warn(`[useLocalStorage] "${storageKey}" okunamadı:`, error);
      return initialValue;
    }
  }, [storageKey, initialValue]);

  const [storedValue, setStoredValue] = useState(readValue);

  const setValue = useCallback(
    (value) => {
      try {
        const valueToStore =
          value instanceof Function ? value(storedValue) : value;

        setStoredValue(valueToStore);

        if (typeof window !== 'undefined' && isLocalStorageAvailable()) {
          window.localStorage.setItem(
            storageKey,
            JSON.stringify(valueToStore)
          );
          // Aynı sekmedeki diğer bileşenleri bilgilendirmek için özel olay tetikle
          window.dispatchEvent(
            new CustomEvent('local-storage-update', {
              detail: { key: storageKey, newValue: valueToStore },
            })
          );
        }
      } catch (error) {
        console.error(
          `[useLocalStorage] "${storageKey}" kaydedilemedi (Depolama dolu veya kısıtlı olabilir):`,
          error
        );
      }
    },
    [storageKey, storedValue]
  );

  // Farklı sekmeler veya aynı sekmedeki diğer bileşenler arası senkronizasyon
  useEffect(() => {
    const handleStorageChange = (event) => {
      if (event.key === storageKey && event.newValue !== null) {
        try {
          setStoredValue(JSON.parse(event.newValue));
        } catch {
          setStoredValue(initialValue);
        }
      }
    };

    const handleCustomUpdate = (event) => {
      if (event.detail?.key === storageKey) {
        setStoredValue(event.detail.newValue);
      }
    };

    window.addEventListener('storage', handleStorageChange);
    window.addEventListener('local-storage-update', handleCustomUpdate);

    return () => {
      window.removeEventListener('storage', handleStorageChange);
      window.removeEventListener('local-storage-update', handleCustomUpdate);
    };
  }, [storageKey, initialValue]);

  return [storedValue, setValue];
}

/**
 * Uygulamaya ait tüm localStorage verilerini tek bir JSON dosyası olarak indirir.
 * @param {string} [fileName] - İndirilecek dosya adı
 * @returns {boolean} İşlem başarılıysa true
 */
export function exportStorageToJson(fileName) {
  if (typeof window === 'undefined' || !isLocalStorageAvailable()) {
    throw new Error('Tarayıcı yerel depolama alanına erişilemiyor.');
  }

  try {
    const exportData = {
      appName: 'afet-hazirlik-pwa',
      exportedAt: new Date().toISOString(),
      version: 1,
      data: {},
    };

    for (let i = 0; i < window.localStorage.length; i++) {
      const fullKey = window.localStorage.key(i);
      if (fullKey && fullKey.startsWith(APP_STORAGE_PREFIX)) {
        const cleanKey = fullKey.replace(APP_STORAGE_PREFIX, '');
        const rawVal = window.localStorage.getItem(fullKey);
        try {
          exportData.data[cleanKey] = JSON.parse(rawVal);
        } catch {
          exportData.data[cleanKey] = rawVal;
        }
      }
    }

    const jsonString = JSON.stringify(exportData, null, 2);
    const blob = new Blob([jsonString], { type: 'application/json' });
    const url = URL.createObjectURL(blob);

    const dateStamp = new Date().toISOString().slice(0, 10);
    const downloadLink = document.createElement('a');
    downloadLink.href = url;
    downloadLink.download =
      fileName || `afet-hazirlik-yedek-${dateStamp}.json`;

    document.body.appendChild(downloadLink);
    downloadLink.click();
    document.body.removeChild(downloadLink);
    URL.revokeObjectURL(url);

    return true;
  } catch (error) {
    console.error('[exportStorageToJson] Dışa aktarma hatası:', error);
    throw new Error('Veriler dışa aktarılırken bir hata oluştu.');
  }
}

/**
 * Kullanıcının seçtiği JSON yedek dosyasını doğrular ve localStorage'a geri yükler.
 * @param {File} file - <input type="file"> üzerinden alınan JSON dosyası
 * @returns {Promise<Object>} Yüklenen veri nesnesi
 */
export function importStorageFromJson(file) {
  return new Promise((resolve, reject) => {
    if (!file) {
      reject(new Error('Lütfen geçerli bir JSON dosyası seçin.'));
      return;
    }

    if (!isLocalStorageAvailable()) {
      reject(new Error('Tarayıcı yerel depolama alanına erişilemiyor.'));
      return;
    }

    const reader = new FileReader();

    reader.onload = (event) => {
      try {
        const parsed = JSON.parse(event.target.result);

        if (
          !parsed ||
          typeof parsed !== 'object' ||
          parsed.appName !== 'afet-hazirlik-pwa' ||
          typeof parsed.data !== 'object'
        ) {
          reject(
            new Error(
              'Seçilen dosya geçerli bir Afet Hazırlık yedek dosyası değil.'
            )
          );
          return;
        }

        Object.entries(parsed.data).forEach(([cleanKey, value]) => {
          const fullKey = `${APP_STORAGE_PREFIX}${cleanKey}`;
          window.localStorage.setItem(fullKey, JSON.stringify(value));
          window.dispatchEvent(
            new CustomEvent('local-storage-update', {
              detail: { key: fullKey, newValue: value },
            })
          );
        });

        resolve(parsed.data);
      } catch (error) {
        console.error('[importStorageFromJson] İçe aktarma hatası:', error);
        reject(new Error('JSON dosyası okunamadı. Dosya bozuk olabilir.'));
      }
    };

    reader.onerror = () => {
      reject(new Error('Dosya okuma sırasında hata meydana geldi.'));
    };

    reader.readAsText(file);
  });
}