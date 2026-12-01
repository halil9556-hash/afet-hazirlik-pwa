# 🛡️ Afet Hazırlık Ağı (Çevrimdışı PWA)

> İnternet ve GSM altyapısının tamamen kesildiği afet anlarında bile çalışan, OLED pil tasarrufu odaklı, **Local-First (Önce Yerel)** 72 saatlik kişisel afet hazırlık ve aile buluşma ağı.

![React](https://img.shields.io/badge/React-18+-61DAFB?style=flat-square&logo=react&logoColor=black)
![Vite](https://img.shields.io/badge/Vite-Bundler-646CFF?style=flat-square&logo=vite&logoColor=white)
![TailwindCSS](https://img.shields.io/badge/Tailwind_CSS-v4-38B2AC?style=flat-square&logo=tailwind-css&logoColor=white)
![PWA](https://img.shields.io/badge/PWA-Offline_Ready-F97316?style=flat-square)
![License](https://img.shields.io/badge/License-MIT-green?style=flat-square)

---

## 🎯 Proje Amacı ve Çözdüğü Sorun

Afet anlarında yaşanan en büyük iki kriz **iletişim altyapısının çökmesi** ve **hazırlıksızlık nedeniyle oluşan paniktir**. Mevcut uygulamaların büyük çoğunluğu sunucu bağlantısına bağımlıdır ve şebeke kesildiğinde işlevsiz kalır.

**Afet Hazırlık Ağı**, hiçbir merkezi sunucuya veya internet bağlantısına ihtiyaç duymadan (`localStorage` + Service Worker önbellekleme) kullanıcının tarayıcısında çalışır. Ailelerin kriz öncesi hazırlık yapmasını, kriz anında ise hayati bilgilere sıfır gecikmeyle erişmesini sağlar.

---

## ✨ Temel Özellikler

* **🔌 %100 Çevrimdışı Çalışma (PWA):** `vite-plugin-pwa` ve Service Worker altyapısı sayesinde uçak modunda bile tam ekran mobil uygulama deneyimi sunar.
* **🔋 OLED Pil Tasarrufu Arayüzü:** Elektrik kesintilerinde cihaz şarjını korumak için saf siyah (`#000000`) zemin ve yüksek kontrastlı acil durum turuncusu (`#F97316`) renk paleti kullanır.
* **🧭 3 Adımlı Kişisel Risk ve İhtiyaç Sihirbazı (`Wizard`):** Bina yapım yılı (1999 öncesi/sonrası), kat durumu, hane nüfusu, bebek/yaşlı/evcil hayvan varlığı ve kronik ilaç durumuna göre haneye özel 72 saatlik su ve gıda ihtiyacını otomatik hesaplar.
* **🎒 Akıllı Acil Durum Çantası (`BagChecklist`):** Hane profiline göre dinamik güncellenen malzeme listesi ve gıda/ilaçlar için **Son Kullanma Tarihi (SKT)** uyarı sistemi sunar.
* **🪪 Çevrimdışı Aile Buluşma Kartı (`EmergencyCard`):** Harici kütüphane kullanmadan doğrudan **HTML5 Canvas API** ile telefon kilit ekranına uygun (`1080x1920px`) yüksek çözünürlüklü PNG acil durum kartı üretir.
* **📖 Panik Anı Hızlı Rehberi (`Guides`):** Deprem anı, enkaz altı ve temel ilk yardım adımlarını 3 saniyede okunabilir aksiyon kartlarıyla sunar.
* **💾 JSON Veri Yedekleme ve Aktarım:** Cihaz değişikliği veya tarayıcı temizliğine karşı tüm planı tek tıkla `.json` olarak dışa/içe aktarma imkânı tanır.

---

## 🛠️ Teknoloji Yığını

* **Frontend:** React, Vite
* **Stil & Arayüz:** Tailwind CSS v4 (`@tailwindcss/vite`), Lucide React Icons
* **Çevrimdışı Altyapı:** Vite PWA Plugin (`workbox` önbellekleme)
* **Görsel Üretimi:** Yerleşik HTML5 Canvas API (Sıfır dış bağımlılık)
* **Veri Depolama:** Tarayıcı `localStorage` (Özel `useLocalStorage` hook'u)

---

## 📂 Proje Dosya Mimarisi

```text
afet-hazirlik-pwa/
├── public/
│   ├── icons/                # PWA ana ekran ikonları (192x192, 512x512)
│   └── manifest.json         # Tam ekran mobil görünüm ve tema ayarları
├── src/
│   ├── components/
│   │   ├── Navbar.jsx        # Başparmak dostu alt sabit navigasyon menüsü
│   │   ├── EmergencyCard.jsx # Dijital aile buluşma kartı ve formu
│   │   └── OfflineBadge.jsx  # Anlık çevrimiçi/çevrimdışı bağlantı rozeti
│   ├── pages/
│   │   ├── Wizard.jsx        # 3 adımlı hane profili oluşturma sihirbazı
│   │   ├── Dashboard.jsx     # Dinamik 72 saatlik eylem planı ve hesaplayıcı
│   │   ├── BagChecklist.jsx  # Dinamik deprem çantası ve SKT takibi
│   │   └── Guides.jsx        # Sabit ilk yardım ve afet anı talimatları
│   ├── data/
│   │   └── defaultItems.js   # Türkiye şartlarına uygun varsayılan veri şemaları
│   ├── hooks/
│   │   └── useLocalStorage.js# Güvenli tarayıcı depolama ve JSON yedekleme hook'u
│   ├── utils/
│   │   └── cardExporter.js   # HTML5 Canvas tabanlı PNG kart üretici
│   ├── App.jsx               # Ana uygulama çerçevesi ve sekme yönlendirmesi
│   ├── index.css             # Tailwind CSS v4 yapılandırması
│   └── main.jsx              # Uygulama giriş noktası
├── index.html
├── package.json
└── vite.config.js            # Vite, Tailwind ve PWA Service Worker ayarları