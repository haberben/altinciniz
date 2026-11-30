export interface GuideEntry {
  slug: string;
  title: string;
  metaTitle: string;
  description: string;
  category: 'Fiyat Analizleri' | 'Hesaplama & Yatırım' | 'Altın Çeşitleri & Güvenlik';
  readingTime: string;
  assetSlug: string;
  badge: string;
  quickAnswer: string;
  intro: string;
  sections: { heading: string; paragraphs: string[] }[];
  faqs: { q: string; a: string }[];
}

export const SEO_GUIDES: Record<string, GuideEntry> = {
  'gram-altin-fiyati-2026': {
    slug: 'gram-altin-fiyati-2026',
    title: 'Gram Altın Fiyatı 2026 Analizi ve Güncel Beklentiler',
    metaTitle: 'Gram Altın Fiyatı 2026 Analizi – Canlı Fiyat & Piyasa Beklentileri',
    description: '2026 yılı gram altın fiyatı canlı verileri, ons altın ve Dolar/TL etkisi, Kapalıçarşı makas analizi ve yatırımcılar için kapsamlı rehber.',
    category: 'Fiyat Analizleri',
    readingTime: '4 dk okuma',
    assetSlug: 'gram-altin',
    badge: '2026 Piyasa Rehberi',
    quickAnswer: '2026 yılında Türkiye gram altın fiyatı doğrudan uluslararası Ons Altın (XAU/USD) ve Dolar/TL (USD/TRY) paritesinin bileşiminden oluşmaktadır. En güncel Kapalıçarşı alış-satış ve banka makaslarını Altıncınız üzerinden saniyeler içinde karşılaştırabilirsiniz.',
    intro: '2026 yılında gram altın fiyatlarını şekillendiren küresel ons altın dinamikleri, Dolar/TL paritesi ve yerel Kapalıçarşı arz-talep dengesini canlı veriler ışığında inceleyin.',
    sections: [
      {
        heading: '2026’da Gram Altını Etkileyen İki Temel Dinamik',
        paragraphs: [
          'Türkiye’de gram altın fiyatı iki ana bileşenin çarpımından doğar: küresel XAU/USD ons altın fiyatı ve yerel USD/TRY döviz kuru. Bu iki değişkenin birlikte hareket etmesi, gram altının TL cinsinden fiyat oynaklığını doğrudan belirler.',
          'Merkez bankalarının rezerv çeşitlendirme politikaları, küresel enflasyon beklentileri ve faiz indirim döngüleri ons altını yönlendirirken; yurt içi enflasyon ve likidite koşulları kur tarafındaki seyri belirlemektedir.',
        ],
      },
      {
        heading: 'Kapalıçarşı ve Banka Makas Farkı Nasıl Yönetilir?',
        paragraphs: [
          'Yatırımcılar yalnızca gram altın fiyatına değil, alış ve satış arasındaki makas aralığına da dikkat etmelidir. Mesai saatleri içinde bankalar ile Kapalıçarşı fiziki piyasası arasındaki fark daralırken, akşam ve hafta sonu saatlerinde banka makasları açılabilmektedir.',
          'Sitemizin ana sayfasındaki Banka Gram Altın Fiyatları tablosundan hangi kurumun o an en dar makası sunduğunu anlık olarak kıyaslayabilirsiniz.',
        ],
      },
    ],
    faqs: [
      { q: 'Gram altın fiyatı neden anlık değişiyor?', a: 'Küresel ons altın (XAU/USD) ve Dolar/TL kuru saniyeler içinde işlem gördüğü için yerel gram altın kotasyonları da piyasa saatlerinde sürekli güncellenir.' },
      { q: '24 ayar mı 22 ayar gram altın mı tercih edilir?', a: 'Yatırım ve kısa vadeli likidite için işçiliksiz 24 ayar has/paketli gram altın makası genellikle daha avantajlıdır.' },
    ],
  },
  'gram-altin-nasil-hesaplanir': {
    slug: 'gram-altin-nasil-hesaplanir',
    title: 'Gram Altın Nasıl Hesaplanır? (24 Ayar ve 22 Ayar Formülü)',
    metaTitle: 'Gram Altın Nasıl Hesaplanır? 24 ve 22 Ayar Altın Hesaplama Formülü',
    description: 'Ons altın ve Dolar kuru üzerinden gram altın hesaplama formülü, 24 ayar ile 22 ayar dönüştürme katsayıları ve canlı örnekler.',
    category: 'Hesaplama & Yatırım',
    readingTime: '4 dk okuma',
    assetSlug: 'gram-altin',
    badge: 'Hesaplama Formülü',
    quickAnswer: 'Has gram altın fiyatı = (Ons Altın Fiyatı / 31,1035) × Dolar/TL Kuru formülü ile hesaplanır. 22 ayar altın değeri için has gram fiyatı 0,916 ile, 18 ayar için 0,750 ile, 14 ayar için 0,585 ile çarpılır.',
    intro: 'Altın hesaplama yaparken uluslararası piyasalardaki troy ons değerinin nasıl Türk Lirası gram fiyatına çevrildiğini ve ayar katsayılarını adım adım öğrenin.',
    sections: [
      {
        heading: 'Adım Adım Gram Altın Hesaplama Formülü',
        paragraphs: [
          'Dünyada altın standart olarak 1 Troy Ons = 31,1034768 gram biriminden fiyatlanır. Öncelikle küresel ons altın fiyatı ($/ons) 31,1035 sayısına bölünerek 1 gram saf altının ABD Doları cinsinden değeri bulunur.',
          'Elde edilen dolar değeri güncel Dolar/TL satış kuru ile çarpıldığında Türkiye’deki 24 ayar ham has altın baz fiyatı ortaya çıkar. Kapalıçarşı ve kuyumcu ekranlarında bu rakama arz-talep ve sigorta/rafineri primi eklenir.',
        ],
      },
      {
        heading: '24 Ayar, 22 Ayar, 18 Ayar ve 14 Ayar Katsayıları',
        paragraphs: [
          '• 24 Ayar (Has Altın): 0,995 – 0,9999 saflık (Katsayı: 1,000)\n• 22 Ayar (Bilezik / Sarrafiye): %91,6 saflık (Katsayı: 0,916)\n• 18 Ayar (Mücevherat): %75,0 saflık (Katsayı: 0,750)\n• 14 Ayar (Takı): %58,5 saflık (Katsayı: 0,585)',
          'Özel ağırlıklar veya çoklu takı sepeti için Altıncınız Canlı Hesaplama Aracı üzerinden tek tıkla bozdurma ve satın alma hesabı yapabilirsiniz.',
        ],
      },
    ],
    faqs: [
      { q: '10 gram 24 ayar altın ne kadar eder?', a: 'Canlı gram altın satış fiyatını 10 ile çarparak anlık tutarı bulabilirsiniz. Altıncınız hesaplama aracında 10 butonuna basmanız yeterlidir.' },
      { q: '1 ons altın kaç gramdır?', a: '1 Troy Ons altın tam olarak 31,1035 gram saf altına karşılık gelir.' },
    ],
  },
  'altin-hesaplama-ve-ayar-donusturme': {
    slug: 'altin-hesaplama-ve-ayar-donusturme',
    title: 'Altın Ayar Dönüştürme ve Milyem Tablosu Rehberi',
    metaTitle: 'Altın Hesaplama, Milyem ve Ayar Dönüştürme Tablosu | Altıncınız',
    description: '24 ayar, 22 ayar, 18 ayar ve 14 ayar altınların milyem karşılıkları, içerdikleri saf altın oranları ve bozdurma hesaplama rehberi.',
    category: 'Hesaplama & Yatırım',
    readingTime: '3 dk okuma',
    assetSlug: '22-ayar-bilezik',
    badge: 'Milyem & Ayar Rehberi',
    quickAnswer: 'Altında saflık 24 üzerinden ayar veya 1000 üzerinden milyem ile ölçülür: 24 Ayar = 995/999 milyem (%99,9), 22 Ayar = 916 milyem (%91,6), 18 Ayar = 750 milyem (%75), 14 Ayar = 585 milyem (%58,5) saf altın içerir.',
    intro: 'Takı veya bilezik alırken damgada yazan 916, 750, 585 gibi milyem numaralarının ne anlama geldiğini ve değer hesabını nasıl etkileyeceğini öğrenin.',
    sections: [
      {
        heading: 'Milyem Damgası Ne İfade Eder?',
        paragraphs: [
          'Altın takıların iç yüzeyine veya klipsine basılan üç haneli sayıya "milyem" denir. Bu sayı binde kaç oranında saf altın bulunduğunu gösterir. Örneğin 916 damgalı bir bileziğin her 1000 gramında 916 gram saf altın, 84 gram ise dayanıklılık veren bakır/gümüş alaşımı bulunur.',
        ],
      },
      {
        heading: 'Ayarlara Göre Bozdurma Değer Kaybı',
        paragraphs: [
          'Yatırım amaçlı alımlarda en düşük kayıp 24 ayar has gram altın ile 22 ayar kulpsuz Darphane sikkelerinde (Ata/Cumhuriyet) görülür. 14 ve 18 ayar ürünlerde tasarım işçiliği yüksek olabildiği için satın alma ile geri bozdurma fiyatı arasındaki makas daha geniştir.',
        ],
      },
    ],
    faqs: [
      { q: '916 damgalı altın kaç ayardır?', a: '916 milyem damgası altının %91,6 saflıkta yani 22 ayar olduğunu gösterir.' },
      { q: '585 damgalı altın bozdurulur mu?', a: 'Evet, 585 milyem 14 ayar altını ifade eder ve tüm kuyumcularda güncel 14 ayar alış kuru üzerinden nakde çevrilir.' },
    ],
  },
  'ceyrek-altin-fiyati-2026': {
    slug: 'ceyrek-altin-fiyati-2026',
    title: 'Çeyrek Altın Fiyatı 2026 – Yeni ve Eski Çeyrek Rehberi',
    metaTitle: 'Çeyrek Altın Fiyatı 2026 – Bugün Çeyrek Altın Ne Kadar?',
    description: '2026 çeyrek altın canlı alış-satış fiyatı, yeni tarihli ve eski tarihli çeyrek farkı, gram ağırlığı ve has altın karşılığı.',
    category: 'Altın Çeşitleri & Güvenlik',
    readingTime: '4 dk okuma',
    assetSlug: 'ceyrek-altin',
    badge: 'Sarrafiye Rehberi',
    quickAnswer: 'Standart Darphane basımı çeyrek altın 22 ayar (%91,6 saflık) olup kulpsuz brüt 1,75 gram ağırlığındadır ve içinde net 1,6065 gram saf has altın barındırır. Eski ve yeni çeyrek altın içerik olarak tamamen aynıdır.',
    intro: 'Düğün sezonundan uzun vadeli fiziki birikime kadar en çok talep gören çeyrek altının 2026 canlı fiyat yapısını ve teknik özelliklerini inceleyin.',
    sections: [
      {
        heading: 'Çeyrek Altın Kaç Gramdır ve İçinde Ne Kadar Saf Altın Vardır?',
        paragraphs: [
          'Darphane tarafından basılan standart bir çeyrek altın kulpsuz olarak 1,75 gram ağırlığındadır ve 22 ayar (%91,6 saflık) altından üretilir. Bu da çeyrek altının içinde net 1,6065 gram saf (has) altın bulunduğu anlamına gelir.',
          'Fiyatı ise içindeki 1,6065 gram saf altının güncel değeri üzerine Darphane basım bedeli ve piyasa talep primi eklenerek oluşur.',
        ],
      },
      {
        heading: 'Yeni Tarihli ve Eski Tarihli Çeyrek Altın Arasındaki Fark',
        paragraphs: [
          'Yeni tarihli çeyrek altın içinde bulunulan takvim yılında basıldığı için hediyelik amaçlı daha fazla talep görür. Eski tarihli çeyrek altın ise altın ağırlığı ve saflığı birebir aynı olmasına rağmen birkaç lira daha düşük primle işlem görebilir.',
        ],
      },
    ],
    faqs: [
      { q: '10 adet çeyrek altın kaç gram has altın eder?', a: '1 çeyrekte 1,6065 gram saf altın bulunur; 10 adet çeyrek altın toplam 17,50 gram brüt ve 16,065 gram saf has altın içerir.' },
      { q: 'Çeyrek altın bozdurulurken zarar edilir mi?', a: 'Bozdurmada alış-satış makası kadar fark oluşur. Kuyumcu makaslarını sitemizden canlı takip ederek en uygun zamanlamayı değerlendirebilirsiniz.' },
    ],
  },
  '22-ayar-bilezik-fiyatlari-2026': {
    slug: '22-ayar-bilezik-fiyatlari-2026',
    title: '22 Ayar Bilezik Fiyatları 2026 ve Gram Hesaplama Rehberi',
    metaTitle: '22 Ayar Bilezik Fiyatları 2026 – Canlı Gram & İşçilik Rehberi',
    description: '2026 güncel 22 ayar bilezik gram alış ve satış fiyatı, 10-20-30 gram bilezik hesaplama yöntemleri ve işçiliksiz model tavsiyeleri.',
    category: 'Altın Çeşitleri & Güvenlik',
    readingTime: '4 dk okuma',
    assetSlug: '22-ayar-bilezik',
    badge: 'Bilezik & Takı Rehberi',
    quickAnswer: '22 ayar bilezik %91,6 saf altın içerir. Toplam maliyeti = (Gram Ağırlığı × 22 Ayar Gram Satış Fiyatı) + Model İşçiliği olarak hesaplanır. Yatırım için Adana burması ve düz kibrit çöpü modeller en düşük işçilik kaybına sahiptir.',
    intro: '22 ayar (916 milyem) bileziklerin canlı gram fiyatı üzerinden 10, 20 ve 30 gramlık modellerin yaklaşık maliyet ve bozdurma değerlerini öğrenin.',
    sections: [
      {
        heading: '22 Ayar Bilezik Gram Fiyatı Nasıl Hesaplanır?',
        paragraphs: [
          '22 ayar altın %91,6 saflık oranına sahiptir. Bu nedenle ham değeri 24 ayar has altın fiyatının yaklaşık 0,916 katsayısı ile orantılıdır. Ancak bileziğin vitrin satış fiyatına modelin işçilik maliyeti de yansıtılır.',
          'Burma bilezik, kibrit çöpü veya düz model gibi işçiliği düşük bileziklerde bozdurma sırasındaki değer kaybı daha az olur; taşlı veya fantezi işlemeli modellerde ise işçilik oranı yükselir.',
        ],
      },
      {
        heading: 'Bilezik Alırken ve Bozdururken Nelere Dikkat Edilmeli?',
        paragraphs: [
          'Bileziğin iç yüzeyinde TSE ve 916 (22K) ayar damgasının bulunmasına dikkat edilmelidir. Bozdurma işlemi yaparken sitemizdeki 22 Ayar Bilezik alış kurunu baz alarak kuyumcudan net gramaj tartımı istemek hak kaybını önler.',
        ],
      },
    ],
    faqs: [
      { q: '22 ayar bilezik neden 24 ayar gram altından ucuzdur?', a: '24 ayar gram altın %99,5-%99,9 saf altın içerirken, 22 ayar bilezik dayanıklılık için %91,6 saf altın ve %8,4 bakır/gümüş alaşımından oluşur.' },
      { q: 'İşçiliksiz bilezik alırken fark ödenir mi?', a: 'Her üretimde minimum bir atölye ve kâr payı bulunur; ancak Adana burması ve klasik düz modellerde bu pay oldukça düşüktür.' },
    ],
  },
  'cumhuriyet-altini-ve-ata-altin-farki': {
    slug: 'cumhuriyet-altini-ve-ata-altin-farki',
    title: 'Cumhuriyet Altını, Tam Altın ve Ata Altın Arasındaki Farklar',
    metaTitle: 'Cumhuriyet Altını ile Tam Altın Farkı Nedir? Gramaj ve Fiyat Kıyaslama',
    description: 'Cumhuriyet altını (Ata Lira) 7,216 gr ile Ziynet Tam altın 7,00 gr arasındaki ağırlık, saflık ve yatırım makası farkları.',
    category: 'Altın Çeşitleri & Güvenlik',
    readingTime: '4 dk okuma',
    assetSlug: 'cumhuriyet-altini',
    badge: 'Sikke & Ziynet Rehberi',
    quickAnswer: 'Ziynet Tam altın 7,00 gram ağırlığındayken, Cumhuriyet Altını (Ata Lira) 7,216 gram ağırlığındadır ve 0,216 gram daha fazla altın içerir. Her ikisi de 22 ayardır ancak Ata/Cumhuriyet kulpsuz resmi sikke olduğu için makası daha dardır.',
    intro: 'Kuyumcuda sıkça birbirine karıştırılan Ziynet Tam altın ile Meskuk Cumhuriyet / Ata altını arasındaki teknik ağırlık ve fiyat farklarını keşfedin.',
    sections: [
      {
        heading: 'Ağırlık ve Saf Altın Karşılaştırması',
        paragraphs: [
          'Ziynet Tam Altın brüt 7,00 gram ağırlığında olup yaklaşık 6,426 gram saf has altın barındırır. Genellikle kenarları işlemeli ve kulp takılabilen ziynet sınıfındadır.',
          'Cumhuriyet Altını (Ata Lira) ise brüt 7,216 gram ağırlığındadır ve içinde 6,615 gram saf altın bulunur. Bu ekstra altın ağırlığı sebebiyle satış fiyatı tam altına kıyasla daima bir miktar daha yüksektir.',
        ],
      },
      {
        heading: 'Yatırım İçin Hangisi Daha Avantajlıdır?',
        paragraphs: [
          'Uzun vadeli fiziki altın biriktiren yatırımcılar, hem düşük alış-satış makası hem de Darphane güvencesi nedeniyle çoğunlukla Cumhuriyet / Ata altınını tercih etmektedir.',
        ],
      },
    ],
    faqs: [
      { q: 'Ata altın ile Cumhuriyet altını aynı şey mi?', a: 'Evet, piyasada halk arasında Ata altın olarak anılan sikke, ön yüzünde Atatürk portresi bulunan 7,216 gramlık Cumhuriyet Meskuk altınıdır.' },
    ],
  },
  'fiziki-altin-mi-banka-altin-hesabi-mi': {
    slug: 'fiziki-altin-mi-banka-altin-hesabi-mi',
    title: 'Fiziki Altın mı Banka Altın Hesabı mı? Hangisi Daha Kârlı?',
    metaTitle: 'Bankadan Altın Almak mı Kuyumcudan Almak mı? Makas ve Avantaj Kıyaslaması',
    description: 'Banka vadesiz altın hesabı ile Kapalıçarşı fiziki gram/çeyrek altın alımının makas farkı, kambiyo vergisi ve likidite kıyaslaması.',
    category: 'Hesaplama & Yatırım',
    readingTime: '5 dk okuma',
    assetSlug: 'gram-altin',
    badge: 'Yatırım Stratejisi',
    quickAnswer: 'Mesai saatlerinde dijital banka altın hesapları çalınma riski olmadan 0,01 gram bile alım imkânı sunar; ancak Kapalıçarşı fiziki gram altın ve darphane sikkeleri genellikle daha dar alış-satış makasına ve vergisiz elden likidite avantajına sahiptir.',
    intro: 'Tasarruf sahiplerinin en sık sorduğu "Bankadan altın hesabı açmak mı yoksa fiziki altın alıp saklamak mı?" sorusunu tüm maliyet kalemleriyle analiz edin.',
    sections: [
      {
        heading: 'Banka Altın Hesabının Artıları ve Makas Riski',
        paragraphs: [
          'Bankalar üzerinden alınan kaydi (dijital) gram altınlar güvenli saklama avantajı sağlar ve küsüratlı küçük bütçelerle düzenli alım (DCA) yapmaya uygundur.',
          'Buna karşın bankalarda akşam 17:00 sonrası ve hafta sonları alış-satış makası ciddi şekilde genişleyebilir. Altıncınız üzerindeki Banka Gram Altın tablosundan bankalar arası makasları anlık kıyaslayabilirsiniz.',
        ],
      },
      {
        heading: 'Fiziki Altın (Kapalıçarşı) Avantajları',
        paragraphs: [
          'Paketli 24 ayar külçe gram altın ve Ata/Cumhuriyet sikkeleri yüksek tutarlı alımlarda çoğu zaman daha dar makas sunar. Ancak fiziki saklama güvenliği ve kasa maliyeti göz önünde bulundurulmalıdır.',
        ],
      },
    ],
    faqs: [
      { q: 'Bankadaki altını fiziki olarak çekebilir miyim?', a: 'Çoğu banka belirli gramaj limitlerinin (örneğin 50-100 gr veya 1 kg) üzerindeki kaydi altınları ek komisyon/darphane farkıyla fiziki teslim edebilmektedir.' },
    ],
  },
  'altin-alirken-sahte-altin-nasil-anlasilir': {
    slug: 'altin-alirken-sahte-altin-nasil-anlasilir',
    title: 'Gerçek ve Sahte Altın Nasıl Anlaşılır? Güvenli Alım Rehberi',
    metaTitle: 'Sahte Altın Nasıl Anlaşılır? Ayar, Mıknatıs ve Sertifika Kontrolü',
    description: 'Gram, çeyrek altın ve bilezik alırken sahte altını ayırt etmenin güvenilir yolları: ayar damgası, rafineri sertifikası ve mıknatıs testi.',
    category: 'Altın Çeşitleri & Güvenlik',
    readingTime: '4 dk okuma',
    assetSlug: 'has-altin',
    badge: 'Güvenlik Rehberi',
    quickAnswer: 'Gerçek altın manyetik değildir (mıknatıs çekmez), üzerinde net TSE/milyem damgası (995, 916, 750) taşır ve paketli gram altınlarda rafineri güvenlik hologramı bulunur. En kesin doğrulama mihenk taşı veya XRF ayar analizidir.',
    intro: 'Fiziki altın alımında mağduriyet yaşamamak için dikkat etmeniz gereken resmi sertifika, damga ve fiziksel kontrol adımlarını inceleyin.',
    sections: [
      {
        heading: 'İlk Bakışta Kontrol Edilmesi Gereken 4 İşaret',
        paragraphs: [
          '1) Paketli gram altınlarda İAR, Nadir, Ahlatcı gibi yetkili rafineri logoları, seri numarası ve açılmamış güvenlik hologramı yer almalıdır.\n2) Takı ve bileziklerde 916, 750, 585 damgaları ve üretici firma patenti net biçimde okunmalıdır.\n3) Altın yoğun bir metaldir (19,3 g/cm³); aynı boyuttaki pirinç veya bakır kaplamalara göre elde daha ağır hissedilir.\n4) Altın mıknatısa yapışmaz.',
        ],
      },
      {
        heading: 'Kesin Doğrulama Yöntemleri',
        paragraphs: [
          'Evde yapılan limon veya sirke testleri altın kaplama ürünleri ayırt etmekte tek başına yeterli olmayabilir. Şüphe duyulan ürünlerin yetkili bir kuyumcuda ultrasonik veya XRF spektrometre cihazıyla kontrol ettirilmesi önerilir.',
        ],
      },
    ],
    faqs: [
      { q: 'Mıknatıs testi tek başına yeterli mi?', a: 'Hayır; mıknatıs çekiyorsa ürün kesinlikle saf altın değildir, ancak mıknatısın çekmemesi bakır/tungsten karışımı kaplama olmadığı anlamına gelmez.' },
    ],
  },
  'altin-fiyatlarini-etkileyen-faktorler': {
    slug: 'altin-fiyatlarini-etkileyen-faktorler',
    title: 'Altın Fiyatları Neden Yükselir ve Düşer? 7 Temel Faktör',
    metaTitle: 'Altın Neden Yükselir? Altın Fiyatlarını Etkileyen Başlıca Faktörler',
    description: 'Fed faiz kararları, enflasyon, dolar endeksi (DXY), merkez bankası alımları ve jeopolitik risklerin ons ve gram altına etkisi.',
    category: 'Fiyat Analizleri',
    readingTime: '5 dk okuma',
    assetSlug: 'altin-ons',
    badge: 'Makroekonomi',
    quickAnswer: 'Altın fiyatlarını belirleyen başlıca faktörler; ABD Merkez Bankası (Fed) reel faiz oranları, Dolar Endeksi (DXY), küresel enflasyon, merkez bankalarının fiziki altın alımları ve jeopolitik gerilimlerdir. Türkiye’de bunlara ek olarak USD/TRY kuru belirleyicidir.',
    intro: 'Altının küresel ons değerindeki hareketlerin arkasındaki makroekonomik nedenleri kavrayarak piyasa haberlerini daha doğru yorumlayın.',
    sections: [
      {
        heading: 'Reel Faizler ve Dolar Endeksi (DXY) İlişkisi',
        paragraphs: [
          'Altın faiz getirisi olmayan bir varlıktır. Bu nedenle enflasyondan arındırılmış reel faizlerin düştüğü veya Fed’in faiz indirim beklentilerinin arttığı dönemlerde altına olan kurumsal talep hızlanır.',
          'Genellikle Dolar Endeksi (DXY) güçlendiğinde ons altın üzerinde baskı oluşurken, Dolar/TL yükselişi Türkiye iç piyasasındaki gram altını desteklemeye devam edebilir.',
        ],
      },
      {
        heading: 'Merkez Bankaları ve Jeopolitik Güvenli Liman Talebi',
        paragraphs: [
          'Son yıllarda gelişmekte olan ülke merkez bankalarının rezervlerini çeşitlendirmek amacıyla tonlarca fiziki altın toplaması, ons altın için güçlü bir yapısal taban oluşturmaktadır.',
        ],
      },
    ],
    faqs: [
      { q: 'Ons altın düşerken gram altın yükselebilir mi?', a: 'Evet. Dolar/TL kurundaki artış oranı ons altındaki düşüş oranından büyükse Türkiye piyasasında gram altın yükselmeye devam edebilir.' },
    ],
  },
  'dugun-altin-maliyeti-hesaplama': {
    slug: 'dugun-altin-maliyeti-hesaplama',
    title: 'Düğün Altını ve Takı Sepeti Maliyeti Nasıl Hesaplanır?',
    metaTitle: 'Düğün Altını Hesaplama 2026 – Bilezik, Çeyrek ve Set Maliyeti',
    description: 'Düğün hazırlığında çeyrek, yarım, 22 ayar bilezik ve takı seti toplam maliyetini canlı Kapalıçarşı fiyatlarıyla planlama rehberi.',
    category: 'Hesaplama & Yatırım',
    readingTime: '4 dk okuma',
    assetSlug: '22-ayar-bilezik',
    badge: 'Düğün Planlama',
    quickAnswer: 'Düğün takı maliyetini doğru hesaplamak için bileziklerde gram × 22 ayar satış fiyatı (+ işçilik), sarrafiyede ise çeyrek/yarım/tam adet fiyatı toplanır. Altıncınız Hesaplama sayfasındaki Sepet Hesaplayıcı ile tüm takıları tek kalemde toplayabilirsiniz.',
    intro: 'Düğün veya nişan öncesinde alınacak bilezik, çeyrek ve kolye setlerinin bütçesini canlı fiyatlarla şeffaf biçimde planlayın.',
    sections: [
      {
        heading: 'Değerini En Çok Koruyan Düğün Takıları Hangileridir?',
        paragraphs: [
          'Düğün sonrasında nakde çevirme veya ev/araç alımında bozdurma ihtimali varsa, yüksek taşlı fantezi setler yerine 22 ayar işçiliksiz burma/ajda bilezik veya Darphane sikkesi (çeyrek/yarım/tam) tercih etmek değer kaybını minimuma indirir.',
        ],
      },
    ],
    faqs: [
      { q: 'Bilezik mi yoksa cumhuriyet altını mı takmak daha mantıklı?', a: 'Bozdurma sırasında makas/işçilik kaybının en düşük olduğu ürün kulpsuz Cumhuriyet/Ata ve çeyrek altınlardır; bilezikte işçiliksiz modeller benzer performans sunar.' },
    ],
  },
  'gumus-yatirimi-ve-altin-gumus-rasyosu': {
    slug: 'gumus-yatirimi-ve-altin-gumus-rasyosu',
    title: 'Gümüş Yatırımı Nedir? Altın/Gümüş Rasyosu Nasıl Yorumlanır?',
    metaTitle: 'Gümüş Yatırımı ve Altın/Gümüş Oranı (XAU/XAG) Rehberi | Altıncınız',
    description: 'Gram gümüş ve ons gümüş yatırımı, güneş enerjisi ve sanayi talebi ile Altın/Gümüş rasyosunun yatırım kararlarındaki önemi.',
    category: 'Hesaplama & Yatırım',
    readingTime: '4 dk okuma',
    assetSlug: 'gumus',
    badge: 'Değerli Madenler',
    quickAnswer: 'Altın/Gümüş rasyosu (XAU/XAG), 1 ons altının kaç ons gümüşe eşit olduğunu gösterir. Rasyo tarihi ortalamaların (65-75) üzerine çıktığında gümüşün altına kıyasla görece ucuz kaldığı kabul edilir.',
    intro: 'Altının ardından yatırımcıların en çok ilgi gösterdiği değerli maden olan gümüşün dinamiklerini ve altın ile oranını inceleyin.',
    sections: [
      {
        heading: 'Gümüşü Altından Ayıran Özellikler',
        paragraphs: [
          'Altın ağırlıklı olarak finansal ve mücevherat talebiyle hareket ederken, gümüşün yarısından fazlası güneş panelleri (fotovoltaik), elektrikli araçlar ve elektronik sanayisinde kullanılır. Bu durum gümüşün yükseliş ve düşüş hareketlerini altına göre daha oynak hale getirir.',
        ],
      },
    ],
    faqs: [
      { q: 'Gram gümüş nereden alınır?', a: 'Bankaların kıymetli maden hesaplarından dijital olarak veya yetkili rafinerilerin 50 gr, 100 gr, 500 gr ve 1 kg sertifikalı külçeleri halinde temin edilebilir.' },
    ],
  },
  'gram-altin-dun-ne-kadardi': {
    slug: 'gram-altin-dun-ne-kadardi',
    title: 'Gram Altın Dün Ne Kadardı? Günlük Değişim Nasıl Anlaşılır?',
    metaTitle: 'Gram Altın Dün Ne Kadardı? Canlı Fiyat ve Günlük Değişim | Altıncınız',
    description: 'Gram altının dünkü kapanışına göre günlük yüzdesel değişimini ve TL bazlı farkını canlı Kapalıçarşı verileriyle nasıl okuyacağınızı öğrenin.',
    category: 'Fiyat Analizleri',
    readingTime: '3 dk okuma',
    assetSlug: 'gram-altin',
    badge: 'Günlük Piyasa Takibi',
    quickAnswer: 'Bugünkü canlı gram altın fiyatı ve günlük yüzde değişim (%) birlikte okunarak dünkü kapanış seviyesi net biçimde görülür: Dünkü Kapanış ≈ Bugünkü Fiyat / (1 + Günlük Değişim % / 100).',
    intro: 'Yatırımcıların en çok merak ettiği "Dün altın ne kadardı?" sorusunu, bugünkü canlı fiyat ve günlük değişim yüzdesi üzerinden net şekilde analiz edin.',
    sections: [
      {
        heading: 'Dünkü Kapanış Fiyatı ve Günlük Değişim İlişkisi',
        paragraphs: [
          'Canlı tablomuzdaki değişim yüzdesi (%) ve TL değişim miktarı, altının bir önceki işlem günü kapanışına kıyasla ne kadar yükseldiğini veya gerilediğini gösterir. Pozitif yeşil ibare dünkü kapanışın üzerinde olunduğunu, kırmızı ibare ise altında işlem görüldüğünü ifade eder.',
          'Örneğin günlük değişim +%1,20 görünüyorsa, bugünkü fiyat dünkü kapanışın %1,20 üzerindedir.',
        ],
      },
      {
        heading: 'Hafta Sonu ve Gece Saatlerinde Fiyatlar Neden Sabitlenir?',
        paragraphs: [
          'Küresel FX ve emtia borsaları Cuma gece yarısından Pazar gecesine kadar kapalı olduğu için hafta sonu spot ons fiyatı sabit kalır. Bu süreçte Kapalıçarşı ve bankalardaki alış-satış makasları daha temkinli tutulabilir.',
        ],
      },
    ],
    faqs: [
      { q: 'Günlük değişim oranı hangi saate göre hesaplanır?', a: 'Genellikle uluslararası piyasaların gece yarısı (TSİ 00:00 / 01:00) kapanış baz fiyatı referans alınarak gün içi yüzde değişim hesaplanır.' },
    ],
  },
  'kapalicarsi-harem-farki-nedir': {
    slug: 'kapalicarsi-harem-farki-nedir',
    title: 'Kapalıçarşı Altın Fiyatları ile Harem / Serbest Piyasa Farkı Nedir?',
    metaTitle: 'Kapalıçarşı ve Harem Altın Farkı Nedir? Canlı Karşılaştırma',
    description: 'Kapalıçarşı kuyumcu ekranı ile Harem Altın / Serbest Piyasa toptan fiyatları arasındaki farkın nedenleri ve canlı kıyaslama.',
    category: 'Fiyat Analizleri',
    readingTime: '3 dk okuma',
    assetSlug: 'gram-altin',
    badge: 'Piyasa Karşılaştırma',
    quickAnswer: 'Harem Altın ve serbest piyasa ekranları İstanbul toptan ticaret kotasyonunu dar makasla yansıtır; Kapalıçarşı / Kuyumcular Odası ekranı ise fiziki teslimat, stok ve perakende kuyumcu maliyetini içerdiği için satış tarafında hafifçe daha yüksek seyredebilir.',
    intro: 'Ana sayfamızdaki "Piyasa Karşılaştırma" sekmesinde yer alan Kapalıçarşı ve Serbest Piyasa / Harem kotasyonları arasındaki farkın neden oluştuğunu keşfedin.',
    sections: [
      {
        heading: 'Toptan Ekran Fiyatı ile Perakende Kuyumcu Ekranı',
        paragraphs: [
          'Harem Altın veya serbest piyasa toptan ekranları genellikle İstanbul toptan altın ticaretinin referans kotasyonlarını gösterir ve alış-satış makası çok dardır.',
          'Kapalıçarşı Kuyumcular Odası ekranı ise perakende işlem maliyetlerini, sigorta, nakliye ve fiziki stok riskini içerdiği için satış tarafında toptan ekranın biraz üzerinde fiyatlanabilir.',
        ],
      },
      {
        heading: 'Hangisini Referans Almalısınız?',
        paragraphs: [
          'Fiziki altın alım-satımı için kuyumcu dükkanına gidecekseniz Kapalıçarşı / Kuyumcular Odası ekranı gerçek işlem fiyatına daha yakındır. Küresel trendi ve toptan baz değeri görmek içinse Serbest Piyasa sekmesini izleyebilirsiniz.',
        ],
      },
    ],
    faqs: [
      { q: 'Kuyumcuda neden ekrandakinden farklı fiyat çıkabiliyor?', a: 'Kuyumcular arası fiziki talep yoğunluğu, taksit veya kredi kartı komisyonları ve bölgesel tedarik maliyetleri ekrandaki referans fiyatla küçük farklılıklar yaratabilir.' },
    ],
  },
  'altin-makas-araligi-nedir': {
    slug: 'altin-makas-araligi-nedir',
    title: 'Altın Makas Aralığı (Spread) Nedir ve Nasıl En Aza İndirilir?',
    metaTitle: 'Altında Makas Aralığı Nedir? En Düşük Makaslı Banka ve Kuyumcular',
    description: 'Altın alış ve satış fiyatı arasındaki makas farkı nedir, bankalarda neden yükselir ve makas maliyetini azaltmanın yolları nelerdir?',
    category: 'Hesaplama & Yatırım',
    readingTime: '4 dk okuma',
    assetSlug: 'gram-altin',
    badge: 'Yatırımcı Sözlüğü',
    quickAnswer: 'Altın makas aralığı = Satış Fiyatı − Alış Fiyatı farkıdır. En düşük makas, hafta içi Türkiye piyasa saatlerinde (10:00 – 16:30) likiditenin yüksek olduğu zamanlarda elde edilir.',
    intro: 'Altın alım-satımında gizli maliyet olarak bilinen makas (spread) kavramını ve doğru işlem zamanlamasıyla nasıl tasarruf edeceğinizi öğrenin.',
    sections: [
      {
        heading: 'Makas (Alış-Satış Farkı) Nasıl Hesaplanır?',
        paragraphs: [
          'Makas aralığı = Satış Fiyatı − Alış Fiyatı formülüyle hesaplanır. Yüzdesel makası ise `(Makas / Satış Fiyatı) × 100` şeklinde hesaplayarak farklı varlıkların veya bankaların maliyetini adil biçimde kıyaslayabilirsiniz.',
        ],
      },
      {
        heading: 'Makas Maliyetini Düşürmenin 3 Altın Kuralı',
        paragraphs: [
          '1) Banka işlemlerini piyasanın açık olduğu hafta içi 09:30 – 17:00 saatleri arasında gerçekleştirin.\n2) Ana sayfamızdaki Banka Gram Altın tablosundan en düşük makaslı bankayı kontrol edin.\n3) Fiziki alımlarda yüksek işçilikli takılar yerine darphane sikkesi (Ata/Cumhuriyet) veya 24 ayar has gram tercih edin.',
        ],
      },
    ],
    faqs: [
      { q: 'En düşük altın makası hangi saatlerde olur?', a: 'Genellikle Türkiye bankacılık ve İstanbul Kapalıçarşı piyasasının aynı anda açık olduğu hafta içi 10:00 – 16:30 arası makas aralıkları en dar seviyesine iner.' },
    ],
  },
};

export const ALL_GUIDE_SLUGS = Object.keys(SEO_GUIDES);
