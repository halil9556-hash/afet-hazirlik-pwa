export const DEFAULT_HOUSEHOLD = {
  buildingAge: '2000-sonrasi', 
  floor: 1,
  adults: 2,
  children: 0,
  elderly: 0,
  pets: 0,
  chronicMeds: false,
};

export const DEFAULT_BAG_ITEMS = [
  
  {
    id: 'su-icme',
    category: 'Su ve Gıda',
    name: 'İçme Suyu (Kişi başı günlük 2L x 3 gün = 6 Litre)',
    quantityPerPerson: 6,
    isEssential: true,
    expiryDate: '',
    checked: false,
  },
  {
    id: 'gida-konserve',
    category: 'Su ve Gıda',
    name: 'Yüksek Kalorili Konserve Gıda (Ton balığı, kuru fasulye vb.)',
    quantityPerPerson: 3,
    isEssential: true,
    expiryDate: '',
    checked: false,
  },
  {
    id: 'gida-kuru',
    category: 'Su ve Gıda',
    name: 'Kuru Meyve, Kuruyemiş, Enerji Barı ve Bisküvi Paketi',
    quantityPerPerson: 3,
    isEssential: true,
    expiryDate: '',
    checked: false,
  },

  
  {
    id: 'saglik-ilkyardim',
    category: 'İlk Yardım ve Sağlık',
    name: 'Temel İlk Yardım Çantası (Sargı bezi, steril gazlı bez, antiseptik, yara bandı)',
    quantityPerPerson: 0.5,
    isEssential: true,
    expiryDate: '',
    checked: false,
  },
  {
    id: 'saglik-ilac',
    category: 'İlk Yardım ve Sağlık',
    name: 'Düzenli Kullanılan Reçeteli İlaçlar ve Ağrı Kesici (En az 7 günlük)',
    quantityPerPerson: 1,
    isEssential: true,
    expiryDate: '',
    checked: false,
  },
  {
    id: 'saglik-maske',
    category: 'İlk Yardım ve Sağlık',
    name: 'Toz Maskesi (N95 / FFP2 - Enkaz tozu için)',
    quantityPerPerson: 3,
    isEssential: true,
    expiryDate: '',
    checked: false,
  },

  
  {
    id: 'guvenlik-duduk',
    category: 'Aydınlatma ve Güvenlik',
    name: 'Yüksek Sesli Acil Durum Düdüğü',
    quantityPerPerson: 1,
    isEssential: true,
    expiryDate: '',
    checked: false,
  },
  {
    id: 'guvenlik-fener',
    category: 'Aydınlatma ve Güvenlik',
    name: 'El Feneri veya Kafa Lambası + Yedek Piller',
    quantityPerPerson: 0.5,
    isEssential: true,
    expiryDate: '',
    checked: false,
  },
  {
    id: 'guvenlik-powerbank',
    category: 'Aydınlatma ve Güvenlik',
    name: 'Tam Dolu Powerbank (En az 10.000 mAh) ve Şarj Kablosu',
    quantityPerPerson: 0.5,
    isEssential: true,
    expiryDate: '',
    checked: false,
  },
  {
    id: 'guvenlik-radyo',
    category: 'Aydınlatma ve Güvenlik',
    name: 'Pilli veya Dinamolu Taşınabilir Radyo (AFAD/TRT yayınları için)',
    quantityPerPerson: 0.25,
    isEssential: false,
    expiryDate: '',
    checked: false,
  },
  {
    id: 'guvenlik-caki',
    category: 'Aydınlatma ve Güvenlik',
    name: 'Çok Amaçlı Çakı ve İş Eldiveni',
    quantityPerPerson: 0.5,
    isEssential: false,
    expiryDate: '',
    checked: false,
  },

  
  {
    id: 'hijyen-islakmendil',
    category: 'Hijyen ve Barınma',
    name: 'Islak Mendil, El Dezenfektanı ve Tuvalet Kağıdı',
    quantityPerPerson: 1,
    isEssential: true,
    expiryDate: '',
    checked: false,
  },
  {
    id: 'barinma-termal',
    category: 'Hijyen ve Barınma',
    name: 'Acil Durum Termal Battaniyesi (Isı koruyucu folyo)',
    quantityPerPerson: 1,
    isEssential: true,
    expiryDate: '',
    checked: false,
  },
  {
    id: 'barinma-kiyafet',
    category: 'Hijyen ve Barınma',
    name: 'Mevsime Uygun Yedek İç Çamaşırı, Çorap ve Yağmurluk',
    quantityPerPerson: 1,
    isEssential: true,
    expiryDate: '',
    checked: false,
  },

  
  {
    id: 'evrak-kimlik',
    category: 'Evrak ve Nakit',
    name: 'Kimlik, Tapu, DASK Poliçesi Fotokopileri (Su geçirmez poşette) ve Nakit Para',
    quantityPerPerson: 0.5,
    isEssential: true,
    expiryDate: '',
    checked: false,
  },
];

export const DEFAULT_EMERGENCY_CARD = {
  primaryMeetingPoint: '',
  secondaryMeetingPoint: '',
  outOfCityContactName: '',
  outOfCityContactPhone: '',
  familyMembers: [],
};