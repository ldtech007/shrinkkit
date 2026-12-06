import type { LocaleCode } from './locales';

export interface DemoStepCopy {
  badge: string;
  title: string;
  desc: string;
  checks: string[];
}

export interface UiCopy {
  seoTitle: string;
  seoDescription: string;
  navGuides: string;
  navHow: string;
  navPricing: string;
  navGetApp: string;
  heroPill: string;
  heroTitle: string;
  heroLead: string;
  ctaAppStoreSmall: string;
  ctaExploreGuides: string;
  ctaDownloadNow: string;
  heroChips: string[];
  demoAriaLabel: string;
  demoPause: string;
  demoPlay: string;
  demoSteps: DemoStepCopy[];
  howEyebrow: string;
  howTitle: string;
  howSub: string;
  howSteps: { title: string; desc: string }[];
  mode1Tag: string;
  mode1Title: string;
  mode1Desc: string;
  mode2Tag: string;
  mode2Title: string;
  mode2Desc: string;
  honestyTitle: string;
  honestyItems: string[];
  guidesEyebrow: string;
  guidesTitle: string;
  guidesSub: string;
  catAll: string;
  catCompression: string;
  catSharing: string;
  catFormats: string;
  catStorage: string;
  catCompare: string;
  guideCountTemplate: string;
  guideChecklistTitle: string;
  keepReading: string;
  calloutTitle: string;
  calloutDesc: string;
  pricingEyebrow: string;
  pricingTitle: string;
  numbersTitle: string;
  numbersDesc: string;
  numbersItems: { value: string; label: string }[];
  proTitle: string;
  proDesc: string;
  planYearlyName: string;
  planYearlySub: string;
  planLifetimeName: string;
  planLifetimeSub: string;
  planMonthlyName: string;
  planMonthlySub: string;
  faqTitle: string;
  faqs: { q: string; a: string }[];
  footerTagline: string;
  footerPrivacy: string;
  footerTerms: string;
  footerDownload: string;
}

const EN: UiCopy = {
  seoTitle: 'ShrinkKit — On-Device Video & Photo Compressor for iPhone',
  seoDescription:
    'Shrink 4K HDR videos by up to 85% on iPhone without losing dates, GPS, or albums. Exact MB presets for Discord & Email, 3s split preview, 100% offline.',
  navGuides: 'Guides',
  navHow: 'How it works',
  navPricing: 'Pricing',
  navGetApp: 'Get the app',
  heroPill: '100% On-Device • Zero Cloud Upload',
  heroTitle: 'ShrinkKit — 4K video & photo compressor on iPhone',
  heroLead:
    'Shrink 4K HDR videos and bloated photo libraries locally with Apple VideoToolbox. Hit exact 10 MB Discord or 25 MB Email limits, preview quality with a 3-second split curtain, and keep every date, GPS tag, and album.',
  ctaAppStoreSmall: 'Download on the',
  ctaExploreGuides: 'Browse 15 guides',
  ctaDownloadNow: 'Get ShrinkKit on App Store',
  heroChips: ['iOS 17+', '4K & 10-bit HDR', 'Keeps Dates & GPS', 'Zero Ads'],
  demoAriaLabel: 'ShrinkKit 4-step workflow preview',
  demoPause: '❚❚ Pause demo',
  demoPlay: '▶ Play demo',
  demoSteps: [
    {
      badge: 'Step 1 • Find Heavy Files',
      title: 'Sort by Largest Video First',
      desc: 'Spot 4K/60fps clips and HDR giants immediately — or pick privately via PhotosPicker and Files without granting full library access.',
      checks: ['Largest First', '4K & HDR Badges', 'Private Picker Option'],
    },
    {
      badge: 'Step 2 • Smart or Exact MB',
      title: 'Pick Quality or Target Size',
      desc: 'Use Smart Compress to save 70–85%, or tap Discord 10 MB, Email 25 MB, WhatsApp, or custom MB with HEVC / H.264 & HDR controls.',
      checks: ['Discord 10 MB', 'Email 25 MB', 'Keep 10-bit HDR'],
    },
    {
      badge: 'Step 3 • 3-Second Split Preview',
      title: 'Verify Quality Before Encoding',
      desc: 'Scrub a 3-second side-by-side curtain preview first. Built-in anti-bloat guardrails skip files that are already optimal.',
      checks: ['Live Split Curtain', 'Anti-Bloat Guardrail', 'VideoToolbox Hardware'],
    },
    {
      badge: 'Step 4 • Safe Space Cleanup',
      title: 'Keep Dates, GPS & Albums Intact',
      desc: 'Every compressed video keeps its original shooting date, location, Favorites, and album links before moving originals to Recently Deleted.',
      checks: ['Metadata Migrated', 'Album Links Kept', 'Live Activity Progress'],
    },
  ],
  howEyebrow: 'How it works',
  howTitle: 'Four steps from full storage to gigabytes freed.',
  howSub: 'Built around native Apple VideoToolbox & Vision frameworks — fast, cool, and 100% offline on your iPhone or iPad.',
  howSteps: [
    {
      title: 'Scan or pick privately',
      desc: 'Browse your library sorted by file size, or use zero-permission PhotosPicker and Files import.',
    },
    {
      title: 'Choose Smart or Exact MB',
      desc: 'Shrink 4K clips with Smart presets or target Discord 10 MB, Email 25 MB, or custom MB.',
    },
    {
      title: 'Preview 3s split & encode',
      desc: 'Compare original vs. compressed side by side before running hardware-accelerated HEVC or H.264.',
    },
    {
      title: 'Safely delete originals',
      desc: 'Verify playback and metadata migration, then move originals to iOS Recently Deleted in one tap.',
    },
  ],
  mode1Tag: 'Single Video & Exact Size',
  mode1Title: 'Hit Discord, Email & WhatsApp limits fast',
  mode1Desc:
    'Pick exact MB targets (10 MB, 25 MB, or custom), toggle 10-bit HDR vs. SDR tone-mapping, and share straight from the iOS Share Sheet Extension.',
  mode2Tag: 'Space Saver & Photo Cleanup',
  mode2Title: 'Batch shrink videos, Live Photos & duplicates',
  mode2Desc:
    'Batch-compress your largest 4K videos with Dynamic Island progress, trim Live Photo video streams, compress HEIC/JPG photos, and clean similar bursts.',
  honestyTitle: 'Built for trust — zero dark patterns',
  honestyItems: [
    '100% on-device processing: your videos and photos never leave your iPhone.',
    'Anti-bloat guardrail: if a file is already efficiently encoded, ShrinkKit skips it instead of wasting battery or inflating size.',
    'No ads, no watermarks, and no forced weekly subscriptions — free daily quota included from day one.',
  ],
  guidesEyebrow: 'Compression & Storage Guides',
  guidesTitle: 'Everything you need to shrink videos & free iPhone space.',
  guidesSub: 'Practical, spec-accurate guides for 4K HDR, Discord/Email limits, HEVC vs. H.264, and iCloud storage savings.',
  catAll: 'All guides',
  catCompression: 'Video Compression',
  catSharing: 'Social & Email Limits',
  catFormats: 'Codecs & HDR',
  catStorage: 'iPhone Storage & Photos',
  catCompare: 'Privacy & Comparisons',
  guideCountTemplate: 'Showing {shown} of {total} guides',
  guideChecklistTitle: 'Pre-compression checklist',
  keepReading: 'Keep reading',
  calloutTitle: 'Reclaim gigabytes on your iPhone today.',
  calloutDesc: 'Download ShrinkKit free on the App Store — no account, no ads, no watermarks.',
  pricingEyebrow: 'Transparent Pricing',
  pricingTitle: 'Free daily compressions. Simple Pro options.',
  numbersTitle: 'Why ShrinkKit works better',
  numbersDesc: 'Designed for real iPhone cameras — 4K/60fps, Dolby Vision HDR, ProRAW, and Live Photos.',
  numbersItems: [
    { value: '70–85%', label: 'Typical size reduction on 4K iPhone videos' },
    { value: '100%', label: 'On-device processing via Apple VideoToolbox' },
    { value: '0', label: 'Ads, watermarks, or cloud uploads' },
    { value: '3s', label: 'Interactive split preview before full export' },
  ],
  proTitle: 'ShrinkKit Pro',
  proDesc: 'Start free with 3 video + 3 photo compressions on Day 1 (then 1/day). Upgrade anytime for unlimited batch compression and all tools.',
  planYearlyName: 'Annual Pro',
  planYearlySub: 'Unlimited batch compression, Space Saver & all tools',
  planLifetimeName: 'Lifetime Pro',
  planLifetimeSub: 'Pay once, own ShrinkKit Pro forever',
  planMonthlyName: 'Monthly Pro',
  planMonthlySub: 'Flexible month-to-month access',
  faqTitle: 'Frequently asked questions',
  faqs: [
    {
      q: 'Does ShrinkKit upload my videos to a server?',
      a: 'No. Every video compression, photo resize, Live Photo trim, and similar-photo scan runs 100% locally on your iPhone or iPad using Apple frameworks.',
    },
    {
      q: 'Will compressed videos lose their original date, GPS location, or albums?',
      a: 'No. ShrinkKit migrates the original creationDate, GPS coordinates, Favorite status, and Photo Album memberships to the compressed copy. You can also toggle GPS stripping on when exporting for social sharing.',
    },
    {
      q: 'Why do some apps make HDR iPhone videos look washed out or gray?',
      a: 'Many compressors strip or mishandle 10-bit Dolby Vision / HLG color profiles. ShrinkKit lets you either preserve native 10-bit HDR or apply proper HDR-to-SDR tone mapping for universal compatibility.',
    },
    {
      q: 'What happens to my original video after compression?',
      a: 'Nothing is deleted automatically. After verifying the new file plays cleanly, you can tap Delete Originals to move the old files into iOS Recently Deleted (recoverable for 30 days).',
    },
  ],
  footerTagline: '100% On-Device Video & Photo Compressor',
  footerPrivacy: 'Privacy Policy',
  footerTerms: 'Terms of Service',
  footerDownload: 'Download on App Store',
};

const JA: UiCopy = {
  ...EN,
  seoTitle: 'ShrinkKit — iPhone向け完全オフライン動画・写真圧縮アプリ',
  seoDescription: '4K HDR動画を画質を保ったまま最大85%圧縮。撮影日時・GPS・アルバムを維持し、Discord 10MBやメール25MBにぴったり調整。100%端末内処理。',
  navGuides: 'ガイド',
  navHow: '使い方',
  navPricing: '料金',
  navGetApp: 'アプリを入手',
  heroPill: '100%端末内処理 • クラウド送信なし',
  heroTitle: 'ShrinkKit — iPhone用 4K動画＆写真圧縮スタジオ',
  heroLead: 'Apple VideoToolboxで4K HDR動画や写真ライブラリをローカル高速圧縮。Discord 10MB・メール25MBの容量制限に対応し、3秒の分割プレビューで画質を確認。撮影日時・GPS・アルバムもそのまま保持します。',
  ctaAppStoreSmall: 'App Storeで',
  ctaExploreGuides: '15本のガイドを見る',
  ctaDownloadNow: 'App StoreでShrinkKitを入手',
  heroChips: ['iOS 17+', '4K & 10-bit HDR', '日時・GPS保持', '広告ゼロ'],
  demoPause: '❚❚ 一時停止',
  demoPlay: '▶ 再生',
  howEyebrow: '使い方',
  howTitle: '4ステップでiPhoneの空き容量を数GB回復。',
  howSub: 'Apple純正VideoToolboxとVisionフレームワークによる高速・省電力・完全オフライン処理。',
  guidesEyebrow: '圧縮・容量節約ガイド',
  guidesTitle: 'iPhoneの動画圧縮とストレージ節約の実践ガイド',
  catAll: 'すべて',
  catCompression: '動画圧縮',
  catSharing: 'SNS・メール制限',
  catFormats: 'コーデック・HDR',
  catStorage: '容量節約・写真整理',
  catCompare: 'プライバシー・比較',
  guideCountTemplate: '{total}件中 {shown}件を表示',
  guideChecklistTitle: '圧縮前チェックリスト',
  keepReading: 'あわせて読む',
  calloutTitle: 'iPhoneの空き容量を今すぐ取り戻そう。',
  calloutDesc: 'App Storeで無料ダウンロード — アカウント不要・広告なし・透かしなし。',
  pricingEyebrow: '料金プラン',
  pricingTitle: '毎日無料で使える。シンプルなProプラン。',
  proTitle: 'ShrinkKit Pro',
  planYearlyName: '年額 Pro',
  planYearlySub: '無制限の一括圧縮・Space Saver・全ツール解放',
  planLifetimeName: '買い切り Pro',
  planLifetimeSub: '一度の購入で永久に利用可能',
  planMonthlyName: '月額 Pro',
  planMonthlySub: 'いつでも解約可能な月額プラン',
  faqTitle: 'よくある質問',
  footerTagline: '100%端末内処理 動画・写真圧縮アプリ',
  footerPrivacy: 'プライバシーポリシー',
  footerTerms: '利用規約',
  footerDownload: 'App Storeでダウンロード',
};

const KO: UiCopy = {
  ...EN,
  seoTitle: 'ShrinkKit — 아이폰 온디바이스 동영상·사진 압축 앱',
  seoDescription: '4K HDR 동영상을 최대 85%까지 화질 손실 없이 압축. 촬영 날짜·GPS·앨범 유지, Discord 10MB 및 이메일 25MB 프리셋 지원, 100% 오프라인.',
  navGuides: '가이드',
  navHow: '사용 방법',
  navPricing: '요금제',
  navGetApp: '앱 받기',
  heroPill: '100% 온디바이스 • 서버 업로드 없음',
  heroTitle: 'ShrinkKit — 아이폰 4K 동영상 & 사진 압축기',
  heroLead: 'Apple VideoToolbox로 4K HDR 동영상과 사진 보관함을 기기 내에서 빠르게 압축하세요. Discord 10MB, 이메일 25MB 맞춤 용량, 3초 분할 미리보기, 원본 날짜·GPS·앨범 보존까지 모두 지원합니다.',
  ctaAppStoreSmall: 'App Store에서',
  ctaExploreGuides: '15개 가이드 보기',
  ctaDownloadNow: 'App Store에서 ShrinkKit 받기',
  heroChips: ['iOS 17+', '4K & 10-bit HDR', '날짜·GPS 보존', '광고 없음'],
  demoPause: '❚❚ 일시정지',
  demoPlay: '▶ 재생',
  howEyebrow: '사용 방법',
  howTitle: '4단계로 아이폰 저장 공간 수십 GB 확보하기.',
  howSub: '네이티브 Apple VideoToolbox 및 Vision 기반의 빠르고 안전한 100% 오프라인 처리.',
  guidesEyebrow: '압축 및 저장 공간 가이드',
  guidesTitle: '아이폰 동영상 압축과 용량 확보 완벽 가이드',
  catAll: '전체',
  catCompression: '동영상 압축',
  catSharing: 'SNS·이메일 제한',
  catFormats: '코덱 & HDR',
  catStorage: '저장 공간·사진 정리',
  catCompare: '프라이버시·비교',
  guideCountTemplate: '총 {total}개 중 {shown}개 표시',
  guideChecklistTitle: '압축 전 체크리스트',
  keepReading: '함께 읽기',
  calloutTitle: '오늘 아이폰 저장 공간을 되찾으세요.',
  calloutDesc: 'App Store에서 무료 다운로드 — 계정 불필요, 광고 없음, 워터마크 없음.',
  pricingEyebrow: '투명한 요금제',
  pricingTitle: '매일 무료 압축 제공. 심플한 Pro 옵션.',
  proTitle: 'ShrinkKit Pro',
  planYearlyName: '연간 Pro',
  planYearlySub: '무제한 일괄 압축, Space Saver 및 모든 도구',
  planLifetimeName: '평생 Pro',
  planLifetimeSub: '한 번 결제로 영구 소장',
  planMonthlyName: '월간 Pro',
  planMonthlySub: '부담 없는 월간 구독',
  faqTitle: '자주 묻는 질문',
  footerTagline: '100% 온디바이스 동영상·사진 압축기',
  footerPrivacy: '개인정보 처리방침',
  footerTerms: '이용약관',
  footerDownload: 'App Store에서 다운로드',
};

const ES: UiCopy = {
  ...EN,
  seoTitle: 'ShrinkKit — Compresor de Vídeo y Fotos Offline para iPhone',
  seoDescription: 'Reduce vídeos 4K HDR hasta un 85 % en tu iPhone sin perder fecha, GPS ni álbumes. Ajustes para Discord 10 MB y Email 25 MB, vista previa de 3 s, 100 % local.',
  navGuides: 'Guías',
  navHow: 'Cómo funciona',
  navPricing: 'Precios',
  navGetApp: 'Descargar',
  heroPill: '100 % en el dispositivo • Sin subir a la nube',
  heroTitle: 'ShrinkKit — compresor de vídeo 4K y fotos en iPhone',
  heroLead: 'Comprime vídeos 4K HDR y libera espacio en tu fototeca localmente con Apple VideoToolbox. Alcanza límites exactos de 10 MB para Discord o 25 MB para Email y conserva fechas, GPS y álbumes.',
  ctaAppStoreSmall: 'Descárgalo en el',
  ctaExploreGuides: 'Ver 15 guías',
  ctaDownloadNow: 'Obtener ShrinkKit en App Store',
  heroChips: ['iOS 17+', '4K y HDR 10-bit', 'Conserva fecha y GPS', 'Sin anuncios'],
  howEyebrow: 'Cómo funciona',
  howTitle: 'Cuatro pasos para liberar gigabytes en tu iPhone.',
  guidesEyebrow: 'Guías de compresión y almacenamiento',
  guidesTitle: 'Todo para comprimir vídeos y liberar espacio en iPhone.',
  catAll: 'Todas',
  catCompression: 'Compresión de vídeo',
  catSharing: 'Límites sociales',
  catFormats: 'Códecs y HDR',
  catStorage: 'Almacenamiento y fotos',
  catCompare: 'Privacidad y comparativas',
  guideCountTemplate: 'Mostrando {shown} de {total} guías',
  guideChecklistTitle: 'Lista previa a la compresión',
  keepReading: 'Seguir leyendo',
  calloutTitle: 'Recupera gigabytes en tu iPhone hoy.',
  calloutDesc: 'Descarga ShrinkKit gratis en App Store — sin cuenta, sin anuncios, sin marcas de agua.',
  pricingEyebrow: 'Precios transparentes',
  pricingTitle: 'Compresiones gratis cada día. Opciones Pro claras.',
  planYearlyName: 'Pro Anual',
  planLifetimeName: 'Pro Vitalicio',
  planMonthlyName: 'Pro Mensual',
  faqTitle: 'Preguntas frecuentes',
  footerTagline: 'Compresor de vídeo y fotos 100 % local',
  footerPrivacy: 'Política de privacidad',
  footerTerms: 'Términos de servicio',
  footerDownload: 'Descargar en App Store',
};

const DE: UiCopy = {
  ...EN,
  seoTitle: 'ShrinkKit — Offline Video- & Foto-Kompressor fürs iPhone',
  seoDescription: '4K-HDR-Videos auf dem iPhone um bis zu 85 % verkleinern — Datum, GPS & Alben bleiben erhalten. Presets für Discord 10 MB & E-Mail 25 MB, 100 % lokal.',
  navGuides: 'Ratgeber',
  navHow: 'So funktioniert’s',
  navPricing: 'Preise',
  navGetApp: 'App laden',
  heroPill: '100 % auf dem Gerät • Kein Cloud-Upload',
  heroTitle: 'ShrinkKit — 4K-Video- & Foto-Kompressor fürs iPhone',
  heroLead: 'Komprimiere 4K-HDR-Videos lokal mit Apple VideoToolbox. Triff exakte Limits wie 10 MB für Discord oder 25 MB für E-Mail, prüfe die Qualität in der 3-Sekunden-Vorschau und behalte Datum, GPS & Alben.',
  ctaAppStoreSmall: 'Laden im',
  ctaExploreGuides: '15 Ratgeber ansehen',
  ctaDownloadNow: 'ShrinkKit im App Store laden',
  heroChips: ['iOS 17+', '4K & 10-Bit-HDR', 'Behält Datum & GPS', 'Keine Werbung'],
  howEyebrow: 'So funktioniert’s',
  howTitle: 'In vier Schritten zu Gigabytes an freiem Speicher.',
  guidesEyebrow: 'Komprimierungs- & Speicher-Ratgeber',
  guidesTitle: 'Alles für kleinere Videos und mehr iPhone-Speicher.',
  catAll: 'Alle',
  catCompression: 'Videokomprimierung',
  catSharing: 'Upload-Limits',
  catFormats: 'Codecs & HDR',
  catStorage: 'Speicher & Fotos',
  catCompare: 'Datenschutz & Vergleich',
  guideCountTemplate: '{shown} von {total} Ratgebern',
  guideChecklistTitle: 'Checkliste vor dem Komprimieren',
  keepReading: 'Weiterlesen',
  calloutTitle: 'Hol dir heute Gigabytes auf deinem iPhone zurück.',
  calloutDesc: 'ShrinkKit kostenlos im App Store laden — kein Konto, keine Werbung, keine Wasserzeichen.',
  pricingEyebrow: 'Transparente Preise',
  pricingTitle: 'Täglich kostenlos komprimieren. Klare Pro-Tarife.',
  planYearlyName: 'Pro Jährlich',
  planLifetimeName: 'Pro Lebenslang',
  planMonthlyName: 'Pro Monatlich',
  faqTitle: 'Häufige Fragen',
  footerTagline: '100 % lokaler Video- & Foto-Kompressor',
  footerPrivacy: 'Datenschutz',
  footerTerms: 'Nutzungsbedingungen',
  footerDownload: 'Im App Store laden',
};

const FR: UiCopy = {
  ...EN,
  seoTitle: 'ShrinkKit — Compresseur Vidéo & Photo Hors-Ligne sur iPhone',
  seoDescription: 'Réduisez vos vidéos 4K HDR jusqu’à 85 % sur iPhone en gardant dates, GPS et albums. Préréglages Discord 10 Mo et Email 25 Mo, aperçu 3 s, 100 % local.',
  navGuides: 'Guides',
  navHow: 'Fonctionnement',
  navPricing: 'Tarifs',
  navGetApp: 'Télécharger',
  heroPill: '100 % sur l’appareil • Zéro envoi cloud',
  heroTitle: 'ShrinkKit — compresseur vidéo 4K & photo sur iPhone',
  heroLead: 'Compressez vos vidéos 4K HDR localement avec Apple VideoToolbox. Respectez les limites exactes (Discord 10 Mo, Email 25 Mo), comparez en aperçu scindé 3 s et conservez dates, GPS et albums.',
  ctaAppStoreSmall: 'Télécharger dans',
  ctaExploreGuides: 'Voir les 15 guides',
  ctaDownloadNow: 'Obtenir ShrinkKit sur l’App Store',
  heroChips: ['iOS 17+', '4K & HDR 10 bits', 'Dates & GPS gardés', 'Zéro pub'],
  howEyebrow: 'Fonctionnement',
  howTitle: 'Quatre étapes pour libérer des gigaoctets sur iPhone.',
  guidesEyebrow: 'Guides compression & stockage',
  guidesTitle: 'Tout pour compresser vos vidéos et libérer de l’espace.',
  catAll: 'Tous',
  catCompression: 'Compression vidéo',
  catSharing: 'Limites d’envoi',
  catFormats: 'Codecs & HDR',
  catStorage: 'Stockage & photos',
  catCompare: 'Confidentialité & comparatifs',
  guideCountTemplate: '{shown} sur {total} guides',
  guideChecklistTitle: 'Liste de contrôle avant compression',
  keepReading: 'À lire aussi',
  calloutTitle: 'Récupérez des gigaoctets sur votre iPhone.',
  calloutDesc: 'Téléchargez ShrinkKit gratuitement sur l’App Store — sans compte, sans pub, sans filigrane.',
  pricingEyebrow: 'Tarifs transparents',
  pricingTitle: 'Compressions gratuites chaque jour. Offres Pro claires.',
  planYearlyName: 'Pro Annuel',
  planLifetimeName: 'Pro À vie',
  planMonthlyName: 'Pro Mensuel',
  faqTitle: 'Questions fréquentes',
  footerTagline: 'Compresseur vidéo & photo 100 % local',
  footerPrivacy: 'Confidentialité',
  footerTerms: 'Conditions d’utilisation',
  footerDownload: 'Télécharger sur l’App Store',
};

const PT_BR: UiCopy = {
  ...EN,
  seoTitle: 'ShrinkKit — Compressor de Vídeo e Fotos Offline para iPhone',
  seoDescription: 'Reduza vídeos 4K HDR em até 85% no iPhone sem perder data, GPS ou álbuns. Predefinições para Discord 10 MB e Email 25 MB, prévia de 3 s, 100% local.',
  navGuides: 'Guias',
  navHow: 'Como funciona',
  navPricing: 'Preços',
  navGetApp: 'Baixar app',
  heroPill: '100% no dispositivo • Zero envio na nuvem',
  heroTitle: 'ShrinkKit — compressor de vídeo 4K e fotos no iPhone',
  heroLead: 'Comprima vídeos 4K HDR localmente com Apple VideoToolbox. Atinja limites exatos de 10 MB no Discord ou 25 MB no Email, compare com prévia de 3 s e mantenha datas, GPS e álbuns.',
  ctaAppStoreSmall: 'Baixar na',
  ctaExploreGuides: 'Ver 15 guias',
  ctaDownloadNow: 'Baixar ShrinkKit na App Store',
  heroChips: ['iOS 17+', '4K e HDR 10-bit', 'Mantém data e GPS', 'Sem anúncios'],
  howEyebrow: 'Como funciona',
  howTitle: 'Quatro passos para liberar gigabytes no seu iPhone.',
  guidesEyebrow: 'Guias de compressão e espaço',
  guidesTitle: 'Tudo para comprimir vídeos e liberar espaço no iPhone.',
  catAll: 'Todos',
  catCompression: 'Compressão de vídeo',
  catSharing: 'Limites de envio',
  catFormats: 'Codecs e HDR',
  catStorage: 'Espaço e fotos',
  catCompare: 'Privacidade e comparações',
  guideCountTemplate: 'Mostrando {shown} de {total} guias',
  guideChecklistTitle: 'Checklist antes de comprimir',
  keepReading: 'Continue lendo',
  calloutTitle: 'Recupere gigabytes no seu iPhone hoje.',
  calloutDesc: 'Baixe o ShrinkKit grátis na App Store — sem conta, sem anúncios e sem marca d’água.',
  pricingEyebrow: 'Preços transparentes',
  pricingTitle: 'Compressões grátis todo dia. Planos Pro simples.',
  planYearlyName: 'Pro Anual',
  planLifetimeName: 'Pro Vitalício',
  planMonthlyName: 'Pro Mensal',
  faqTitle: 'Perguntas frequentes',
  footerTagline: 'Compressor de vídeo e fotos 100% local',
  footerPrivacy: 'Privacidade',
  footerTerms: 'Termos de uso',
  footerDownload: 'Baixar na App Store',
};

const ZH_TW: UiCopy = {
  ...EN,
  seoTitle: 'ShrinkKit — iPhone 100% 本機離線影片與照片壓縮工具',
  seoDescription: '在 iPhone 上將 4K HDR 影片無痛瘦身最高 85%，完整保留拍攝時間、GPS 與相簿歸屬。支援 Discord 10MB、Email 25MB 精準目標與 3 秒捲簾畫質預覽。',
  navGuides: '使用指南',
  navHow: '運作方式',
  navPricing: '價格方案',
  navGetApp: '下載 App',
  heroPill: '100% 本機處理 • 零雲端上傳',
  heroTitle: 'ShrinkKit — iPhone 4K 影片與相簿瘦身工具',
  heroLead: '採用 Apple VideoToolbox 硬體加速，在本機快速壓縮 4K HDR 影片與龐大相簿。一鍵符合 Discord 10MB、Email 25MB 大小限制，支援 3 秒捲簾對比，完整保留拍攝時間、GPS 與相簿。',
  ctaAppStoreSmall: '於 App Store 下載',
  ctaExploreGuides: '瀏覽 15 篇指南',
  ctaDownloadNow: '前往 App Store 下載 ShrinkKit',
  heroChips: ['iOS 17+', '4K & 10-bit HDR', '保留時間與 GPS', '零廣告零浮水印'],
  demoPause: '❚❚ 暫停展示',
  demoPlay: '▶ 播放展示',
  howEyebrow: '運作方式',
  howTitle: '四個步驟，幫 iPhone 釋放數十 GB 空間。',
  howSub: '基於原生 Apple VideoToolbox 與 Vision 框架打造，快速、省電、完全離線。',
  guidesEyebrow: '壓縮與空間清理指南',
  guidesTitle: '4K HDR 影片壓縮與 iPhone 瘦身實戰指南',
  catAll: '全部指南',
  catCompression: '影片壓縮',
  catSharing: '社交與郵件限制',
  catFormats: '編碼與 HDR',
  catStorage: '空間與照片清理',
  catCompare: '隱私與對比',
  guideCountTemplate: '顯示 {shown} / {total} 篇指南',
  guideChecklistTitle: '壓縮前檢查清單',
  keepReading: '繼續閱讀',
  calloutTitle: '立即幫你的 iPhone 找回數十 GB 空間。',
  calloutDesc: '免費下載 ShrinkKit — 免登入、無廣告、無浮水印。',
  pricingEyebrow: '透明定價',
  pricingTitle: '每日免費額度，簡單透明的 Pro 方案。',
  proTitle: 'ShrinkKit Pro',
  planYearlyName: '年度 Pro',
  planYearlySub: '無限批量壓縮、空間診斷與全部工具',
  planLifetimeName: '終身買斷 Pro',
  planLifetimeSub: '一次付費，永久使用全部專業功能',
  planMonthlyName: '月度 Pro',
  planMonthlySub: '彈性按月訂閱，隨時取消',
  faqTitle: '常見問題',
  footerTagline: '100% 本機離線影片與照片壓縮工具',
  footerPrivacy: '隱私權政策',
  footerTerms: '服務條款',
  footerDownload: '前往 App Store 下載',
};

const ZH_CN: UiCopy = {
  ...EN,
  seoTitle: 'ShrinkKit — iPhone 100% 本地离线视频与照片压缩工具',
  seoDescription: '在 iPhone 上将 4K HDR 视频最高压缩 85%，完整保留拍摄时间、GPS 定位与相簿归属。支持 Discord 10MB、邮件 25MB 精准大小与 3 秒卷帘画质对比。',
  navGuides: '实用指南',
  navHow: '工作原理',
  navPricing: '价格方案',
  navGetApp: '获取 App',
  heroPill: '100% 本地处理 • 零云端上传',
  heroTitle: 'ShrinkKit — iPhone 4K 视频与相册瘦身专家',
  heroLead: '基于 Apple VideoToolbox 硬件加速，在本地高效压缩 4K HDR 视频与臃肿相册。一键匹配 Discord 10MB、邮件 25MB 大小限制，支持 3 秒卷帘实时对比，完整保留拍摄时间、GPS 与原相簿。',
  ctaAppStoreSmall: '前往 App Store 下载',
  ctaExploreGuides: '浏览 15 篇指南',
  ctaDownloadNow: '在 App Store 下载 ShrinkKit',
  heroChips: ['iOS 17+', '4K 与 10-bit HDR', '保留时间与 GPS', '零广告无水印'],
  demoPause: '❚❚ 暂停演示',
  demoPlay: '▶ 播放演示',
  howEyebrow: '工作原理',
  howTitle: '四步操作，为 iPhone 释放几十 GB 空间。',
  howSub: '基于原生 Apple VideoToolbox 与 Vision 框架打造，高速、低功耗、100% 离线运行。',
  guidesEyebrow: '压缩与空间清理指南',
  guidesTitle: '4K HDR 视频压缩与 iPhone 瘦身实用指南',
  catAll: '全部指南',
  catCompression: '视频压缩',
  catSharing: '社交与邮件限制',
  catFormats: '编码与 HDR',
  catStorage: '空间与照片清理',
  catCompare: '隐私与对比',
  guideCountTemplate: '显示 {shown} / {total} 篇指南',
  guideChecklistTitle: '压缩前检查清单',
  keepReading: '继续阅读',
  calloutTitle: '今天就把 iPhone 宝贵的存储空间省回来。',
  calloutDesc: '免费下载 ShrinkKit — 无需账号、无广告、无水印。',
  pricingEyebrow: '透明定价',
  pricingTitle: '每日免费压缩额度，清晰简单的 Pro 方案。',
  proTitle: 'ShrinkKit Pro',
  planYearlyName: '年度 Pro',
  planYearlySub: '无限批量压缩、Space Saver 与全部工具',
  planLifetimeName: '终身买断 Pro',
  planLifetimeSub: '一次购买，永久解锁全部专业功能',
  planMonthlyName: '月度 Pro',
  planMonthlySub: '灵活按月订阅，随时可在系统设置取消',
  faqTitle: '常见问题',
  footerTagline: '100% 本地离线视频与照片压缩工具',
  footerPrivacy: '隐私政策',
  footerTerms: '服务条款',
  footerDownload: '前往 App Store 下载',
};

const COPY_MAP: Record<LocaleCode, UiCopy> = {
  en: EN,
  ja: JA,
  ko: KO,
  es: ES,
  de: DE,
  fr: FR,
  'pt-br': PT_BR,
  'zh-tw': ZH_TW,
  'zh-cn': ZH_CN,
};

export function getUiCopy(locale: LocaleCode): UiCopy {
  return COPY_MAP[locale] ?? EN;
}
