export interface CityEntry {
  slug: string;
  name: string;
  marketName: string;
  description: string;
  localInsight: string;
  popularAsset: string;
}

export const TURKISH_CITIES: Record<string, CityEntry> = {
  istanbul: {
    slug: 'istanbul',
    name: 'İstanbul',
    marketName: 'İstanbul Kapalıçarşı & Kuyumcular Odası',
    description: 'İstanbul Kapalıçarşı ve ilçe kuyumcularında canlı gram altın, çeyrek altın, 22 ayar bilezik ve döviz alış-satış fiyatları.',
    localInsight: 'Türkiye’nin altın ticaret merkezi olan İstanbul Kapalıçarşı, yurt genelindeki tüm kuyumcular için anlık referans fiyatının belirlendiği ana piyasadır. Toptan serbest piyasa ile perakende makası burada en dar seviyededir.',
    popularAsset: 'Has Altın, 24 Ayar Gram & Cumhuriyet Altını',
  },
  ankara: {
    slug: 'ankara',
    name: 'Ankara',
    marketName: 'Ankara Kuyumcular Odası & Anafartalar Piyasası',
    description: 'Ankara canlı altın fiyatları, Ulus Anafartalar ve Kızılay kuyumcuları güncel gram, çeyrek, yarım, tam altın kurları.',
    localInsight: 'Ankara’da Ulus Anafartalar Caddesi ve Kızılay merkezli kuyumcularda fiyatlar Kapalıçarşı kotasyonuna paralel seyreder; Ankara Kuyumcular Odası tavsiye tarifesi işçilik ve nakliye farklarını yansıtır.',
    popularAsset: 'Gram Altın, Çeyrek & Ata Altın',
  },
  izmir: {
    slug: 'izmir',
    name: 'İzmir',
    marketName: 'İzmir Kemeraltı & Kuyumcular Çarşısı',
    description: 'İzmir Kemeraltı Kuyumcular Çarşısı canlı gram altın, çeyrek altın, 22 ayar bilezik alış ve satış fiyatları.',
    localInsight: 'Ege Bölgesi’nin merkezi İzmir’de Kemeraltı Kuyumcular Çarşısı yoğun fiziki hacmi sayesinde rekabetçi makas aralıkları sunar. Özellikle yaz aylarında sarrafiye ve bilezik talebi canlıdır.',
    popularAsset: 'Çeyrek Altın & 22 Ayar Bilezik',
  },
  bursa: {
    slug: 'bursa',
    name: 'Bursa',
    marketName: 'Bursa Kapalı Çarşı & Kuyumcular Çarşısı',
    description: 'Bursa Kapalı Çarşı canlı altın fiyatları: gram altın, çeyrek, yarım, tam ve 22 ayar bilezik güncel kurları.',
    localInsight: 'Tarihi Bursa Kapalı Çarşı ve Ulu Cami çevresindeki kuyumcular, İstanbul Kapalıçarşı fiyatlarını yakından izleyerek düşük makasla fiziki alım-satım imkânı sunar.',
    popularAsset: 'Gram Altın & 22 Ayar Burma Bilezik',
  },
  antalya: {
    slug: 'antalya',
    name: 'Antalya',
    marketName: 'Antalya Kuyumcular Odası & Kalekapısı',
    description: 'Antalya canlı gram altın, çeyrek altın, döviz kurları ve Kalekapısı kuyumcuları güncel alış-satış fiyatları.',
    localInsight: 'Turizm ve yüksek döviz hacminin etkisiyle Antalya’da döviz-altın dönüşüm talebi oldukça yoğundur. Canlı dolar ve euro kurlarıyla birlikte gram altın fiyatlarını anlık takip etmek avantaj sağlar.',
    popularAsset: 'Gram Altın, Dolar & Euro',
  },
  adana: {
    slug: 'adana',
    name: 'Adana',
    marketName: 'Adana Kuyumcular Çarşısı & Burma Bilezik Piyasası',
    description: 'Adana canlı altın fiyatları, Adana burması 22 ayar bilezik gramı, çeyrek altın ve gram altın güncel kurları.',
    localInsight: 'Adana burması bileziğin ana vatanı olan Adana’da 22 ayar işçiliksiz bilezik alım-satımında makas aralıkları diğer takı türlerine göre oldukça rekabetçidir.',
    popularAsset: '22 Ayar Adana Burması & Çeyrek Altın',
  },
  gaziantep: {
    slug: 'gaziantep',
    name: 'Gaziantep',
    marketName: 'Gaziantep Gaziler & Kuyumcular Çarşısı',
    description: 'Gaziantep canlı gram altın, 22 ayar bilezik, çeyrek ve tam altın alış-satış fiyatları.',
    localInsight: 'Güneydoğu Anadolu’nun altın ve mücevher üretim merkezlerinden Gaziantep’te 22 ayar takı ve bilezik talebi yıl boyu yüksektir.',
    popularAsset: '22 Ayar Bilezik & Gram Altın',
  },
  konya: {
    slug: 'konya',
    name: 'Konya',
    marketName: 'Konya Sarraflar Yeraltı Çarşısı',
    description: 'Konya Sarraflar Çarşısı canlı gram altın, çeyrek altın, Cumhuriyet altını ve bilezik fiyatları.',
    localInsight: 'Konya’da Sarraflar Yeraltı Çarşısı ve Bedesten çevresindeki sarraflar yoğun işlem hacmiyle fiziki sarrafiye ve gram altın piyasasına yön verir.',
    popularAsset: 'Cumhuriyet Altını & Çeyrek Altın',
  },
  kayseri: {
    slug: 'kayseri',
    name: 'Kayseri',
    marketName: 'Kayseri Kapalı Çarşı & Kazancılar Piyasası',
    description: 'Kayseri canlı altın fiyatları: Kapalı Çarşı gram altın, çeyrek, tam ve 22 ayar bilezik kurları.',
    localInsight: 'Tarihi Kayseri Kapalı Çarşı ve Kazancılar Çarşısı, İç Anadolu’da fiziki yatırım altınlarının en aktif el değiştirdiği merkezlerdendir.',
    popularAsset: 'Ata Altın, Gremse & Gram Altın',
  },
  trabzon: {
    slug: 'trabzon',
    name: 'Trabzon',
    marketName: 'Trabzon Kunduracılar & Hasır Bilezik Piyasası',
    description: 'Trabzon canlı altın fiyatları, 22 ayar Trabzon hasır bilezik gramı, çeyrek ve gram altın alış-satış kurları.',
    localInsight: 'Karadeniz’in altın merkezi Trabzon’da el örmesi Trabzon hasır setleri dışında yatırım amaçlı 22 ayar bilezik ve gram altın piyasası Kapalıçarşı ile paralel işler.',
    popularAsset: '22 Ayar Bilezik & Gram Altın',
  },
  mersin: {
    slug: 'mersin',
    name: 'Mersin',
    marketName: 'Mersin Kuyumcular Çarşısı',
    description: 'Mersin canlı gram altın, çeyrek altın, yarım altın ve serbest piyasa döviz kurları.',
    localInsight: 'Liman ve ticaret kenti Mersin’de döviz kurları ile gram altın talebi paralel ilerler; şehir merkezi sarrafları İstanbul kotasyonunu anlık uygular.',
    popularAsset: 'Gram Altın, 22 Ayar & Dolar',
  },
  samsun: {
    slug: 'samsun',
    name: 'Samsun',
    marketName: 'Samsun Gazi Caddesi & Sarraflar Piyasası',
    description: 'Samsun canlı altın fiyatları: gram altın, çeyrek, yarım, tam ve 22 ayar bilezik alış-satış fiyatları.',
    localInsight: 'Orta Karadeniz’in ticaret merkezi Samsun’da kuyumcular canlı Kapalıçarşı verilerini baz alarak günlük fiyatlama yapar.',
    popularAsset: 'Çeyrek Altın & 22 Ayar Bilezik',
  },
};

export const ALL_CITY_SLUGS = Object.keys(TURKISH_CITIES);
