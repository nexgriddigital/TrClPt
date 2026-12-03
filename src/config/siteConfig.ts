/**
 * ============================================================================
 * İLİK DÜĞMECİ DÜKKAN — MERKEZİ İÇERİK VE İLETİŞİM AYARLARI
 * ============================================================================
 * Dükkan adı, telefon/WhatsApp numarası, adres, çalışma saatleri, Google puanı,
 * düğme koleksiyonu, hizmetler ve rehber yazılarını yalnızca bu dosyadan
 * düzenleyebilirsiniz.
 * ============================================================================
 */

import buttonsMotherOfPearlImg from '../assets/images/buttons_mother_of_pearl_1796313203964.webp';
import buttonsHornTortoiseImg from '../assets/images/buttons_horn_tortoise_1796313204343.webp';
import buttonsBrassMetalImg from '../assets/images/buttons_brass_metal_1796313203311.webp';
import buttonsShowcaseCounterImg from '../assets/images/buttons_showcase_counter_1796313203118.webp';
import galleryButtonCollectionImg from '../assets/images/gallery_button_collection_1796312756334.webp';
import galleryCoveredButtonsImg from '../assets/images/gallery_covered_buttons_1796312758933.webp';
import galleryButtonholeStitchImg from '../assets/images/gallery_buttonhole_stitch_1796312757446.webp';
import gallerySnapsRivetsImg from '../assets/images/gallery_snaps_rivets_1796312757681.webp';

export interface ServiceItem {
  number: string;
  title: string;
  summary: string;
  detail: string;
  featured?: boolean;
}

export interface ProcessStep {
  number: string;
  title: string;
  description: string;
}

export interface PrincipleItem {
  number: string;
  title: string;
  description: string;
}

export type GalleryCategory =
  | 'Tümü'
  | 'Sedef & Doğal'
  | 'Boynuz & Korozo'
  | 'Metal & Pirinç'
  | 'Kaplama & İlik';

export interface GalleryItem {
  id: string;
  src: string;
  alt: string;
  title: string;
  category: Exclude<GalleryCategory, 'Tümü'>;
  toneNote: string;
  toneSwatches: string[];
}

export interface GuideArticle {
  id: string;
  category: string;
  readTime: string;
  title: string;
  excerpt: string;
  paragraphs: string[];
  tip: string;
}

export interface HeroButtonSpecimen {
  id: string;
  label: string;
  material: string;
  diameter: string;
  holes: 2 | 4 | 0;
  fill: string;
  rim: string;
  thread: string;
  backdropSrc: string;
  backdropAlt: string;
}

export interface ButtonTypeOption {
  id: 'sedef' | 'boynuz' | 'kaplama' | 'citcit';
  label: string;
  description: string;
  holes: 2 | 4 | 0;
  rimStyle: 'pearl' | 'horn' | 'covered' | 'metal';
}

export interface ButtonSizeOption {
  id: string;
  mm: number;
  label: string;
  usage: string;
}

export interface ButtonColorOption {
  id: string;
  label: string;
  fill: string;
  rim: string;
  thread: string;
}

export interface FabricSwatchOption {
  id: string;
  label: string;
  bg: string;
  border: string;
}

export const SITE_CONFIG = {
  // 1. Marka ve Temel Bilgiler
  brandName: 'İlik Düğmeci Dükkan',
  tagline: 'Seçkin düğme çeşitleri, ilik açma ve dikim atölyesi',
  locationShort: 'Kağıthane / İstanbul',

  // 2. İletişim Bilgileri
  contact: {
    phoneDisplay: '0544 224 66 28',
    phoneHref: 'tel:+905442246628',
    // WhatsApp bağlantısı için ülke kodu ile boşluksuz rakam
    whatsappNumber: '905442246628',
    address: 'Çağlayan, Cihanşah Sk no:21c, 34413 Kağıthane/İstanbul',
    workingHours: '',
    googleMapsUrl:
      'https://www.google.com/maps/search/?api=1&query=%C3%87a%C4%9Flayan%2C+Cihan%C5%9Fah+Sk+no%3A21c%2C+34413+Ka%C4%9F%C4%B1thane%2F%C4%B0stanbul',
    googleRatingPlaceholder: 'Atölye Konumu',
    googleRatingScore: null as string | null,
    googleReviewNote: 'Çağlayan, Cihanşah Sk no:21c, 34413 Kağıthane/İstanbul',
  },

  // 3. Navigasyon Bağlantıları
  navigation: [
    { id: 'hakkimizda', label: 'Hakkımızda', href: '#hakkimizda' },
    { id: 'surec', label: 'Süreç', href: '#surec' },
    { id: 'ilkeler', label: 'İlkeler', href: '#ilkeler' },
    { id: 'rehber', label: 'Rehber', href: '#rehber' },
    { id: 'iletisim', label: 'İletişim', href: '#iletisim' },
  ],

  // 4. Kahraman (Hero) Etkileşimli Düğme Kartelası Örnekleri
  heroSpecimens: [
    {
      id: 'sedef-15',
      label: 'Sedef',
      material: 'Doğal Sedef · Gömlek ve bluz için parlak sedef',
      diameter: '15 mm',
      holes: 2,
      fill: '#DFD6C7',
      rim: '#F6F1E7',
      thread: '#C9A25F',
      backdropSrc: buttonsMotherOfPearlImg,
      backdropAlt: 'Koyu kadife zemin üzerinde iki ve dört delikli doğal sedef gömlek düğmeleri',
    },
    {
      id: 'boynuz-20',
      label: 'Boynuz',
      material: 'Kehribar Boynuz · Ceket ve blazer için damarlı boynuz',
      diameter: '20 mm',
      holes: 4,
      fill: '#6E3E1E',
      rim: '#B7783D',
      thread: '#E2C58A',
      backdropSrc: buttonsHornTortoiseImg,
      backdropAlt: 'Koyu taş zemin üzerinde koyu espresso, kehribar ve zeytin tonlarında boynuz ve korozo düğmeler',
    },
    {
      id: 'pirinc-22',
      label: 'Pirinç',
      material: 'Antik Pirinç · Kaban ve ceket için fırçalanmış metal',
      diameter: '22 mm',
      holes: 4,
      fill: '#7E6131',
      rim: '#CDA460',
      thread: '#E5CA94',
      backdropSrc: buttonsBrassMetalImg,
      backdropAlt: 'Lacivert yün kumaş üzerinde antik pirinç, bronz ve koyu metal ceket düğmeleri',
    },
    {
      id: 'kaplama-18',
      label: 'Kaplama',
      material: 'Kumaş Kaplama · Kendi kumaşınızdan özel kalıp düğme',
      diameter: '18 mm',
      holes: 0,
      fill: '#3B302A',
      rim: '#9E8B78',
      thread: '#CDA460',
      backdropSrc: galleryCoveredButtonsImg,
      backdropAlt: 'Geleneksel el presinde krem keten kumaştan kaplama düğme hazırlanışı',
    },
  ] as HeroButtonSpecimen[],

  // 5. Yatay Kayan Şerit Öğeleri
  marqueeItems: [
    'Sedef düğme',
    'Boynuz & korozo',
    'Kaplama düğme',
    'Metal & pirinç',
    'İlik açma',
    'Düğme dikme',
    'Çıtçıt & perçin',
  ],

  // 6. Hakkımızda Bölümü
  about: {
    title: 'Doğru düğme, giysinin karakterini tamamlar.',
    story:
      'İlik Düğmeci Dükkan; sedeften doğal boynuza, korozodan antik pirince ve kumaş kaplama çeşitlere kadar yüzlerce düğmeyi bir arada sunan, aynı zamanda ilik açma ve sağlam dikimi aynı çatı altında yapan bir düğme ve terzi atölyesidir.',
    secondaryStory:
      'İster eksik tek bir düğmeyi kumaşınıza en yakın tonda tamamlamak isteyin, ister ceket veya gömlek seriniz için bütün bir takım seçin; her düğmeyi kumaş ağırlığı, renk tonu ve ilik ölçüsüyle birlikte değerlendiriyoruz.',
    image: {
      src: buttonsShowcaseCounterImg,
      alt: 'İlik Düğmeci Dükkan tezgahında fildişinden kehribara, pirinçten siyaha renk sırasıyla dizilmiş düğme tepsileri',
    },
    facts: [
      {
        label: 'Geniş düğme arşivi',
        value: 'Sedef, boynuz, korozo, ahşap, metal ve özel kaplama çeşitleri',
      },
      {
        label: 'Ton ve ölçü uyumu',
        value: 'Kumaş örneğinize göre milimetrik çap ve renk eşleştirme',
      },
      {
        label: 'Satış ve işçilik bir arada',
        value: 'Beğendiğiniz düğme için aynı anda ilik açma ve sağlam dikim',
      },
    ],
  },

  // 7. Hizmetlerimiz (Düğme satışı + tamamlayıcı işçilik)
  services: [
    {
      number: '01',
      title: 'Düğme Çeşitleri ve Eşleştirme',
      summary: 'Gömlek, ceket, kaban ve triko için sedef, boynuz, korozo, ahşap ve metal düğmeler.',
      detail: 'Eksik tek düğme tamamlama veya tüm giysi için takım halinde yenileme.',
      featured: true,
    },
    {
      number: '02',
      title: 'Kumaş Kaplama Düğme',
      summary: 'Kendi kumaşınızdan farklı çap ve bombeliklerde kalıplı kaplama düğme üretimi.',
      detail: 'Elbise, gelinlik, abiye, ceket ve döşemelik kumaşlara uygun temiz pres.',
    },
    {
      number: '03',
      title: 'İlik Açma',
      summary: 'Seçtiğiniz düğmenin çapına tam uyumlu düz ilik ve ceket yakası göz iliği.',
      detail: 'Kumaş dokusunu koruyan sıkı kenar sargısı ve temiz ilik kesimi.',
    },
    {
      number: '04',
      title: 'Düğme Dikme ve Güçlendirme',
      summary: 'Kumaşı çekmeyen, kopmaya dirençli iplik saplı dikim ve karşılık düğmesi.',
      detail: '2 delikli, 4 delikli veya ayaklı düğmelerde çapraz ve paralel dikim.',
    },
    {
      number: '05',
      title: 'Çıtçıt, Kuşgözü ve Perçin',
      summary: 'Kot, mont, parka ve çantalar için paslanmaz ve antik pirinç metal aksesuarlar.',
      detail: 'Kalın dokulara uygun kalıp çakımı ve sökülen parçaların yenilenmesi.',
    },
    {
      number: '06',
      title: 'Terzi ve Atölye Seri Temini',
      summary: 'Butik üreticiler, modaevleri ve terzihaneler için adetli düğme satışı ve fason dikim.',
      detail: 'Numune kartelası hazırlığı, renk tonu sürekliliği ve düzenli teslimat.',
      featured: true,
    },
  ] as ServiceItem[],

  // 8. Çalışma Süreci (5 Adım)
  processSteps: [
    {
      number: '01',
      title: 'Kumaşı veya ürünü getirin',
      description: 'Giysinizi ya da kumaş parçanızı getirin; uzaktaysanız WhatsApp üzerinden fotoğraf paylaşın.',
    },
    {
      number: '02',
      title: 'Düğme ve renk tonu seçimi',
      description: 'Kumaşın dokusuna uygun malzemeyi (sedef, boynuz, metal, kaplama), çapı ve renk tonunu seçin.',
    },
    {
      number: '03',
      title: 'Ölçü ve işaretleme',
      description: 'Düğme çapına göre ideal ilik boyu belirlenir; tüm aralıklar cetvelle eşit işaretlenir.',
    },
    {
      number: '04',
      title: 'İlik açma ve dikim',
      description: 'İlikler temizce açılır ve düğmeler kumaş kalınlığına uygun sap payıyla sağlamca dikilir.',
    },
    {
      number: '05',
      title: 'Kontrol ve teslim',
      description: 'Her düğmenin ilikten rahat geçişi kontrol edilir, yedek düğmesiyle birlikte teslim edilir.',
    },
  ] as ProcessStep[],

  // 9. Çalışma İlkeleri (4 İlke)
  principles: [
    {
      number: '01',
      title: 'Malzeme kalitesi',
      description: 'Yıkamaya ve ütüye dayanıklı doğal sedef, boynuz, korozo ve kaliteli metal alaşımlar sunarız.',
    },
    {
      number: '02',
      title: 'Renk ve doku uyumu',
      description: 'Düğmeyi tek başına değil, kumaşın ışığı ve rengiyle yan yana koyarak eşleştiririz.',
    },
    {
      number: '03',
      title: 'Ölçüde tutarlılık',
      description: 'İlik boyu ile düğme çapı milimetrik uyum içinde olur; ne bol kalır ne zor geçer.',
    },
    {
      number: '04',
      title: 'Net söz, zamanında teslim',
      description: 'Stok, özel kaplama süresi ve teslim saatini baştan açıkça paylaşırız.',
    },
  ] as PrincipleItem[],

  // 10. Galeri / Düğme Koleksiyonu (8 Kare, Malzeme Filtreli ve Ton Örnekli)
  gallery: [
    {
      id: 'g1',
      src: buttonsMotherOfPearlImg,
      alt: 'Koyu kadife üzerinde yanardöner beyaz ve krem tonlarında iki ve dört delikli doğal sedef gömlek düğmeleri',
      title: 'Doğal Sedef Gömlek Düğmeleri',
      category: 'Sedef & Doğal',
      toneNote: 'İnci beyazı, sıcak fildişi ve şampanya yansımalar',
      toneSwatches: ['#F4EFE6', '#E1D6C3', '#C9BFA9'],
    },
    {
      id: 'g2',
      src: buttonsHornTortoiseImg,
      alt: 'Koyu taş zemin üzerinde kumpasla ölçülmüş koyu espresso boynuz, bal kehribar ve zeytin korozo ceket düğmeleri',
      title: 'Boynuz, Kehribar ve Korozo Serisi',
      category: 'Boynuz & Korozo',
      toneNote: 'Espresso kahve, bal kehribar ve mat zeytin tonları',
      toneSwatches: ['#2B211B', '#9D5B26', '#7A734E'],
    },
    {
      id: 'g3',
      src: buttonsBrassMetalImg,
      alt: 'Lacivert yün kumaş üzerinde antik pirinç, yanık bronz ve füme metal blazer ve kaban düğmeleri',
      title: 'Antik Pirinç ve Bronz Ceket Düğmeleri',
      category: 'Metal & Pirinç',
      toneNote: 'Fırçalanmış pirinç, yanık bronz ve koyu füme',
      toneSwatches: ['#C8A055', '#5C4028', '#3B4148'],
    },
    {
      id: 'g4',
      src: galleryButtonCollectionImg,
      alt: 'Koyu arduvaz tepside sedef, doğal boynuz, mat ceviz ve işlemeli pirinç düğme çeşitleri',
      title: 'Karma Malzeme ve Ölçü Kartelası',
      category: 'Sedef & Doğal',
      toneNote: 'Doğal ceviz, sedef, damarlı boynuz ve eskitme altın',
      toneSwatches: ['#EFEAE0', '#6E5A47', '#A58344'],
    },
    {
      id: 'g5',
      src: galleryCoveredButtonsImg,
      alt: 'Döküm düğme presi ile fildişi keten kumaştan özel kaplama düğme hazırlayan usta',
      title: 'Özel Kalıp Kumaş Kaplama Düğme',
      category: 'Kaplama & İlik',
      toneNote: 'Giysinizin kendi kumaşından birebir renk uyumu',
      toneSwatches: ['#DDD4C4', '#8B7965', '#2E2B27'],
    },
    {
      id: 'g6',
      src: galleryButtonholeStitchImg,
      alt: 'Lacivert yün ceket yakasında altın ipek iplikle açılmış temiz göz ilik detayı',
      title: 'İpek İplikli Göz İlik İşçiliği',
      category: 'Kaplama & İlik',
      toneNote: 'Düğme tonuyla eşleşen sıkı kenar ipliği',
      toneSwatches: ['#1E2738', '#C9A25F', '#8D6E3B'],
    },
    {
      id: 'g7',
      src: gallerySnapsRivetsImg,
      alt: 'Kot ve kanvas kumaş köşesinde antik pirinç çıtçıt ve bakır perçin uygulaması',
      title: 'Pirinç Çıtçıt ve Bakır Perçinler',
      category: 'Metal & Pirinç',
      toneNote: 'Eskitme pirinç ve ham bakır metal tonları',
      toneSwatches: ['#9D7F44', '#A85D3B', '#202B3D'],
    },
    {
      id: 'g8',
      src: buttonsShowcaseCounterImg,
      alt: 'Renk tonlarına göre ahşap bölmelerde dizilmiş yüzlerce düğme çeşidinin yer aldığı dükkan tezgahı',
      title: 'Renk Sıralı Düğme Tezgâhı',
      category: 'Boynuz & Korozo',
      toneNote: 'Fildişinden kehribara, pirinçten obsidyene tam skala',
      toneSwatches: ['#ECE5D7', '#B87431', '#1B1C1E'],
    },
  ] as GalleryItem[],

  // 11. Rehber / Kısa Bilgi Yazıları
  guides: [
    {
      id: 'dogru-dugme',
      category: 'Malzeme Rehberi',
      readTime: '3 dk okuma',
      title: 'Doğru düğme nasıl seçilir?',
      excerpt: 'Kumaş ağırlığına göre sedef, boynuz, korozo ve kaplama düğme seçerken dikkat edilmesi gereken pratik ölçüler.',
      paragraphs: [
        'Düğme seçimi yalnızca görsel bir tercih değildir; kumaşın ağırlığını taşıyabilecek bir form seçilmediğinde zamanla patta sarkma veya yırtılma görülür. İnce poplin ve keten gömleklerde hafif sedef düğmeler kumaşın akışını bozmaz.',
        'Yün ceketlerde ve kaşe kabanlarda ise doğal boynuz veya korozo düğmeler hem kalın kumaş dokusuyla dengelenir hem de parmakla tutuşu kolaylaştırır. Ceket önünde genellikle 20–22 mm, kol ağzında 15 mm ölçü tercih edilir.',
        'Elbise veya özel dikim bir ceket için tam kumaş uyumu arandığında, giysinin kendi parçasından hazırlanan kaplama düğmeler en temiz bütünlüğü sağlar.',
      ],
      tip: 'Elinizde tek bir örnek düğme kaldıysa, yeni takım seçerken düğmeyi mutlaka gün ışığında kumaşın yanına koyarak karşılaştırın.',
    },
    {
      id: 'gomlekte-ilik',
      category: 'İlik Tekniği',
      readTime: '3 dk okuma',
      title: 'Gömlekte ilik nasıl açılır?',
      excerpt: 'Gömlek patında iliğin yönü, düğme çapına göre uzunluk hesabı ve kumaşı yıpratmadan temiz kesim püf noktaları.',
      paragraphs: [
        'Klasik bir gömlekte ön pat ilikleri dikey açılırken, yaka ayağı ve yaka ucu ilikleri yatay yönde açılır. Bunun sebebi çekme kuvvetinin yönüdür: yatay gerilimde düğmenin kayıp açılmasını önlemek için ilik kuvvet doğrultusuna paralel tutulur.',
        'Doğru ilik uzunluğu genellikle düğmenin çapına düğmenin kalınlığı eklenerek bulunur. Örneğin 11 mm düz bir sedef gömlek düğmesi için 13–14 mm civarında temiz bir ilik idealdir; gereğinden uzun ilik düğmenin kendiliğinden çözülmesine yol açar.',
        'İlik sargısı tamamlandıktan sonra ortadaki kumaş, dikiş ipliklerine dokunmayan keskin bir ilik bıçağıyla tek hamlede açılmalıdır.',
      ],
      tip: 'Manşet ve yaka uçlarındaki ilk ilikler en çok gerilen noktalardır; bu bölgelerde biraz daha sıkı punteriz dikişi ömrü uzatır.',
    },
    {
      id: 'dugme-dusmesi',
      category: 'Bakım & Onarım',
      readTime: '3 dk okuma',
      title: 'Düğme düşmesini önlemek için ipucu',
      excerpt: 'Kalın kumaşlarda iplik sapı bırakmanın önemi ve sökülmeye başlayan bir düğmeyi kumaşa zarar vermeden kurtarma yolu.',
      paragraphs: [
        'Düğmelerin çabuk gevşemesinin en yaygın nedeni, düğmenin kumaşa sıfır sıkılıkta dikilmesidir. Kumaş kalınlaştıkça iliğin oturacağı boşluk kalmaz ve her iliklemede iplik sürtünerek aşınır.',
        'Bunu önlemek için dikim sırasında düğme ile kumaş arasında 1,5–3 mm kadar iplik sapı (boyun) bırakılır ve etrafı birkaç tur sarılarak sabitlenir. Bu sayede düğme ilik içinde rahat döner, kumaş da büzülmez.',
        'Bir düğmenin ipliğinin gevşediğini fark ettiğinizde tamamen düşmesini beklemeden güçlendirmek, kumaş dokusunda delik açılmasını önler.',
      ],
      tip: 'Kaban ve ceketlerde iç taraftan küçük bir destek (karşılık) düğmesiyle dikim yapılması, ön yüzdeki kumaşın yırtılmasını engeller.',
    },
  ] as GuideArticle[],

  // 12. İnteraktif "Düğme Seçici" Konfigürasyon Seçenekleri
  buttonConfigurator: {
    types: [
      {
        id: 'sedef',
        label: 'Sedef (Gömlek)',
        description: 'İnce, hafif ve yanardöner doğal sedef',
        holes: 2,
        rimStyle: 'pearl',
      },
      {
        id: 'boynuz',
        label: 'Boynuz / Korozo',
        description: 'Damarlı ve kalın kenarlı klasik ceket düğmesi',
        holes: 4,
        rimStyle: 'horn',
      },
      {
        id: 'kaplama',
        label: 'Kumaş Kaplama',
        description: 'Kendi kumaşınızla kaplanmış özel kalıp',
        holes: 0,
        rimStyle: 'covered',
      },
      {
        id: 'citcit',
        label: 'Metal / Çıtçıt',
        description: 'Blazer, mont ve kot için sağlam metal',
        holes: 0,
        rimStyle: 'metal',
      },
    ] as ButtonTypeOption[],
    sizes: [
      { id: '11', mm: 11, label: '11 mm', usage: 'Yaka & Manşet' },
      { id: '15', mm: 15, label: '15 mm', usage: 'Gömlek & Kol' },
      { id: '20', mm: 20, label: '20 mm', usage: 'Ceket Önü' },
      { id: '25', mm: 25, label: '25 mm', usage: 'Kaban & Palto' },
    ] as ButtonSizeOption[],
    colors: [
      {
        id: 'sedef-fildisi',
        label: 'Krem Sedef',
        fill: '#DDD4C3',
        rim: '#F5F0E6',
        thread: '#B8AD99',
      },
      {
        id: 'kehribar',
        label: 'Bal Kehribar',
        fill: '#8E4E21',
        rim: '#C87C3D',
        thread: '#E5C48D',
      },
      {
        id: 'pirinc',
        label: 'Antik Pirinç',
        fill: '#8A6B37',
        rim: '#CDA460',
        thread: '#E8CC95',
      },
      {
        id: 'kestane',
        label: 'Kestane Boynuz',
        fill: '#42291D',
        rim: '#6B4634',
        thread: '#DEC7A4',
      },
      {
        id: 'zeytin',
        label: 'Zeytin Korozo',
        fill: '#5D583B',
        rim: '#878058',
        thread: '#DFD2B0',
      },
      {
        id: 'fume',
        label: 'Koyu Füme',
        fill: '#282A30',
        rim: '#484C56',
        thread: '#CDA460',
      },
      {
        id: 'lacivert',
        label: 'Gece Laciverti',
        fill: '#182438',
        rim: '#304568',
        thread: '#D4B475',
      },
    ] as ButtonColorOption[],
    fabrics: [
      {
        id: 'lacivert-yun',
        label: 'Lacivert Yün',
        bg: '#161E2C',
        border: 'rgba(130, 155, 200, 0.22)',
      },
      {
        id: 'antrasit-kase',
        label: 'Antrasit Kaşe',
        bg: '#1D1D1F',
        border: 'rgba(255, 255, 255, 0.14)',
      },
      {
        id: 'krem-keten',
        label: 'Krem Keten',
        bg: '#C7BDA9',
        border: 'rgba(60, 50, 38, 0.28)',
      },
      {
        id: 'bordo-kadife',
        label: 'Bordo Kadife',
        bg: '#3B1820',
        border: 'rgba(210, 145, 160, 0.22)',
      },
    ] as FabricSwatchOption[],
  },
};

/**
 * WhatsApp mesaj bağlantısı oluşturucu
 */
export function buildWhatsAppUrl(message: string): string {
  const cleanNumber = SITE_CONFIG.contact.whatsappNumber.replace(/\D/g, '');
  const encoded = encodeURIComponent(message);
  return `https://wa.me/${cleanNumber}?text=${encoded}`;
}
