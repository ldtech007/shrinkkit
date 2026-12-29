import type { LocaleCode } from '../i18n/locales';

export type GuideCategory = 'compression' | 'sharing' | 'formats' | 'storage' | 'compare';

export interface GuideSpecItem {
  label: string;
  value: string;
}

export interface GuideStep {
  title: string;
  body: string;
}

export interface GuideFaq {
  q: string;
  a: string;
}

export interface GuideItem {
  slug: string;
  category: GuideCategory;
  badge: string;
  shortTitle: string;
  title: string;
  excerpt: string;
  readTime: string;
  specPill: string;
  specs: GuideSpecItem[];
  steps: GuideStep[];
  checklist: string[];
  faqs: GuideFaq[];
}

interface LocalizedGuideOverride {
  badge?: string;
  shortTitle?: string;
  title?: string;
  excerpt?: string;
  steps?: GuideStep[];
  checklist?: string[];
  faqs?: GuideFaq[];
}

export const GUIDE_SLUGS = [
  'compress-4k-iphone-video',
  'discord-10mb-video-compression',
  'email-25mb-video-compression',
  'whatsapp-imessage-video-compression',
  'preserve-hdr-dolby-vision-video',
  'hevc-vs-h264-iphone',
  'keep-video-metadata-gps-albums',
  'free-up-iphone-storage-without-icloud',
  'shrink-live-photos-iphone',
  'clean-similar-duplicate-photos-iphone',
  'batch-compress-photos-heic-jpg',
  'video-to-gif-extract-audio-iphone',
  'compress-without-full-photo-access',
  'split-preview-anti-bloat-compression',
  'offline-vs-cloud-video-compression',
  'compress-video-instagram-reels-iphone',
  'compress-video-under-100mb-iphone',
  'compress-iphone-screen-recording',
  'compress-video-for-x-twitter',
  'compress-video-for-tiktok-iphone',
  'compress-video-for-telegram-iphone',
] as const;

export type GuideSlug = (typeof GUIDE_SLUGS)[number];

const EN_GUIDES: GuideItem[] = [
  {
    slug: 'compress-4k-iphone-video',
    category: 'compression',
    badge: 'Video Compression • 4K',
    shortTitle: 'Compress 4K iPhone Video',
    title: 'Compress 4K iPhone Video Without Losing Quality',
    excerpt:
      'Reduce huge 4K/60fps iPhone recordings by 70–85% using Apple VideoToolbox HEVC while keeping crisp detail, original dates, GPS, and albums.',
    readTime: '3 min read',
    specPill: '4K → 1080p / HEVC',
    specs: [
      { label: 'Typical Savings', value: '70% – 85%' },
      { label: 'Codec', value: 'HEVC (H.265) / H.264' },
      { label: 'Metadata', value: 'Date, GPS & Albums Kept' },
      { label: 'Processing', value: '100% On-Device' },
    ],
    steps: [
      {
        title: 'Pick your largest 4K video in ShrinkKit',
        body: 'Open ShrinkKit and sort by Largest First. Heavy 4K/60fps and HDR clips appear right at the top with exact file size badges.',
      },
      {
        title: 'Choose Smart Compress or Custom resolution',
        body: 'Smart Compress balances bitrate and resolution (e.g. 4K or 1080p HEVC) for maximum savings without visible blockiness.',
      },
      {
        title: 'Check the 3-second split preview',
        body: 'Drag the live curtain across a 3-second sample clip to verify sharpness and color before encoding the whole video.',
      },
      {
        title: 'Save and move the original to Recently Deleted',
        body: 'ShrinkKit verifies audio/video track integrity, migrates date/GPS/albums, and lets you safely delete the original in one tap.',
      },
    ],
    checklist: [
      'Use HEVC (H.265) for the highest compression efficiency on iPhone.',
      'Enable Keep Metadata & Albums so your timeline stays in chronological order.',
      'Verify the 3-second split preview on scenes with fast motion or foliage.',
    ],
    faqs: [
      {
        q: 'How much space can I save on a 1 GB 4K iPhone video?',
        a: 'Most 4K/60fps iPhone videos shrink from ~1.0 GB down to 150–280 MB while remaining crisp on phone and TV screens.',
      },
      {
        q: 'Does ShrinkKit delete my original video automatically?',
        a: 'No. You always review the compressed result first, then tap Delete Originals to move the old copy to iOS Recently Deleted (recoverable for 30 days).',
      },
    ],
  },
  {
    "slug": "discord-10mb-video-compression",
    "category": "sharing",
    "badge": "Social Limit • Discord",
    "shortTitle": "Discord 20 MB Video",
    "title": "Compress iPhone Video for Discord Under 20 MB",
    "excerpt": "Discord's free upload limit rose from 10 MB to 20 MB in August 2026. Set a 19 MB custom target in ShrinkKit and send straight from the Share Sheet.",
    "readTime": "2 min read",
    "specPill": "Target ≤ 20 MB",
    "specs": [
      {
        "label": "Free Cap",
        "value": "20 MB (since Aug 2026)"
      },
      {
        "label": "Safe Target",
        "value": "~19 MB"
      },
      {
        "label": "Share Flow",
        "value": "iOS Share Sheet"
      },
      {
        "label": "Codec",
        "value": "H.264 / HEVC"
      }
    ],
    "steps": [
      {
        "title": "Know your actual cap first",
        "body": "Since August 2026 the free limit is 20 MB per file, up from 10 MB (checked 2026-12-27). Nitro Basic allows 50 MB and Nitro up to 1 GB; a Boost Level 2 server gives everyone 50 MB and Level 3 gives 100 MB, in that server only. Discord says it experiments with limits, so if your app shows a different number, your app is right."
      },
      {
        "title": "Set a custom target of about 19 MB in ShrinkKit",
        "body": "Open the video in ShrinkKit or via the iOS Share Sheet and set a custom MB target just under your cap — about 19 MB on a free account. An older 10 MB preset still passes, but it spends only half your budget and looks softer for no reason."
      },
      {
        "title": "Export H.264 SDR and strip location for public servers",
        "body": "H.264 in SDR plays cleanly for friends on older Windows PCs and web browsers. Toggle Strip Location for Sharing before posting anywhere public."
      },
      {
        "title": "Upload the file itself under the cap",
        "body": "Since August 2026 Discord checks the size before compression, on mobile too, so the file on your phone must already be under the limit. Export from ShrinkKit and share it straight to Discord."
      }
    ],
    "checklist": [
      "Target about 19 MB, not exactly 20 MB, so rounding never rejects you.",
      "The limit is per file, not per message: two 19 MB clips can ride together.",
      "Boosted-server headroom applies only inside that server."
    ],
    "faqs": [
      {
        "q": "Is Discord's free limit 10 MB, 20 MB or 25 MB?",
        "a": "20 MB, since August 2026. The 10 MB figure was the free limit until then, and 25 MB belonged to an earlier period; both still circulate in old guides. This page was rechecked on 2026-12-27."
      },
      {
        "q": "Why was my 20.4 MB video rejected?",
        "a": "The cap is enforced on the file as it exists on your device, before any compression Discord might do. Aim about 1 MB under your cap and the upload goes through reliably."
      },
      {
        "q": "Can I compress from inside Apple Photos?",
        "a": "Yes. Use ShrinkKit's Share Sheet Extension directly from Photos or Files, set the custom target there, and share the result to Discord."
      }
    ]
  },
  {
    slug: 'email-25mb-video-compression',
    category: 'sharing',
    badge: 'Email Limit • 25 MB',
    shortTitle: 'Email & Gmail 25 MB',
    title: 'Compress Video for Email & Gmail to 25 MB',
    excerpt:
      'Most email providers cap attachments at 25 MB (20 MB on some corporate servers). Shrink iPhone videos to an exact MB target with universal H.264 playback.',
    readTime: '2 min read',
    specPill: 'Target ≤ 25 MB',
    specs: [
      { label: 'Gmail / Outlook', value: '25 MB Attachment Cap' },
      { label: 'Preset', value: 'Email 25 MB / Custom' },
      { label: 'Compatibility', value: 'H.264 SDR Recommended' },
      { label: 'Watermark', value: 'None' },
    ],
    steps: [
      {
        title: 'Select your clip in ShrinkKit',
        body: 'Choose the video from your library or Files app.',
      },
      {
        title: 'Tap the "Email 25 MB" preset (or enter 18–20 MB)',
        body: 'Email encoding adds slight MIME overhead, so targeting 20–23 MB guarantees smooth delivery across Gmail, Outlook, and Apple Mail.',
      },
      {
        title: 'Use H.264 + SDR for universal desktop playback',
        body: 'Ensure recipients on Windows, macOS, and webmail can play the attachment without codec warnings.',
      },
      {
        title: 'Attach and send',
        body: 'Tap Share and pick Mail or Gmail right from the result screen.',
      },
    ],
    checklist: [
      'Remember MIME base64 encoding adds ~33% overhead on raw attachments — keep videos under ~18–23 MB for strict servers.',
      'Prefer H.264 over HEVC when sending to unknown Windows/Android recipients.',
    ],
    faqs: [
      {
        q: 'Why did a 24 MB video fail in Gmail?',
        a: 'Email attachments are base64-encoded, which increases payload size. Using a 18–22 MB target or Mail Drop avoids rejections.',
      },
    ],
  },
  {
  "slug": "whatsapp-imessage-video-compression",
  "category": "sharing",
  "badge": "Messaging • WhatsApp",
  "shortTitle": "WhatsApp & iMessage",
  "title": "Compress iPhone Video for WhatsApp & iMessage",
  "excerpt": "WhatsApp caps chat video at 64 MB (100 MB on fast connections) and re-encodes to 720p or 480p. Pre-compress in ShrinkKit, or send as a document up to 2 GB.",
  "readTime": "3 min read",
  "specPill": "Chat ≤ 64 MB • Doc ≤ 2 GB",
  "specs": [
    {
      "label": "Chat Video Cap",
      "value": "64 MB (100 MB fast)"
    },
    {
      "label": "HD Quality",
      "value": "720p"
    },
    {
      "label": "As Document",
      "value": "Up to 2 GB, unchanged"
    },
    {
      "label": "Processing",
      "value": "100% On-Device"
    }
  ],
  "steps": [
    {
      "title": "Know WhatsApp's actual caps first",
      "body": "WhatsApp's help pages put chat video at 64 MB on all platforms, or 100 MB at up to 720p on a faster connection and 64 MB at 480p on a slower one (checked 2026-12-29). The old 16 MB figure still circulating in guides is out of date. Status video is capped at 90 seconds."
    },
    {
      "title": "Pre-compress to about 60 MB, 720p H.264 SDR",
      "body": "Set a custom target just under 64 MB in ShrinkKit so the clip passes even on a slow connection, export 720p H.264, and convert HDR to SDR so colors do not wash out on Android. Check faces and text in the 3-second split preview before sending."
    },
    {
      "title": "Or send it as a document for full quality",
      "body": "Attach, then Document, then pick the video: WhatsApp sends the file unchanged, up to 2 GB. The recipient downloads it before watching, so use this for originals that matter and the 60 MB route for everyday chat. The same pre-compressed file also sends faster over iMessage on cellular data."
    }
  ],
  "checklist": [
    "Chat video: 64 MB cap, 100 MB on fast connections; HD means 720p.",
    "Document route: up to 2 GB, no re-encode, download before watching.",
    "SDR tone-mapping stops Dolby Vision clips looking washed out on Android."
  ],
  "faqs": [
    {
      "q": "Is the WhatsApp video limit 16 MB, 64 MB or 100 MB?",
      "a": "64 MB for chat video on all platforms, rising to 100 MB at 720p on faster connections, per WhatsApp's help pages checked 2026-12-29. 16 MB was the old limit and is out of date."
    },
    {
      "q": "How do I send HD video on WhatsApp?",
      "a": "Tap the quality icon before sending and choose HD quality, or make it the default under Settings, Storage and data, Media upload quality. HD on WhatsApp means 720p; standard is 480p, and your connection still affects the result."
    },
    {
      "q": "Why do iPhone videos look washed out on WhatsApp?",
      "a": "Some messaging apps strip 10-bit HDR metadata without tone-mapping. ShrinkKit's HDR-to-SDR composition keeps skin tones and highlights natural, and sending as a document avoids re-encoding entirely."
    }
  ]
},
  {
    slug: 'preserve-hdr-dolby-vision-video',
    category: 'formats',
    badge: 'Color & HDR • 10-bit',
    shortTitle: 'Preserve 10-bit HDR',
    title: 'Keep HDR & Dolby Vision When Compressing',
    excerpt:
      'Stop your compressed iPhone videos from turning gray, blown-out, or purple. Choose between native 10-bit HDR preservation or accurate HDR-to-SDR tone mapping.',
    readTime: '4 min read',
    specPill: '10-bit HLG / PQ',
    specs: [
      { label: 'HDR Support', value: 'HLG, PQ, Dolby Vision' },
      { label: 'Color Depth', value: '10-bit HEVC' },
      { label: 'SDR Mode', value: 'Tone-Mapped Composition' },
      { label: 'Preview', value: '3s Split Curtain' },
    ],
    steps: [
      {
        title: 'Open an HDR video in ShrinkKit',
        body: 'ShrinkKit automatically detects 10-bit HLG, PQ, and Dolby Vision tracks and marks them with an HDR badge.',
      },
      {
        title: 'Choose "Keep HDR" or "Convert to SDR"',
        body: 'Keep HDR preserves full 10-bit dynamic range for Apple devices and modern TVs. Convert to SDR applies proper tone-mapping for universal sharing.',
      },
      {
        title: 'Verify highlights in the 3-second split preview',
        body: 'Check bright skies and skin tones side by side before running the full export.',
      },
    ],
    checklist: [
      'Never use an 8-bit H.264 encoder on HDR footage without tone-mapping.',
      'Use Keep HDR when archiving memories for iPhone, iPad, Mac, and Apple TV.',
    ],
    faqs: [
      {
        q: 'Why do other compressors make HDR videos look overexposed?',
        a: 'They decode 10-bit HLG/PQ as standard 8-bit SDR without color-space conversion, blowing out highlights. ShrinkKit handles both paths explicitly.',
      },
    ],
  },
  {
    slug: 'hevc-vs-h264-iphone',
    category: 'formats',
    badge: 'Codecs • HEVC vs H.264',
    shortTitle: 'HEVC vs H.264 on iPhone',
    title: 'HEVC (H.265) vs H.264 on iPhone: Which to Pick?',
    excerpt:
      'HEVC delivers up to 40–50% smaller files at the same visual quality, while H.264 guarantees playback on virtually every legacy screen and browser.',
    readTime: '3 min read',
    specPill: 'H.265 vs H.264',
    specs: [
      { label: 'HEVC Efficiency', value: '~40–50% Smaller' },
      { label: 'HDR Support', value: 'HEVC (10-bit)' },
      { label: 'Best Compatibility', value: 'H.264 (MP4)' },
      { label: 'Hardware Engine', value: 'Apple VideoToolbox' },
    ],
    steps: [
      {
        title: 'Pick HEVC (H.265) for personal storage & Apple ecosystem',
        body: 'Ideal for freeing iPhone & iCloud space while keeping 4K and 10-bit HDR.',
      },
      {
        title: 'Pick H.264 for Discord, email, and older PCs',
        body: 'Best when recipients use older browsers, Windows Media Player, or embedded web players.',
      },
    ],
    checklist: [
      'Use HEVC for Space Saver batch library cleanup.',
      'Use H.264 when compatibility matters more than the last 20% of file size.',
    ],
    faqs: [
      {
        q: 'Is HEVC slower to compress on iPhone?',
        a: 'No. Modern iPhones have dedicated Apple VideoToolbox hardware encoders for both HEVC and H.264.',
      },
    ],
  },
  {
    slug: 'keep-video-metadata-gps-albums',
    category: 'compression',
    badge: 'Metadata • Albums',
    shortTitle: 'Keep Date, GPS & Albums',
    title: 'Keep Date, GPS and Albums When Compressing',
    excerpt:
      'Most compressors reset your shooting date and drop GPS and album links. ShrinkKit keeps creation date, location, Favorites, and albums automatically.',
    readTime: '3 min read',
    specPill: 'EXIF & Albums Kept',
    specs: [
      { label: 'Creation Date', value: 'Preserved' },
      { label: 'GPS Coordinates', value: 'Kept (or Strip for Share)' },
      { label: 'Favorites', value: 'Migrated' },
      { label: 'Photo Albums', value: 'Re-linked Automatically' },
    ],
    steps: [
      {
        title: 'Ensure "Keep Metadata & Albums" is enabled',
        body: 'ShrinkKit preserves original timestamps, GPS coordinates, and Favorite status by default.',
      },
      {
        title: 'Optional: Enable "Strip Location for Sharing"',
        body: 'Keep your library copy intact while removing GPS coordinates only on shared exports.',
      },
      {
        title: 'Review your compressed clip in Apple Photos',
        body: 'Your shrunk video stays in the exact same year, trip, and album.',
      },
    ],
    checklist: [
      'Keep Metadata & Albums ON for personal library cleanup.',
      'Turn Strip Location ON when sharing clips publicly online.',
    ],
    faqs: [
      {
        q: 'Will my compressed video jump to the bottom of Recents with today’s date?',
        a: 'No. ShrinkKit writes the original creationDate back to the PhotoKit asset so it stays in its true chronological spot.',
      },
    ],
  },
  {
    slug: 'free-up-iphone-storage-without-icloud',
    category: 'storage',
    badge: 'iPhone Storage • Space Saver',
    shortTitle: 'Free Space Without iCloud+',
    title: 'Free iPhone Storage Without Paying for iCloud+',
    excerpt:
      'Stop upgrading your monthly iCloud+ tier. Batch-shrink 4K videos, trim Live Photos, and clean duplicate bursts locally to reclaim tens of gigabytes.',
    readTime: '4 min read',
    specPill: 'Reclaim 10–50+ GB',
    specs: [
      { label: 'Space Saver', value: 'Batch Video + Photo' },
      { label: 'Live Photos', value: 'Trim Video Stream' },
      { label: 'Similar Photos', value: 'On-Device Clustering' },
      { label: 'Delete Safety', value: '30-Day Recently Deleted' },
    ],
    steps: [
      {
        title: 'Open the Space Saver tab in ShrinkKit',
        body: 'See an instant breakdown of reclaimable gigabytes across large 4K videos, Live Photos, and similar bursts.',
      },
      {
        title: 'Batch-shrink your largest videos',
        body: 'Queue multiple giant clips and track live progress on the Dynamic Island.',
      },
      {
        title: 'Clean similar photos and bloated Live Photos',
        body: 'Keep the sharpest Best Shot in each burst and slim non-essential Live Photos.',
      },
    ],
    checklist: [
      'Remember to empty iOS Recently Deleted once you confirm your new copies look great.',
      'Start with videos over 500 MB for the fastest gigabyte wins.',
    ],
    faqs: [
      {
        q: 'Can ShrinkKit compress videos currently stored in iCloud ("Optimize iPhone Storage")?',
        a: 'Yes. ShrinkKit downloads the needed asset on demand, compresses it locally, and saves the smaller version back to your library.',
      },
    ],
  },
  {
    slug: 'shrink-live-photos-iphone',
    category: 'storage',
    badge: 'Live Photos • Cleanup',
    shortTitle: 'Shrink Live Photos',
    title: 'Shrink Live Photos on iPhone to Save Gigabytes',
    excerpt:
      'Every Live Photo hides a 3-second MOV video alongside the still image. Convert non-essential Live Photos to crisp stills while keeping your favorites intact.',
    readTime: '3 min read',
    specPill: '50–70% Smaller',
    specs: [
      { label: 'Savings', value: '50% – 70% per item' },
      { label: 'Metadata', value: 'Date, GPS & Albums Kept' },
      { label: 'Filtering', value: 'Favorites Protected' },
      { label: 'Processing', value: '100% Local' },
    ],
    steps: [
      {
        title: 'Open Live Photo Slimmer in Space Saver or Tools',
        body: 'ShrinkKit scans your Live Photos and estimates total reclaimable space.',
      },
      {
        title: 'Select Live Photos that don’t need motion',
        body: 'Receipts, documents, landscapes, and static shots rarely need a 3-second video clip.',
      },
      {
        title: 'Convert to still photos and move originals to Recently Deleted',
        body: 'Your high-res still frame, date, GPS, and album links remain untouched.',
      },
    ],
    checklist: [
      'Keep Live motion for pets, kids, and action moments.',
      'Slim static shots and screenshots-in-camera for instant savings.',
    ],
    faqs: [
      {
        q: 'Does slimming a Live Photo reduce the still photo resolution?',
        a: 'No. It removes only the paired motion video stream while preserving the full-resolution still image.',
      },
    ],
  },
  {
    slug: 'clean-similar-duplicate-photos-iphone',
    category: 'storage',
    badge: 'Photo Cleanup • Vision',
    shortTitle: 'Clean Similar & Duplicate Photos',
    title: 'Clean Similar & Duplicate Photos on iPhone',
    excerpt:
      'Burst shots and near-duplicates quietly eat gigabytes. ShrinkKit clusters similar photos on-device using Apple Vision and recommends the Best Shot.',
    readTime: '3 min read',
    specPill: 'On-Device Vision',
    specs: [
      { label: 'Engine', value: 'Apple Vision FeaturePrint' },
      { label: 'Best Shot', value: 'Favorite + Focus + Eyes' },
      { label: 'Cloud Upload', value: 'Zero' },
      { label: 'RAW Support', value: 'Safe Memory-Bounded' },
    ],
    steps: [
      {
        title: 'Launch Similar & Duplicate Photos in ShrinkKit',
        body: 'Two-stage local clustering finds exact duplicates and near-identical bursts accurately.',
      },
      {
        title: 'Review the automatically picked Best Shot',
        body: 'ShrinkKit prioritizes Favorites, open eyes, sharpness, resolution, and Live Photos.',
      },
      {
        title: 'Clean selected extras safely',
        body: 'Extras move to iOS Recently Deleted so you can recover them for 30 days if needed.',
      },
    ],
    checklist: [
      'Spot-check each group before tapping Clean.',
      'Favorites are automatically favored as Best Shot.',
    ],
    faqs: [
      {
        q: 'How does ShrinkKit pick the Best Shot?',
        a: 'It scores Favorites first, then face/eye quality, sharpness, pixel resolution, and Live Photo status.',
      },
    ],
  },
  {
    slug: 'batch-compress-photos-heic-jpg',
    category: 'storage',
    badge: 'Photo Compression • HEIC/JPG',
    shortTitle: 'Batch Compress Photos',
    title: 'Batch Compress iPhone Photos (HEIC & JPG)',
    excerpt:
      'Shrink 48 MP ProRAW, DSLR RAW, or heavy JPEG exports into crisp HEIC or JPG files in bulk — with proper SDR tone-mapping and full EXIF preservation.',
    readTime: '3 min read',
    specPill: 'HEIC / JPG Batch',
    specs: [
      { label: 'Formats', value: 'HEIC, JPG, RAW, ProRAW' },
      { label: 'HDR Photos', value: 'SDR Tone-Mapped' },
      { label: 'Metadata', value: 'EXIF & GPS Preserved' },
      { label: 'Batch Queue', value: 'Multi-Photo' },
    ],
    steps: [
      {
        title: 'Open Batch Photo Compress in Tools',
        body: 'Select dozens of heavy photos or 48 MP shots at once.',
      },
      {
        title: 'Pick target quality or max dimension',
        body: 'Choose HEIC for maximum efficiency or JPG for universal sharing.',
      },
      {
        title: 'Export or replace originals safely',
        body: 'Save to your library with dates and albums intact.',
      },
    ],
    checklist: [
      'Use HEIC when archiving on iPhone/Mac.',
      'Use JPG when uploading to legacy web forms.',
    ],
    faqs: [
      {
        q: 'Does ShrinkKit handle iPhone HDR Gain Map photos properly?',
        a: 'Yes. ShrinkKit applies proper SDR tone-mapping so highlights do not clip or darken.',
      },
    ],
  },
  {
    slug: 'video-to-gif-extract-audio-iphone',
    category: 'formats',
    badge: 'Tools • GIF & Audio',
    shortTitle: 'Video to GIF & Audio',
    title: 'Convert iPhone Video to GIF or Extract Audio',
    excerpt:
      'Turn short clips into shareable GIFs or extract clean M4A/AAC audio tracks from lectures and music clips — no web converter, no upload wait.',
    readTime: '2 min read',
    specPill: 'GIF & Audio Extract',
    specs: [
      { label: 'GIF Export', value: 'FPS & Width Controls' },
      { label: 'Audio Export', value: 'M4A / AAC Track' },
      { label: 'Network', value: 'Works in Airplane Mode' },
      { label: 'Watermarks', value: 'None' },
    ],
    steps: [
      {
        title: 'Open Tools → Video to GIF or Extract Audio',
        body: 'Pick any video from Photos or the Files app.',
      },
      {
        title: 'Adjust trim or output settings',
        body: 'Set frame rate and width for crisp, lightweight GIFs, or extract audio directly.',
      },
      {
        title: 'Save or share immediately',
        body: 'Export straight to Files, Messages, or Discord.',
      },
    ],
    checklist: [
      'Keep GIFs under 10 seconds and 15–20 fps for smooth, compact files.',
    ],
    faqs: [
      {
        q: 'Do I need an internet connection to convert video to GIF or audio?',
        a: 'No. Everything runs offline on your iPhone.',
      },
    ],
  },
  {
    slug: 'compress-without-full-photo-access',
    category: 'compare',
    badge: 'Privacy • Zero Permission',
    shortTitle: 'Compress Without Full Access',
    title: 'Compress Videos Without Full Photo Access',
    excerpt:
      'Prefer not to grant full photo library access? ShrinkKit works completely with Apple’s private PhotosPicker and the Files / iCloud Drive picker.',
    readTime: '2 min read',
    specPill: 'Zero Library Access',
    specs: [
      { label: 'PhotosPicker', value: 'Single-Item Private Pick' },
      { label: 'Files App', value: 'iCloud Drive & USB' },
      { label: 'Share Sheet', value: 'Direct Extension' },
      { label: 'Tracking', value: 'Zero' },
    ],
    steps: [
      {
        title: 'Choose "Pick Videos (No Permission)" or "Import from Files"',
        body: 'Select only the exact video you want to compress — ShrinkKit never sees the rest of your library.',
      },
      {
        title: 'Compress and share or save',
        body: 'Export directly via Share Sheet or save just the compressed result back to Photos.',
      },
    ],
    checklist: [
      'Use PhotosPicker for maximum privacy on individual clips.',
      'Grant Full Access only if you want Space Saver to scan your whole library for large files.',
    ],
    faqs: [
      {
        q: 'Can I still use ShrinkKit if I tapped "Don’t Allow" on Photos permission?',
        a: 'Yes. PhotosPicker, Files import, and the Share Sheet Extension all work without full library permission.',
      },
    ],
  },
  {
    slug: 'split-preview-anti-bloat-compression',
    category: 'compression',
    badge: 'Quality • Preview & Guardrails',
    shortTitle: '3s Split Preview & Guardrails',
    title: '3-Second Split Preview: Anti-Bloat Guardrails',
    excerpt:
      'Never waste 5 minutes encoding only to find blurry footage or a bigger file. Preview 3 seconds side-by-side; anti-bloat guardrails skip already-optimal clips.',
    readTime: '3 min read',
    specPill: '3s Split + Guardrail',
    specs: [
      { label: 'Preview Length', value: '3-Second Live Sample' },
      { label: 'Comparison', value: 'Interactive Curtain' },
      { label: 'Guardrail', value: 'Auto-Skip Optimal Files' },
      { label: 'Verification', value: 'Track Integrity Check' },
    ],
    steps: [
      {
        title: 'Tap "3s Split Preview" on any video',
        body: 'ShrinkKit encodes just a 3-second segment in seconds so you can inspect real compression artifacts.',
      },
      {
        title: 'Slide the curtain between Original and Compressed',
        body: 'Check text, faces, and fine textures before committing.',
      },
      {
        title: 'Let anti-bloat guardrails protect your queue',
        body: 'If an output would be larger than or barely smaller than the source, ShrinkKit skips it automatically.',
      },
    ],
    checklist: [
      'Use Split Preview when compressing complex scenes like water, confetti, or night footage.',
    ],
    faqs: [
      {
        q: 'Why did ShrinkKit mark a video as "Skipped (Already Optimal)"?',
        a: 'That video is already tightly compressed. Re-encoding it would waste battery or make the file larger, so ShrinkKit’s guardrail protects you.',
      },
    ],
  },
  {
    slug: 'offline-vs-cloud-video-compression',
    category: 'compare',
    badge: 'Comparison • Privacy',
    shortTitle: 'Offline vs Cloud Compressors',
    title: 'Why Offline Compression Beats Cloud Compressors',
    excerpt:
      'Uploading a 2 GB 4K video to a web compressor is slow, burns cellular data, and hands private footage to a third-party server. Here’s why on-device wins.',
    readTime: '3 min read',
    specPill: 'On-Device vs Cloud',
    specs: [
      { label: 'Upload Time', value: '0 Seconds (Local)' },
      { label: 'Privacy', value: 'Never Leaves iPhone' },
      { label: 'File Size Cap', value: 'No Web 500 MB Limit' },
      { label: 'Metadata', value: 'Albums & GPS Kept' },
    ],
    steps: [
      {
        title: 'Compare speed: local VideoToolbox vs. upload + queue + download',
        body: 'On-device hardware encoding finishes before a cloud site even finishes uploading your 2 GB file.',
      },
      {
        title: 'Compare privacy & metadata',
        body: 'Cloud sites strip your Apple Photos albums and require trusting unknown retention policies. ShrinkKit never touches a server.',
      },
    ],
    checklist: [
      'Avoid uploading personal family videos or sensitive work clips to ad-supported web compressors.',
    ],
    faqs: [
      {
        q: 'Does offline compression work on airplanes or with no signal?',
        a: 'Yes, for all locally stored videos and photos on your iPhone.',
      },
    ],
  },
  {
    slug: "compress-video-instagram-reels-iphone",
    category: 'sharing',
    badge: "Social Limit • Instagram",
    shortTitle: "Instagram Reels Video",
    title: "Compress Video for Instagram Reels Without Blur",
    excerpt: "Instagram re-encodes every Reel, so upload a clean 1080×1920 file at a sensible size instead of a huge 4K original: compress on iPhone first, then upload.",
    readTime: '3 min read',
    specPill: "1080×1920 / 9:16",
    specs: [
      { label: "Target Frame", value: "1080×1920 (9:16)" },
      { label: "Rule of Thumb", value: "~1–1.5 MB per second" },
      { label: "Upload Setting", value: "Highest quality on" },
      { label: "Processing", value: "100% On-Device" },
    ],
    steps: [
      {
        title: "Trim and frame it vertical first",
        body: "Edit the clip to its final length in 9:16 before compressing. Instagram recommends 1080×1920 for Reels (at least 720 pixels wide); compression cannot fix wrong framing or dead seconds at the start.",
      },
      {
        title: "Pick the clip in ShrinkKit and set a target size",
        body: "Choose a preset or a custom MB target. A useful rule of thumb for 1080×1920 is about 1–1.5 MB per second — roughly 60–90 MB for a 60-second Reel, far smaller than a 4K original yet plenty for Instagram’s re-encode.",
      },
      {
        title: "Check the split preview; pick SDR if HDR looks washed out",
        body: "Drag the preview divider over faces and on-screen text to check detail before you commit. On HDR clips you can preserve HDR or export in SDR for compatibility if colors look grey or purple.",
      },
      {
        title: "Save a copy, strip location, upload at highest quality",
        body: "Remove location metadata before sharing and keep the original until the Reel is live. In Instagram’s Media quality settings, turn on Upload at highest quality, and upload on Wi-Fi so the app does not downscale for a weak connection.",
      },
    ],
    checklist: [
      "Keep the frame rate you shot at (30 or 60 fps); do not upscale a 720p clip to 1080×1920.",
      "Never re-compress a copy you downloaded back from Instagram — double compression is what makes Reels look mushy.",
      "Keep the original file until the Reel is posted and you have checked it on a second device.",
    ],
    faqs: [
      {
        q: "Why does my Reel look blurry after uploading?",
        a: "Instagram re-encodes every upload. Blurry results usually come from uploading a file that was already compressed once, a frame below 720 pixels, or Upload at highest quality being off. Give it a clean 1080×1920 source at about 1–1.5 MB per second.",
      },
      {
        q: "If Instagram recompresses anyway, why compress first?",
        a: "You control the trade-off instead of the upload pipeline: a right-sized file uploads faster, fails less on mobile data, and you verify faces and text in the split preview before anything leaves your phone.",
      },
      {
        q: "Should I upload HDR or SDR?",
        a: "If your HDR clip looks washed out in the preview, export SDR for compatibility. If colors hold up, preserving HDR keeps the wider color range on supported screens.",
      },
    ],
  },
  {
    slug: "compress-video-under-100mb-iphone",
    category: 'sharing',
    badge: "Upload Limit • 100 MB",
    shortTitle: "Video Under 100 MB",
    title: "Compress Video Under 100 MB on iPhone",
    excerpt: "Aim for 92–95 MB, not exactly 100: set that target in ShrinkKit, pick resolution by duration (1080p up to about 3 minutes, 720p beyond), check the preview.",
    readTime: '3 min read',
    specPill: "Target 92–95 MB",
    specs: [
      { label: "Safe Target", value: "92–95 MB" },
      { label: "1-Minute Clip", value: "~12.7 Mbps budget" },
      { label: "5-Minute Clip", value: "~2.5 Mbps budget" },
      { label: "Processing", value: "100% On-Device" },
    ],
    steps: [
      {
        title: "Check the duration before anything else",
        body: "100 MB is a bitrate budget, and duration decides everything: at a 95 MB target, 1 minute gets about 12.7 Mbps (plenty for crisp 1080p), 3 minutes about 4.2 Mbps, 5 minutes about 2.5 Mbps, and 10 minutes only about 1.3 Mbps. Trim dead seconds first — every second you cut raises the quality of what remains.",
      },
      {
        title: "Set a 92–95 MB target size in ShrinkKit",
        body: "Pick the video and enter a custom target of 92–95 MB instead of exactly 100. Portals count megabytes differently and container overhead adds a little, so the margin is what keeps a 100.4 MB rejection from happening. ShrinkKit works out the bitrate for you — no manual calculator needed.",
      },
      {
        title: "Match resolution to the budget",
        body: "Up to about 2–3 minutes, 1080p HEVC stays sharp. For 3–5 minutes, 1080p still works for talking-head or screen content, but fast motion looks cleaner at 720p. Past 5 minutes, choose 720p — a clean 720p beats a blocky 1080p starved of bitrate every time.",
      },
      {
        title: "Verify in the split preview, then upload the copy",
        body: "Drag the preview divider over faces and any on-screen text before committing. Save the compressed copy, strip location metadata if the file is going to a portal or form, and keep the original until the upload is confirmed accepted.",
      },
    ],
    checklist: [
      "Target 92–95 MB, never exactly 100 MB — the margin absorbs counting differences.",
      "Trim first, compress second: shorter clips get more bitrate per second.",
      "Long clip plus fast motion means 720p; do not force 1080p on a 1.3 Mbps budget.",
    ],
    faqs: [
      {
        q: "Why did my exactly-100 MB file get rejected?",
        a: "Some portals count 1 MB as 1,000,000 bytes and others as 1,048,576, and the file container adds overhead on top of the video stream. Aiming for 92–95 MB clears both ways of counting with room to spare.",
      },
      {
        q: "How long a video can fit in 100 MB and still look good?",
        a: "About 2–3 minutes at sharp 1080p, around 5 minutes at good 720p or acceptable 1080p for calm scenes, and 10 minutes only at 720p with visible softness in motion. The math is fixed: 95 MB spread over more seconds means fewer bits per second.",
      },
      {
        q: "Should I lower resolution or frame rate first?",
        a: "Resolution first. Dropping 1080p to 720p frees far more bitrate than 60 fps to 30 fps, and most portals and viewers notice blockiness sooner than frame rate. Keep the frame rate you shot at unless the clip is a screen recording.",
      },
    ],
  },
  {
    slug: "compress-iphone-screen-recording",
    category: 'compression',
    badge: "Screen Recording • iPhone",
    shortTitle: "Screen Recording",
    title: "Compress iPhone Screen Recording, Text Sharp",
    excerpt: "Screen recordings shrink well because most of the frame barely moves, but small UI text goes fuzzy first. Keep 1080p and set a target size in ShrinkKit.",
    readTime: '3 min read',
    specPill: "Keep 1080p for text",
    specs: [
      { label: "Keep", value: "1080p if text matters" },
      { label: "1080p Budget", value: "~15–30 MB per minute" },
      { label: "720p Budget", value: "~8–15 MB per minute" },
      { label: "Processing", value: "100% On-Device" },
    ],
    steps: [
      {
        title: "Trim the pauses before you compress",
        body: "Screen recordings collect dead time: app loading, thinking pauses, the notification you swiped away. Trim the head and tail in Photos first. Every minute you cut is a minute that needs no bitrate at all, and a shorter clip also gets more bits per second at the same target size.",
      },
      {
        title: "Pick the recording in ShrinkKit and set a target size",
        body: "Choose a preset or a custom MB target. As a budget, 1080p screen content usually stays readable at about 15–30 MB per minute (roughly 2–4 Mbps), because static screens compress far better than camera footage. A 5-minute tutorial therefore fits in about 75–150 MB at 1080p, or 40–75 MB at 720p.",
      },
      {
        title: "Protect the text: resolution first, preview on small print",
        body: "Unlike camera video, a screen recording lives or dies by its smallest text — menu labels, code, chat bubbles. Keep 1080p when viewers must read along, and only drop to 720p for big-button walkthroughs. Drag the split preview divider over the smallest text in the clip; if it shimmers or breaks up, raise the target size instead of lowering resolution.",
      },
      {
        title: "Save a copy and check it at full size",
        body: "Export the compressed copy, then open it and zoom into a text-heavy frame before sharing. Strip location metadata if the recording is going to a support ticket or a public post, and keep the original until the recipient confirms they can read it.",
      },
    ],
    checklist: [
      "Trim pauses first — dead seconds cost the same bitrate as useful ones.",
      "Text-heavy recording means 1080p; 720p only when nothing small must be read.",
      "Judge the preview on the smallest text, not on the home screen.",
    ],
    faqs: [
      {
        q: "Why is my iPhone screen recording so large?",
        a: "iOS records the full display at a generous bitrate so fast scrolling stays smooth, even though most frames barely change. That headroom is exactly what compression reclaims: static screens need far fewer bits per second than camera footage of the same length.",
      },
      {
        q: "1080p or 720p for a screen recording?",
        a: "1080p whenever viewers need to read menus, code, or messages — small text is where 720p falls apart first. 720p is fine for big-button app walkthroughs and game clips where nothing small must stay legible, and it roughly halves the file.",
      },
      {
        q: "How small can a 5-minute screen recording get?",
        a: "At a readable 1080p budget of about 15–30 MB per minute, roughly 75–150 MB. At 720p, about 40–75 MB. Mostly static slides or settings screens land at the low end; fast scrolling and video-in-video push toward the high end.",
      },
    ],
  },
  {
    slug: "compress-video-for-x-twitter",
    category: 'sharing',
    badge: "Social Limit • X",
    shortTitle: "X 512 MB Video",
    title: "Compress iPhone Video for X (Twitter) Under 512 MB",
    excerpt: "Free X accounts cap video at 140 seconds and 512 MB. Trim to 2:20, set a target under the cap in ShrinkKit at 1080p H.264, and post without rejection.",
    readTime: '3 min read',
    specPill: "Target ≤ 480 MB",
    specs: [
      { label: "Free Cap", value: "140 s / 512 MB" },
      { label: "Safe Target", value: "~480 MB or less" },
      { label: "Upload", value: "1080p H.264 SDR" },
      { label: "Processing", value: "100% On-Device" },
    ],
    steps: [
      {
        title: "Trim to 2:20 before anything else",
        body: "On a free X account the cap is two gates at once: 140 seconds (2 minutes 20 seconds) and 512 MB. Compression shrinks bytes, not duration, so a 3-minute clip gets rejected no matter how small the file is. Trim it in Photos first, or split it into parts under 2:20 each.",
      },
      {
        title: "Set a custom target size under 512 MB in ShrinkKit",
        body: "Pick the clip in ShrinkKit and set a custom MB target — about 480 MB at most, so rounding never pushes you over the cap. You rarely need that much: 140 seconds at 150 MB is still about 8.6 Mbps, plenty for 1080p, and it uploads far faster. The usual culprit is 4K/60, which Apple estimates at roughly 400 MB per minute, so a full 2:20 clip lands near 930 MB.",
      },
      {
        title: "Export 1080p H.264 SDR and check the split preview",
        body: "X re-encodes every upload for playback, so uploading 4K mostly feeds bits into a re-encode that discards them. A clean 1080p H.264 file in SDR gives that encoder a better source and avoids washed-out HDR. Drag the split preview divider over faces, text, and fast motion; if those hold up, the post will too.",
      },
      {
        title: "Strip location, post, and keep the original",
        body: "An X post is public, so remove location metadata before sharing unless the place is the point of the post. Keep the original clip until the post is live and playing correctly, then decide whether the 4K master is worth its storage.",
      },
    ],
    checklist: [
      "Length first (≤2:20 on a free account), size second (≤512 MB, target ~480 MB or less).",
      "1080p H.264 SDR beats a 4K HEVC HDR upload once X re-encodes it.",
      "A 120–200 MB target uploads faster and still leaves 1080p plenty of bitrate.",
    ],
    faqs: [
      {
        q: "Why was my 2-minute iPhone video rejected by X?",
        a: "Length was fine, size was not. At 4K/60 an iPhone records roughly 400 MB per minute by Apple's own estimate, so 2 minutes is about 800 MB — well over the 512 MB free-account cap. Compress to a target under the cap and it posts.",
      },
      {
        q: "Should I upload 4K to X for better quality?",
        a: "It rarely helps. X re-encodes every upload for playback, so most of the extra 4K bitrate is discarded in that step. A well-made 1080p H.264 file gives the re-encode a clean source at a fraction of the size and upload time.",
      },
      {
        q: "What target size suits a 60-second clip?",
        a: "About 60–100 MB, which works out to roughly 8–13 Mbps at 1080p — comfortable quality with a fast upload. The 512 MB cap allows far more, but filling it buys nothing after X re-encodes the video.",
      },
    ],
  },
  {
    "slug": "compress-video-for-tiktok-iphone",
    "category": "sharing",
    "badge": "Social Upload • TikTok",
    "shortTitle": "TikTok Video, No Blur",
    "title": "Compress iPhone Video for TikTok Without Blur",
    "excerpt": "TikTok re-encodes every upload. Export 1080×1920 H.264 SDR at about 8–10 Mbps in ShrinkKit, turn on HD uploads, and keep faces and text sharp.",
    "readTime": "3 min read",
    "specPill": "1080×1920 • 8–10 Mbps",
    "specs": [
      {
        "label": "Resolution",
        "value": "1080×1920 (9:16)"
      },
      {
        "label": "Codec",
        "value": "H.264 SDR"
      },
      {
        "label": "Bitrate Guide",
        "value": "~8–10 Mbps at 30fps"
      },
      {
        "label": "Processing",
        "value": "100% On-Device"
      }
    ],
    "steps": [
      {
        "title": "Start from the original, framed 1080×1920",
        "body": "Use the camera original, not a copy downloaded from another app — that file was already compressed once, and TikTok will compress it again. Vertical 1080×1920 (9:16) fills the feed; uploading 4K mostly gives TikTok's re-encode more pixels to throw away."
      },
      {
        "title": "Set the target size from the duration",
        "body": "A practical starting point is about 8–10 Mbps at 1080p/30fps, which is roughly 1–1.25 MB per second: about 30–38 MB for 30 seconds, 60–75 MB for a minute. Set that as a custom MB target in ShrinkKit and export H.264 in SDR, so HDR tone mapping is done by you, not guessed by the platform."
      },
      {
        "title": "Judge the split preview on faces, text and motion",
        "body": "Drag the 3-second split preview over the hardest frames: faces, on-screen text, fast pans, confetti or water. If those break into blocks, raise the MB target — adding resolution back rarely fixes a bitrate problem."
      },
      {
        "title": "Turn on high-quality uploads, then post",
        "body": "On TikTok's post screen, open More options and enable Allow high-quality uploads (some versions call it Upload HD; the name moves between updates). Strip location metadata if the place is not the point, and keep the original until the post is live and playing correctly."
      }
    ],
    "checklist": [
      "1080×1920 H.264 SDR beats a 4K HDR upload once TikTok re-encodes it.",
      "Budget about 1–1.25 MB per second at 30fps; fast motion may need more.",
      "Never repost a downloaded copy when the original still exists."
    ],
    "faqs": [
      {
        "q": "Why does my TikTok look blurry after posting?",
        "a": "TikTok re-encodes every upload into its own playback versions, so some softening is normal. Obvious blur usually comes from the high-quality upload toggle being off, too little bitrate for the motion, or posting a copy that another platform already compressed."
      },
      {
        "q": "Should I upload 4K to TikTok for better quality?",
        "a": "It rarely helps and uploads far slower. Most viewers stream at 1080p, and TikTok scales the file down with its own encoder. A clean 1080×1920 H.264 file lets you control that downscale and the bitrate."
      },
      {
        "q": "Is 8–10 Mbps an official TikTok requirement?",
        "a": "No. TikTok does not publish one complete organic-upload spec, so 8–10 Mbps at 1080p/30fps is a practical range, checked 2026-12-27, not an official number. Judge your own clip in the split preview and raise the target if text or motion breaks up."
      }
    ]
  },
  {
  "slug": "compress-video-for-telegram-iphone",
  "category": "sharing",
  "badge": "Messaging • Telegram",
  "shortTitle": "Telegram Video, No Blur",
  "title": "Send iPhone Video on Telegram Without Compression",
  "excerpt": "Telegram re-encodes videos sent as media. Compress once in ShrinkKit, then send as a file so it arrives unchanged — up to 2 GB free, 4 GB with Premium.",
  "readTime": "3 min read",
  "specPill": "Send as File • ≤ 2 GB",
  "specs": [
    {
      "label": "Free Cap",
      "value": "2 GB per file"
    },
    {
      "label": "Premium Cap",
      "value": "4 GB per file"
    },
    {
      "label": "Sent as Media",
      "value": "Re-encoded by Telegram"
    },
    {
      "label": "Sent as File",
      "value": "Bytes unchanged"
    }
  ],
  "steps": [
    {
      "title": "Know the two ways Telegram sends video",
      "body": "Sent as media from the gallery, a video plays inline in the chat but Telegram re-encodes it to a resolution and bitrate it chooses. Sent as a file, the exact bytes arrive unchanged, up to 2 GB per file on a free account or 4 GB with Premium (checked 2026-12-29) — the trade-off is the recipient downloads it before watching."
    },
    {
      "title": "Compress once, to a size you pick",
      "body": "A 4K original sent as a file keeps every pixel and every megabyte. In ShrinkKit set a custom MB target first — for example about 100–200 MB for a few minutes of 1080p — export H.264 in SDR, and check faces and text in the 3-second split preview. You choose the quality once, instead of Telegram choosing it for you."
    },
    {
      "title": "Attach it as a file, not as media",
      "body": "In the chat tap the attachment button and choose File (some versions say Send as File), then pick the compressed clip. Check the size shown matches your export before sending — if it shrank, you picked the media route."
    },
    {
      "title": "Strip location before group or channel posts",
      "body": "A file sent unchanged also keeps its metadata. Toggle Strip Location for Sharing in ShrinkKit before posting to a public group or channel, and keep the original until the recipient confirms it plays."
    }
  ],
  "checklist": [
    "Media = inline playback, Telegram re-encodes. File = unchanged, download first.",
    "Free cap is 2 GB per file, Premium 4 GB; the limit is size, not duration.",
    "Compress to your own MB target first so 'unchanged' does not mean 'huge'."
  ],
  "faqs": [
    {
      "q": "Why does my Telegram video look blurry?",
      "a": "Because it was sent as media, so Telegram re-encoded it. Send the same clip as a file and the recipient gets exactly what you sent, up to 2 GB free or 4 GB with Premium. This page was checked on 2026-12-29."
    },
    {
      "q": "Does sending as a file keep HDR and 4K?",
      "a": "Yes, the file is transmitted unchanged, so resolution and HDR survive. For wide sharing, an H.264 SDR export is still safer: it plays inline everywhere once downloaded, while HDR can look washed out on older screens."
    },
    {
      "q": "My video is over 2 GB. What now?",
      "a": "Compress it under the cap with a custom MB target in ShrinkKit, split it into parts, or use a Premium account's 4 GB limit. Lowering bitrate usually beats lowering resolution for keeping text readable."
    }
  ]
},
];

const OVERRIDES: Partial<Record<LocaleCode, Partial<Record<GuideSlug, LocalizedGuideOverride>>>> = {
  'zh-cn': {
    'compress-4k-iphone-video': {
      badge: '视频压缩 • 4K',
      shortTitle: '无损感压缩 4K 视频',
      title: '如何在 iPhone 上高效压缩 4K 视频且保持清晰画质',
      excerpt: '利用 Apple VideoToolbox HEVC 将 4K/60fps 视频体积缩小 70%–85%，完整保留拍摄时间、GPS 与相簿。',
      steps: [
        {
          title: '在 ShrinkKit 中挑选最大的 4K 视频',
          body: '打开 ShrinkKit 并按「最大优先」排序。沉重的 4K/60fps 与 HDR 视频会带着精确的文件大小出现在最上方。',
        },
        {
          title: '选择智能压缩或自定义分辨率',
          body: '智能压缩会平衡码率与分辨率（例如 4K 或 1080p HEVC），在不出现可见色块的情况下最大化节省空间。',
        },
        {
          title: '检查 3 秒分屏预览',
          body: '在 3 秒示例片段上拖动实时卷帘，在编码整段视频之前先验证锐利度与色彩。',
        },
        {
          title: '保存并把原片移到「最近删除」',
          body: 'ShrinkKit 会验证音频／视频轨完整性，迁移日期、GPS 与相簿，并让你一键安全删除原始文件。',
        },
      ],
      checklist: [
        '使用 HEVC（H.265）以获得 iPhone 上最高的压缩效率。',
        '开启「保留元数据与相簿」，让你的时间线保持正确的时间顺序。',
        '在快速运动或树叶等场景上，务必用 3 秒分屏预览确认。',
      ],
      faqs: [
        {
          q: '1 GB 的 iPhone 4K 视频可以省下多少空间？',
          a: '大多数 4K/60fps 视频能从约 1.0 GB 缩小到 150–280 MB，在手机与电视屏幕上依然清晰锐利。',
        },
        {
          q: 'ShrinkKit 会自动删除我的原始视频吗？',
          a: '不会。你永远先审阅压缩结果，再点「删除原始文件」，旧副本才会移到 iOS「最近删除」（30 天内可恢复）。',
        },
      ],
    },
    'discord-10mb-video-compression': {
      "badge": "社交限制 • Discord",
      "shortTitle": "Discord 20MB 压缩",
      "title": "iPhone 视频压缩到 20MB 以内发 Discord",
      "excerpt": "Discord 免费上传上限已于 2026 年 8 月从 10 MB 升到 20 MB。在 ShrinkKit 设 19 MB 自定义目标，从分享菜单直接发送。",
      "steps": [
        {
          "title": "先确认你自己的上限",
          "body": "2026 年 8 月起免费上限是每文件 20 MB，此前是 10 MB（2026-12-27 核查）。Nitro Basic 是 50 MB，Nitro 最高 1 GB；Boost 2 级服务器人人 50 MB、3 级 100 MB，但只在该服务器内。Discord 表示它在试验不同上限，你的 App 显示什么数，就以什么数为准。"
        },
        {
          "title": "在 ShrinkKit 设约 19 MB 自定义目标",
          "body": "在 ShrinkKit 或通过 iOS 分享菜单打开视频，把自定义 MB 目标设在上限下方一点——免费账号约 19 MB。旧的 10 MB 预设仍能通过，但只用掉一半预算，白白变糊。"
        },
        {
          "title": "导出 H.264 SDR，公开服务器去掉位置",
          "body": "H.264 SDR 在旧 Windows 电脑和网页浏览器上都能干净播放。发到公开场合前，开启「共享时移除位置」。"
        },
        {
          "title": "让文件本身就低于上限",
          "body": "2026 年 8 月起 Discord 在压缩前就检查大小，手机端也一样，所以你手机上的文件必须已经低于上限。从 ShrinkKit 导出后直接分享到 Discord。"
        }
      ],
      "checklist": [
        "目标约 19 MB，不要正好 20 MB，免得被舍入拒绝。",
        "上限按每个文件算，不按每条消息：两个 19 MB 可以一起发。",
        "Boost 服务器的额外额度只在该服务器内有效。"
      ],
      "faqs": [
        {
          "q": "Discord 免费上限到底是 10、20 还是 25 MB？",
          "a": "20 MB，2026 年 8 月起。此前的免费上限是 10 MB，25 MB 是更早时期的数字，两者都还在旧指南里流传。本页于 2026-12-27 复核。"
        },
        {
          "q": "为什么我 20.4 MB 的视频被拒绝？",
          "a": "上限按你设备上文件本身的大小执行，在 Discord 可能做的任何压缩之前。比上限低约 1 MB，上传就能稳定通过。"
        },
        {
          "q": "可以不打开 ShrinkKit、直接从「照片」压缩吗？",
          "a": "可以。直接从「照片」或「文件」使用 ShrinkKit 的分享菜单扩展，在那里设自定义目标，再把结果分享到 Discord。"
        }
      ]
    },
    'email-25mb-video-compression': {
      badge: '邮件附件 • 25MB',
      shortTitle: '邮件附件 25MB 压缩',
      title: '将 iPhone 视频压缩至 25MB 以内轻松发送邮件与 Gmail',
      excerpt: '精准控制输出体积并采用通用 H.264 编码，确保电脑和网页邮箱都能流畅播放。',
      steps: [
        {
          title: '在 ShrinkKit 中选取你的片段',
          body: '从图库或「文件」App 中选择视频。',
        },
        {
          title: '点选「电子邮件 25 MB」预设（或输入 18–20 MB）',
          body: '邮件编码会带来额外的 MIME 开销，因此以 20–23 MB 为目标能确保在 Gmail、Outlook 与 Apple Mail 中顺利送达。',
        },
        {
          title: '使用 H.264 + SDR 以获得通用桌面播放',
          body: '确保 Windows、macOS 与网页邮箱上的收件人都能播放附件，不会弹出编解码警告。',
        },
        {
          title: '附加并发送',
          body: '点「共享」，直接从结果界面选择 Mail 或 Gmail。',
        },
      ],
      checklist: [
        '记得 MIME Base64 编码会为原始附件增加约 33% 开销——面对严格服务器时，把视频控制在约 18–23 MB。',
        '寄给未知的 Windows／Android 收件人时，优先选择 H.264 而非 HEVC。',
      ],
      faqs: [
        {
          q: '为什么 24 MB 的视频在 Gmail 发送失败？',
          a: '邮件附件会经过 Base64 编码，载荷大小随之增加。使用 18–22 MB 目标或 Mail Drop 就能避免被拒。',
        },
      ],
    },
    'whatsapp-imessage-video-compression': {
      "badge": "即时通讯 • WhatsApp",
      "shortTitle": "WhatsApp 与 iMessage 压缩",
      "title": "为 WhatsApp 与 iMessage 压缩 iPhone 视频",
      "excerpt": "WhatsApp 聊天视频上限 64 MB（快连接 100 MB），并重编码为 720p 或 480p。先在 ShrinkKit 压好，或以文档方式发，最高 2 GB 原样到达。",
      "steps": [
            {
                  "title": "先知道 WhatsApp 的真实上限",
                  "body": "WhatsApp 帮助页写明：聊天视频所有平台上限 64 MB；连接快时 100 MB、最高 720p，连接慢时 64 MB、480p（2026-12-29 核查）。网上流传的旧 16 MB 已过时。状态视频上限 90 秒。"
            },
            {
                  "title": "预压到约 60 MB、720p H.264 SDR",
                  "body": "在 ShrinkKit 设定略低于 64 MB 的自定义目标，慢连接也能过；导出 720p H.264，HDR 转 SDR 避免在 Android 上发白。发送前用 3 秒分屏预览看脸和文字。"
            },
            {
                  "title": "要原画质就以文档方式发",
                  "body": "附件→文档→选视频：WhatsApp 原样发送，最高 2 GB。对方要先下载才能看，所以重要原片用文档，日常聊天用约 60 MB 路线。同一压好的文件用 iMessage 在蜂窝数据下也发得更快。"
            }
      ],
      "checklist": [
            "聊天视频上限 64 MB，快连接 100 MB；HD 指 720p。",
            "文档路线最高 2 GB、不重编码、先下载后看。",
            "SDR 色调映射避免杜比视界片段在 Android 上发白。"
      ],
      "faqs": [
            {
                  "q": "WhatsApp 视频上限是 16 MB、64 MB 还是 100 MB？",
                  "a": "聊天视频所有平台 64 MB，连接快时升到 100 MB、720p，据 2026-12-29 核查的 WhatsApp 帮助页。16 MB 是旧上限，已过时。"
            },
            {
                  "q": "怎么在 WhatsApp 发 HD 视频？",
                  "a": "发送前点画质图标选 HD，或在设置→存储和数据→媒体上传质量里设为默认。WhatsApp 的 HD 指 720p，标准是 480p，连接情况仍会影响结果。"
            },
            {
                  "q": "为什么 iPhone 视频用 WhatsApp 发后发白？",
                  "a": "有些通讯软件剥离 10 位 HDR 元数据却不做色调映射。ShrinkKit 的 HDR 转 SDR 能保住肤色与高光，以文档方式发则完全避开重编码。"
            }
      ]
},
    'preserve-hdr-dolby-vision-video': {
      badge: '色彩与 HDR • 10-bit',
      shortTitle: '保留 10-bit HDR 与杜比视界',
      title: '压缩 iPhone 视频时如何保留 HDR 杜比视界不发灰、不过曝',
      excerpt: '支持原生保留 10-bit HDR 或专业 Tone-Mapping 转 SDR，彻底解决压完发灰发紫痛点。',
      steps: [
        {
          title: '在 ShrinkKit 中打开 HDR 视频',
          body: 'ShrinkKit 会自动检测 10 位 HLG、PQ 与 Dolby Vision 轨道，并以 HDR 徽章标示。',
        },
        {
          title: '选择「保留 HDR」或「转换为 SDR」',
          body: '保留 HDR 会为 Apple 设备与新款电视保留完整的 10 位动态范围。转换为 SDR 则会做正确的色调映射，方便到处共享。',
        },
        {
          title: '在 3 秒分屏预览中验证高光',
          body: '在执行完整导出之前，先并排检查明亮的天空与肤色。',
        },
      ],
      checklist: [
        '绝不要在没有色调映射的情况下，用 8 位 H.264 编码器处理 HDR 素材。',
        '为 iPhone、iPad、Mac 与 Apple TV 典藏回忆时，使用「保留 HDR」。',
      ],
      faqs: [
        {
          q: '为什么其他压缩工具会让 HDR 视频过曝？',
          a: '它们把 10 位 HLG／PQ 当成标准 8 位 SDR 来解码，没有做色彩空间转换，于是高光爆掉。ShrinkKit 会明确处理这两条路径。',
        },
      ],
    },
    'hevc-vs-h264-iphone': {
      badge: '编码对比 • HEVC vs H.264',
      shortTitle: 'HEVC 与 H.264 怎么选',
      title: 'iPhone 视频压缩选 HEVC (H.265) 还是 H.264？',
      excerpt: '省空间归档选 HEVC，跨平台发邮件或老设备兼容选 H.264，一篇看懂差异。',
      steps: [
        {
          title: '个人存储与 Apple 生态选 HEVC（H.265）',
          body: '最适合释放 iPhone 与 iCloud 空间，同时保留 4K 与 10 位 HDR。',
        },
        {
          title: 'Discord、邮件与旧 PC 选 H.264',
          body: '当收件人使用旧浏览器、Windows Media Player 或嵌入式网页播放器时最合适。',
        },
      ],
      checklist: [
        '用 HEVC 做 Space Saver 的批量图库清理。',
        '当兼容性比最后 20% 的文件大小更重要时，用 H.264。',
      ],
      faqs: [
        {
          q: 'HEVC 在 iPhone 上压缩会比较慢吗？',
          a: '不会。现代 iPhone 具备专用的 Apple VideoToolbox 硬件编码器，HEVC 与 H.264 都支持。',
        },
      ],
    },
    'keep-video-metadata-gps-albums': {
      badge: '元数据 • 相簿保留',
      shortTitle: '保留拍摄时间、GPS 与相簿',
      title: '压缩视频后如何保留原拍摄时间、GPS 定位与相簿归属',
      excerpt: '自动迁移 creationDate、位置信息、收藏状态与原相簿，也支持分享时单独抹除 GPS。',
      steps: [
        {
          title: '确认「保留元数据与相簿」已开启',
          body: 'ShrinkKit 默认保留原始时间戳、GPS 坐标与收藏状态。',
        },
        {
          title: '可选：开启「共享时移除位置」',
          body: '让图库里的副本保持完整，只在共享导出时移除 GPS 坐标。',
        },
        {
          title: '在「照片」中查看压缩后的片段',
          body: '缩小后的视频会留在完全相同的年份、旅程与相簿里。',
        },
      ],
      checklist: [
        '个人图库清理时，保持「保留元数据与相簿」开启。',
        '在网络上公开共享片段时，开启「移除位置」。',
      ],
      faqs: [
        {
          q: '压缩后的视频会跳到「最近项目」最下面并变成今天的日期吗？',
          a: '不会。ShrinkKit 会把原始创建日期写回 PhotoKit 资产，让它停留在真正的时间顺序位置。',
        },
      ],
    },
    'free-up-iphone-storage-without-icloud': {
      badge: '空间诊断 • Space Saver',
      shortTitle: '不买 iCloud+ 释放几十 GB',
      title: '不用升级 iCloud+ 也能释放几十 GB iPhone 存储空间',
      excerpt: '批量瘦身 4K 大视频、精简实况照片、清理相似连拍，一次找回大量可用容量。',
      steps: [
        {
          title: '打开 ShrinkKit 的 Space Saver 标签页',
          body: '立即看到大型 4K 视频、实况照片与相似连拍各能回收多少 GB。',
        },
        {
          title: '批量缩小你最大的视频',
          body: '把多支巨大片段排入队列，并在灵动岛上实时跟踪进度。',
        },
        {
          title: '清理相似照片与臃肿的实况照片',
          body: '保留每个连拍中最锐利的最佳照片，并精简非必要的实况照片。',
        },
      ],
      checklist: [
        '确认新副本看起来很好后，记得清空 iOS 的「最近删除」。',
        '从 500 MB 以上的视频开始，回收 GB 最快。',
      ],
      faqs: [
        {
          q: 'ShrinkKit 能压缩目前存在 iCloud 的视频吗（「优化 iPhone 储存空间」）？',
          a: '可以。ShrinkKit 会按需下载所需资产，在本地压缩，再把较小的版本存回你的图库。',
        },
      ],
    },
    'shrink-live-photos-iphone': {
      badge: '实况瘦身 • Live Photo',
      shortTitle: '批量瘦身 Live Photo',
      title: '批量瘦身 iPhone 实况照片（Live Photo）释放数 GB 空间',
      excerpt: '移除非必要实况照片中的动态视频流，保留高画质静态图与全部拍摄元数据。',
      steps: [
        {
          title: '在 Space Saver 或「工具」中打开实况照片瘦身',
          body: 'ShrinkKit 会扫描你的实况照片，并估算总共可回收的空间。',
        },
        {
          title: '挑选不需要动态的实况照片',
          body: '收据、文件、风景与静态画面很少需要 3 秒的视频片段。',
        },
        {
          title: '转成静态照片，并把原片移到「最近删除」',
          body: '你的高分辨率静态帧、日期、GPS 与相簿链接都原封不动。',
        },
      ],
      checklist: [
        '宠物、孩子与动作瞬间，请保留实况动态。',
        '瘦身静态画面与相机拍的截图，立即省空间。',
      ],
      faqs: [
        {
          q: '瘦身实况照片会降低静态照片的分辨率吗？',
          a: '不会。它只移除配对的动态视频流，保留全分辨率的静态图像。',
        },
      ],
    },
    'clean-similar-duplicate-photos-iphone': {
      badge: '照片清理 • 本地 Vision',
      shortTitle: '清理相似与重复照片',
      title: '离线查找并清理 iPhone 相似连拍与重复照片',
      excerpt: '基于 Apple Vision 本地聚类并智能推荐 Best Shot，安全移入系统最近删除。',
      steps: [
        {
          title: '在 ShrinkKit 中启动「相似与重复照片」',
          body: '两阶段本地聚类能精准找出完全重复与近乎相同的连拍。',
        },
        {
          title: '查看自动挑选的最佳照片',
          body: 'ShrinkKit 会优先考虑收藏、睁开的眼睛、锐利度、分辨率与实况照片。',
        },
        {
          title: '安全地清理选定的多余照片',
          body: '多余照片会移到 iOS「最近删除」，需要时 30 天内可以恢复。',
        },
      ],
      checklist: [
        '点「清理」之前，先逐组快速检查。',
        '收藏会自动优先成为最佳照片。',
      ],
      faqs: [
        {
          q: 'ShrinkKit 如何挑选最佳照片？',
          a: '它先给收藏评分，再依面部／眼睛质量、锐利度、像素分辨率与是否为实况照片来评分。',
        },
      ],
    },
    'batch-compress-photos-heic-jpg': {
      badge: '图片压缩 • HEIC/JPG',
      shortTitle: '批量压缩 HEIC / JPG 照片',
      title: '本地批量压缩 iPhone 照片（HEIC、JPG 与 48MP）',
      excerpt: '支持批量缩小高像素照片与 HDR Gain Map 照片，保留 EXIF 与相簿。',
      steps: [
        {
          title: '在「工具」中打开批量照片压缩',
          body: '一次选取数十张沉重的照片或 48 MP 拍摄。',
        },
        {
          title: '挑选目标质量或最大尺寸',
          body: '选择 HEIC 以获得最高效率，或 JPG 以便到处共享。',
        },
        {
          title: '安全地导出或替换原始文件',
          body: '把照片存回图库，日期与相簿保持完好。',
        },
      ],
      checklist: [
        '在 iPhone／Mac 上典藏时使用 HEIC。',
        '上传到旧式网页表单时使用 JPG。',
      ],
      faqs: [
        {
          q: 'ShrinkKit 能正确处理 iPhone 的 HDR 增益图照片吗？',
          a: '可以。ShrinkKit 会做正确的 SDR 色调映射，让高光不被裁剪也不变暗。',
        },
      ],
    },
    'video-to-gif-extract-audio-iphone': {
      badge: '轻量工具 • GIF 与音频',
      shortTitle: '视频转 GIF 与提取音频',
      title: 'iPhone 离线将视频转为 GIF 动图或提取音频',
      excerpt: '无需网页转换器，断网也能快速导出高清 GIF 或 M4A 音频。',
      steps: [
        {
          title: '打开「工具」→「视频转 GIF」或「提取音频」',
          body: '从「照片」或「文件」App 挑选任何视频。',
        },
        {
          title: '调整裁剪或输出设置',
          body: '设置帧率与宽度，做出清晰轻量的 GIF，或直接提取音频。',
        },
        {
          title: '立即保存或共享',
          body: '直接导出到「文件」、信息或 Discord。',
        },
      ],
      checklist: [
        '把 GIF 控制在 10 秒以内、15–20 fps，文件流畅又精巧。',
      ],
      faqs: [
        {
          q: '把视频转成 GIF 或音频需要网络连接吗？',
          a: '不需要。全部在你的 iPhone 上离线运行。',
        },
      ],
    },
    'compress-without-full-photo-access': {
      badge: '隐私模式 • 零相册权限',
      shortTitle: '无需完整相册权限即可压缩',
      title: '不给完整相册权限，也能用 PhotosPicker 与文件 App 压缩视频',
      excerpt: '完全尊重隐私，支持零权限单选视频或直接导入“文件”App 中的视频。',
      steps: [
        {
          title: '选择「挑选视频（无需权限）」或「从文件导入」',
          body: '只选取你想压缩的那支视频——ShrinkKit 永远看不到你图库的其余部分。',
        },
        {
          title: '压缩并共享或保存',
          body: '直接通过共享表单导出，或只把压缩结果存回「照片」。',
        },
      ],
      checklist: [
        '单支片段想获得最大隐私时，使用 PhotosPicker。',
        '只有当你想让 Space Saver 扫描整个图库寻找大文件时，才授予完整权限。',
      ],
      faqs: [
        {
          q: '如果我在照片权限上点了「不允许」，还能用 ShrinkKit 吗？',
          a: '可以。PhotosPicker、从「文件」导入与共享表单扩展，都能在没有完整图库权限的情况下运作。',
        },
      ],
    },
    'split-preview-anti-bloat-compression': {
      badge: '画质保障 • 对比与护栏',
      shortTitle: '3 秒卷帘对比与防反向护栏',
      title: '3 秒样片卷帘对比与防反向压缩护栏原理解析',
      excerpt: '压缩前先看 3 秒实时对比，已最优文件自动跳过不浪费电量。',
      steps: [
        {
          title: '在任何视频上点「3 秒分屏预览」',
          body: 'ShrinkKit 只用几秒编码一段 3 秒示例，让你检查真实的压缩瑕疵。',
        },
        {
          title: '在「原始」与「压缩后」之间滑动卷帘',
          body: '在下定决心之前，检查文字、面孔与细致纹理。',
        },
        {
          title: '让防反向护栏保护你的队列',
          body: '若输出会比源文件更大、或几乎没有更小，ShrinkKit 会自动跳过。',
        },
      ],
      checklist: [
        '压缩水面、五彩纸屑或夜景等复杂场景时，使用分屏预览。',
      ],
      faqs: [
        {
          q: '为什么 ShrinkKit 把一支视频标记为「已跳过（已达最佳）」？',
          a: '那支视频已经被高度压缩。再编码会浪费电力或让文件变大，因此 ShrinkKit 的护栏会保护你。',
        },
      ],
    },
    'offline-vs-cloud-video-compression': {
      badge: '对比评测 • 本地 vs 云端',
      shortTitle: '本地压缩 vs 在线云端压缩',
      title: '为什么 iPhone 本地离线视频压缩全面胜过在线网页压缩',
      excerpt: '零上传等待、不耗流量、不泄露隐私，且不丢失相簿与时间线。',
      steps: [
        {
          title: '比较速度：本地 VideoToolbox vs 上传＋排队＋下载',
          body: '设备端硬件编码在云端网站连你的 2 GB 文件都还没上传完之前就结束了。',
        },
        {
          title: '比较隐私与元数据',
          body: '云端网站会剥离你的「照片」相簿，并要求你信任未知的保留政策。ShrinkKit 从不接触服务器。',
        },
      ],
      checklist: [
        '避免把私人的家庭视频或敏感的工作片段，上传到有广告的网页压缩工具。',
      ],
      faqs: [
        {
          q: '离线压缩在飞机上或没有信号时能用吗？',
          a: '可以，适用于所有储存在你 iPhone 本地的视频与照片。',
        },
      ],
    },
    "compress-video-instagram-reels-iphone": {
      badge: "社交限制 • Instagram",
      shortTitle: "Instagram Reels 视频",
      title: "把 iPhone 视频压缩后发 Instagram Reels 不糊",
      excerpt: "Instagram 会对每个上传的 Reel 重新编码。与其直接传巨大的 4K 原片，不如先在 iPhone 上压成干净的 1080×1920、大小合理的文件，检查预览后再以最高质量上传。",
      steps: [
        {
          title: "先剪好并裁成竖屏",
          body: "压缩前先把片段剪到最终时长、9:16 画幅。Instagram 推荐 Reels 用 1080×1920（至少 720 像素宽）；构图不对、开头拖沓，压缩救不回来。",
        },
        {
          title: "在 ShrinkKit 里选片段并设目标大小",
          body: "选预设或自定义 MB 目标。1080×1920 可按每秒约 1–1.5 MB 估算——60 秒的 Reel 约 60–90 MB，远小于 4K 原片，又足够 Instagram 重新编码。",
        },
        {
          title: "看分屏预览；HDR 发灰就选 SDR",
          body: "拖动预览分隔线检查人脸和画面文字再决定。HDR 片段可保留 HDR，若颜色发灰或发紫，导出 SDR 兼容性更好。",
        },
        {
          title: "保存副本、去掉位置、最高质量上传",
          body: "分享前移除位置信息，原片保留到 Reel 发布为止。在 Instagram 的「媒体质量」设置里打开「以最高质量上传」，并尽量用 Wi-Fi 上传，避免弱网时被降画质。",
        },
      ],
      checklist: [
        "保持拍摄帧率（30 或 60 fps），不要把 720p 硬拉到 1080×1920。",
        "不要二次压缩从 Instagram 下载回来的副本——双重压缩正是画面糊的原因。",
        "原片保留到 Reel 发布并在另一台设备上确认无误之后。",
      ],
      faqs: [
        {
          q: "为什么上传后 Reel 变糊了？",
          a: "Instagram 会重新编码每个上传文件。变糊通常是因为源文件已被压缩过一次、画幅低于 720 像素，或没开「以最高质量上传」。给它一份干净的 1080×1920、每秒约 1–1.5 MB 的源文件。",
        },
        {
          q: "反正 Instagram 会再压，为什么还要先压缩？",
          a: "这样取舍由你控制：文件大小合适，上传更快、移动网络下更不易失败，而且离开手机前就能在分屏预览里确认人脸和文字。",
        },
        {
          q: "该传 HDR 还是 SDR？",
          a: "预览里 HDR 颜色发灰就导出 SDR；颜色正常则保留 HDR，在支持的屏幕上色域更宽。",
        },
      ],
    },
    "compress-video-under-100mb-iphone": {
      badge: "上传限制 • 100 MB",
      shortTitle: "视频压到 100 MB 内",
      title: "在 iPhone 上把视频压缩到 100 MB 以内",
      excerpt: "目标别设 100，设 92–95 MB：在 ShrinkKit 里填这个目标大小，按时长选分辨率（约 3 分钟内用 1080p，更长用 720p），看一眼分屏预览，上传门户一次通过。",
      steps: [
        {
          title: "先看时长，再谈压缩",
          body: "100 MB 本质是码率预算，时长决定一切：目标 95 MB 时，1 分钟约有 12.7 Mbps（1080p 很清晰），3 分钟约 4.2 Mbps，5 分钟约 2.5 Mbps，10 分钟只剩约 1.3 Mbps。先剪掉没用的秒数——剪得越短，剩下的每一秒画质越高。",
        },
        {
          title: "在 ShrinkKit 里设 92–95 MB 目标大小",
          body: "选好视频，自定义目标填 92–95 MB，不要填满 100。不同门户对 MB 的算法不同，文件容器还有额外开销，留出余量才不会卡在 100.4 MB 被拒。码率由 ShrinkKit 自动算，不用自己拿计算器。",
        },
        {
          title: "分辨率跟预算匹配",
          body: "2–3 分钟以内，1080p HEVC 依然锐利。3–5 分钟时，口播或录屏类内容 1080p 还行，快速运动画面用 720p 更干净。超过 5 分钟选 720p——干净的 720p 永远好过码率饿死的马赛克 1080p。",
        },
        {
          title: "分屏预览确认，再上传副本",
          body: "提交前拖动预览分隔线，检查人脸和画面文字。保存压缩副本，传到门户或表单前去掉位置信息，原片保留到确认上传成功为止。",
        },
      ],
      checklist: [
        "目标设 92–95 MB，永远别设满 100 MB，余量用来吸收算法差异。",
        "先剪辑、后压缩：时长越短，每秒分到的码率越高。",
        "长视频加快速运动就用 720p，别拿 1.3 Mbps 的预算硬撑 1080p。",
      ],
      faqs: [
        {
          q: "为什么正好 100 MB 的文件被拒了？",
          a: "有的门户按 1 MB = 1,000,000 字节算，有的按 1,048,576 算，文件容器在视频流之外还有开销。目标设 92–95 MB，两种算法都能稳稳过线。",
        },
        {
          q: "100 MB 能装多长的视频还保持清晰？",
          a: "约 2–3 分钟的清晰 1080p，5 分钟左右的良好 720p（安静场景 1080p 也可接受），10 分钟只能 720p 且运动画面会明显发软。账是固定的：95 MB 摊到更多秒，每秒的比特就更少。",
        },
        {
          q: "先降分辨率还是先降帧率？",
          a: "先降分辨率。1080p 降到 720p 省下的码率远多于 60 fps 降到 30 fps，而且门户和观众先注意到的是马赛克，不是帧率。除非是录屏，否则保持拍摄帧率。",
        },
      ],
    },
    "compress-iphone-screen-recording": {
      badge: "屏幕录制 • iPhone",
      shortTitle: "录屏压缩",
      title: "压缩 iPhone 录屏，文字不糊的方法",
      excerpt: "录屏画面大部分时间几乎不动，所以很好压——但小字最先糊。保留 1080p，在 ShrinkKit 里设目标大小，提交前在分屏预览里盯着最小的字检查。",
      steps: [
        {
          title: "先剪掉停顿，再压缩",
          body: "录屏里全是无效时间：等 App 加载、思考停顿、划掉的通知。先在「照片」里剪掉头尾。每剪掉一分钟，就少一分钟的码率开销；同样的目标大小下，片子越短，每秒分到的比特越多。",
        },
        {
          title: "在 ShrinkKit 里选录屏，设目标大小",
          body: "选预设或自定义 MB 目标。预算上，1080p 录屏大约每分钟 15–30 MB（约 2–4 Mbps）就能保持可读，因为静态画面比实拍视频好压得多。5 分钟教程在 1080p 下约 75–150 MB，720p 约 40–75 MB。",
        },
        {
          title: "保文字：分辨率优先，预览盯小字",
          body: "录屏和实拍不同，生死全在最小的字上——菜单、代码、聊天气泡。观众要跟着读就保留 1080p，只有大按钮操作演示才降到 720p。把分屏预览的分隔线拖到画面里最小的字上；如果字在抖动或碎掉，就调高目标大小，而不是降分辨率。",
        },
        {
          title: "存一份副本，放大检查再发",
          body: "导出压缩副本后打开，放大到文字最密的一帧确认能读清再分享。发到工单或公开帖子时去掉位置信息，原片留到对方确认能读清再删。",
        },
      ],
      checklist: [
        "先剪停顿——无效秒数和有用秒数花一样的码率。",
        "文字多的录屏用 1080p；没什么小字要读才用 720p。",
        "预览要盯最小的字判断，不要看主屏幕。",
      ],
      faqs: [
        {
          q: "为什么 iPhone 录屏文件这么大？",
          a: "iOS 按全屏高码率录制，保证快速滑动也流畅，哪怕大多数画面几乎没变。这部分余量正是压缩能回收的：静态画面每秒需要的比特远少于同等时长的实拍视频。",
        },
        {
          q: "录屏选 1080p 还是 720p？",
          a: "观众要读菜单、代码或消息就选 1080p——小字是 720p 最先崩的地方。大按钮操作演示、游戏片段这类没什么小字要看清的，用 720p 没问题，体积大约减半。",
        },
        {
          q: "5 分钟录屏能压到多小？",
          a: "按 1080p 每分钟约 15–30 MB 的可读预算，约 75–150 MB；720p 约 40–75 MB。基本静止的幻灯片或设置页面靠近下限，快速滑动和画中画视频会靠近上限。",
        },
      ],
    },
    "compress-video-for-x-twitter": {
      badge: "社交限制 • X",
      shortTitle: "X 512 MB 视频",
      title: "压缩 iPhone 视频发 X，控制在 512 MB 以内",
      excerpt: "X 免费账号视频上限 140 秒、512 MB。先剪到 2 分 20 秒内，再在 ShrinkKit 设 1080p H.264 目标大小，一次发成功。",
      steps: [
        {
          title: "先剪到 2 分 20 秒以内",
          body: "X 免费账号是双重上限：时长 140 秒（2 分 20 秒）、大小 512 MB。压缩只能减小体积、改不了时长，3 分钟的片子压得再小也会被拒。先在「照片」里剪短，或拆成每段 2 分 20 秒以内再发。",
        },
        {
          title: "在 ShrinkKit 里设 512 MB 以下的目标大小",
          body: "在 ShrinkKit 里选中视频，设自定义 MB 目标，最多约 480 MB，留出余量不怕四舍五入超限。其实很少需要这么大：140 秒压到 150 MB 仍有约 8.6 Mbps，1080p 绰绰有余，上传还快得多。超限元凶通常是 4K/60，Apple 自己的估算是每分钟约 400 MB，拍满 2 分 20 秒就是约 930 MB。",
        },
        {
          title: "导出 1080p H.264 SDR，检查分屏预览",
          body: "X 会把每个上传的视频重新编码再播放，传 4K 大多是把比特喂给一次会丢弃它们的转码。干净的 1080p H.264 SDR 文件反而给转码更好的源，也不会出现 HDR 发灰。把分屏预览分隔线拖到人脸、文字和快速运动处检查，这些没问题，发出去就没问题。",
        },
        {
          title: "去掉位置信息再发，原片先留着",
          body: "X 帖子是公开的，除非地点本身就是内容，否则分享前去掉位置信息。原片留到帖子发成功、播放正常之后，再决定那份 4K 母版还值不值得占空间。",
        },
      ],
      checklist: [
        "先看时长（免费账号 ≤2 分 20 秒），再看大小（≤512 MB，目标约 480 MB 或更小）。",
        "经过 X 转码后，1080p H.264 SDR 比 4K HEVC HDR 上传更划算。",
        "目标设 120–200 MB 上传更快，1080p 的码率依然充足。",
      ],
      faqs: [
        {
          q: "为什么我 2 分钟的 iPhone 视频被 X 拒绝了？",
          a: "时长没问题，大小超了。按 Apple 自己的估算，iPhone 以 4K/60 录制约每分钟 400 MB，2 分钟就是约 800 MB，远超免费账号 512 MB 上限。压到上限以下的目标大小就能发。",
        },
        {
          q: "传 4K 到 X 画质会更好吗？",
          a: "通常不会。X 会把每个上传视频重新编码播放，多出来的 4K 码率大多在这一步被丢弃。做得好的 1080p H.264 文件给转码的源更干净，体积和上传时间却只有一小部分。",
        },
        {
          q: "60 秒的片子目标大小设多少合适？",
          a: "约 60–100 MB，换算成 1080p 约 8–13 Mbps，画质舒服、上传也快。512 MB 上限允许大得多，但 X 转码之后，填满上限并不会带来任何好处。",
        },
      ],
    },
    'compress-video-for-tiktok-iphone': {
      "badge": "社交上传 • TikTok",
      "shortTitle": "TikTok 视频不糊",
      "title": "iPhone 视频发 TikTok 前如何压缩不糊",
      "excerpt": "TikTok 会把每个上传视频重新编码。用 ShrinkKit 导出 1080×1920 H.264 SDR、约 8–10 Mbps，再打开高清上传，人脸和文字都清晰。",
      "steps": [
        {
          "title": "从原片开始，画幅用 1080×1920",
          "body": "用相机原片，不要用从别的 App 下载下来的副本——那个文件已经被压缩过一次，TikTok 还会再压一次。竖屏 1080×1920（9:16）正好铺满信息流；传 4K 多半只是给 TikTok 的转码更多像素去丢弃。"
        },
        {
          "title": "按时长定目标大小",
          "body": "实用的起点是 1080p/30fps 约 8–10 Mbps，也就是每秒约 1–1.25 MB：30 秒约 30–38 MB，一分钟约 60–75 MB。在 ShrinkKit 里把这个数设为自定义 MB 目标，导出 H.264 SDR，让 HDR 色调映射由你完成，而不是让平台去猜。"
        },
        {
          "title": "用分屏预览看人脸、文字和运动",
          "body": "把 3 秒分屏预览拖到最难的画面上：人脸、屏幕文字、快速摇镜、彩带或水面。如果这些地方出现色块，就调高 MB 目标——把分辨率加回去很少能解决码率不足的问题。"
        },
        {
          "title": "打开高清上传再发布",
          "body": "在 TikTok 发布页打开「更多选项」，启用「允许高清上传」（有些版本叫 Upload HD，名称随更新变化）。地点不是重点时去掉位置信息，原片保留到帖子上线且播放正常为止。"
        }
      ],
      "checklist": [
        "TikTok 转码之后，1080×1920 H.264 SDR 胜过 4K HDR 上传。",
        "30fps 每秒预算约 1–1.25 MB，快速运动可能需要更多。",
        "原片还在时，绝不要重发下载下来的副本。"
      ],
      "faqs": [
        {
          "q": "为什么发到 TikTok 后变糊了？",
          "a": "TikTok 会把每个上传视频重新编码成自己的播放版本，轻微变软是正常的。明显糊通常来自高清上传开关没开、码率对运动量不够，或发的是已被别的平台压缩过的副本。"
        },
        {
          "q": "传 4K 到 TikTok 画质会更好吗？",
          "a": "很少有帮助，上传还慢得多。大多数观众看的是 1080p，TikTok 会用自己的编码器把文件缩下去。干净的 1080×1920 H.264 文件让你自己控制这次缩小和码率。"
        },
        {
          "q": "8–10 Mbps 是 TikTok 官方要求吗？",
          "a": "不是。TikTok 没有公布完整的普通上传规格，1080p/30fps 约 8–10 Mbps 是实用区间，2026-12-27 核查，并非官方数字。用分屏预览判断自己的片子，文字或运动碎了就调高目标。"
        }
      ]
    },
    'compress-video-for-telegram-iphone': {
      "badge": "即时通讯 • Telegram",
      "shortTitle": "Telegram 发视频不糊",
      "title": "Telegram 发 iPhone 视频不被压缩的方法",
      "excerpt": "以媒体方式发，Telegram 会重新编码。先在 ShrinkKit 压一次，再以文件方式发送即可原样到达：免费单文件 2 GB，Premium 4 GB。",
      "steps": [
            {
                  "title": "先分清 Telegram 的两种发法",
                  "body": "从相册以媒体方式发，视频能在聊天里直接播放，但 Telegram 会按它选的分辨率和码率重新编码。以文件方式发，字节原样到达，免费账号单文件上限 2 GB，Premium 4 GB（2026-12-29 核查）；代价是对方要先下载才能看。"
            },
            {
                  "title": "先压一次，大小自己定",
                  "body": "4K 原片以文件方式发，像素和体积都原样保留。先在 ShrinkKit 设定自定义 MB 目标，例如几分钟 1080p 压到约 100–200 MB，导出 H.264 SDR，用 3 秒分屏预览看脸和文字。画质由你定一次，而不是交给 Telegram。"
            },
            {
                  "title": "以文件方式附件，不要选媒体",
                  "body": "在聊天里点附件按钮选「文件」（有些版本叫「以文件发送」），再选压好的片段。发送前核对显示的大小与导出一致；变小了说明选错了媒体路线。"
            },
            {
                  "title": "发群或频道前先去掉位置",
                  "body": "原样发送的文件也保留元数据。发到公开群或频道前，在 ShrinkKit 打开「分享时去除位置」，原片留到对方确认能播再删。"
            }
      ],
      "checklist": [
            "媒体＝聊天内播放、Telegram 重编码；文件＝原样到达、先下载后看。",
            "免费单文件上限 2 GB，Premium 4 GB；限制的是大小不是时长。",
            "先压到自己的 MB 目标，「原样」才不等于「巨大」。"
      ],
      "faqs": [
            {
                  "q": "为什么 Telegram 发的视频变糊？",
                  "a": "因为以媒体方式发送，Telegram 重新编码了。同一片段以文件方式发，对方收到的就是你发的原样，免费上限 2 GB、Premium 4 GB。本页 2026-12-29 核查。"
            },
            {
                  "q": "以文件方式发能保留 HDR 和 4K 吗？",
                  "a": "能，文件原样传输，分辨率和 HDR 都在。广泛分享时 H.264 SDR 仍更稳妥：下载后到处能播，HDR 在旧屏幕上可能发灰。"
            },
            {
                  "q": "视频超过 2 GB 怎么办？",
                  "a": "在 ShrinkKit 用自定义 MB 目标压到上限以内，或分段发送，或用 Premium 的 4 GB 上限。保文字清晰通常降码率比降分辨率好。"
            }
      ]
},
  },
  'zh-tw': {
    'compress-4k-iphone-video': {
      badge: '影片壓縮 • 4K',
      shortTitle: '高畫質壓縮 4K 影片',
      title: '如何在 iPhone 上壓縮 4K 影片同時維持清晰畫質',
      excerpt: '透過 Apple VideoToolbox HEVC 將 4K/60fps 影片縮小 70%–85%，完整保留拍攝時間、GPS 與相簿。',
      steps: [
        {
          title: '在 ShrinkKit 中挑選最大的 4K 影片',
          body: '打開 ShrinkKit 並按「最大優先」排序。沉重的 4K/60fps 與 HDR 影片會帶著精確檔案大小出現在最上方。',
        },
        {
          title: '選擇智慧壓縮或自訂解析度',
          body: '智慧壓縮會平衡位元率與解析度（例如 4K 或 1080p HEVC），在不出現可見色塊的情況下最大化節省空間。',
        },
        {
          title: '檢查 3 秒分屏預覽',
          body: '在 3 秒範例片段上拖動即時簾幕，在編碼整部影片之前先驗證銳利度與色彩。',
        },
        {
          title: '儲存並把原片移到「最近刪除」',
          body: 'ShrinkKit 會驗證音訊／視訊軌完整性，遷移日期、GPS 與相簿，並讓你一鍵安全刪除原始檔案。',
        },
      ],
      checklist: [
        '使用 HEVC（H.265）以獲得 iPhone 上最高的壓縮效率。',
        '開啟「保留中繼資料與相簿」，讓你的時間軸保持正確的先後順序。',
        '在快速運動或樹葉等場景上，務必用 3 秒分屏預覽確認。',
      ],
      faqs: [
        {
          q: '1 GB 的 iPhone 4K 影片可以省下多少空間？',
          a: '大多數 4K/60fps 影片能從約 1.0 GB 縮小到 150–280 MB，在手機與電視螢幕上依然清晰銳利。',
        },
        {
          q: 'ShrinkKit 會自動刪除我的原始影片嗎？',
          a: '不會。你永遠先檢視壓縮結果，再點「刪除原始檔案」，舊副本才會移到 iOS「最近刪除」（30 天內可復原）。',
        },
      ],
    },
    'discord-10mb-video-compression': {
      "badge": "社群限制 • Discord",
      "shortTitle": "Discord 20MB 壓縮",
      "title": "iPhone 影片壓縮到 20MB 以內發 Discord",
      "excerpt": "Discord 免費上傳上限已於 2026 年 8 月從 10 MB 升到 20 MB。在 ShrinkKit 設 19 MB 自訂目標，從分享選單直接傳送。",
      "steps": [
        {
          "title": "先確認你自己的上限",
          "body": "2026 年 8 月起免費上限是每檔案 20 MB，此前是 10 MB（2026-12-27 核查）。Nitro Basic 是 50 MB，Nitro 最高 1 GB；Boost 2 級伺服器人人 50 MB、3 級 100 MB，但只在該伺服器內。Discord 表示它在試驗不同上限，你的 App 顯示什麼數，就以什麼數為準。"
        },
        {
          "title": "在 ShrinkKit 設約 19 MB 自訂目標",
          "body": "在 ShrinkKit 或透過 iOS 分享選單開啟影片，把自訂 MB 目標設在上限下方一點——免費帳號約 19 MB。舊的 10 MB 預設仍能通過，但只用掉一半預算，白白變糊。"
        },
        {
          "title": "匯出 H.264 SDR，公開伺服器去掉位置",
          "body": "H.264 SDR 在舊 Windows 電腦和網頁瀏覽器上都能乾淨播放。發到公開場合前，開啟「分享時移除位置」。"
        },
        {
          "title": "讓檔案本身就低於上限",
          "body": "2026 年 8 月起 Discord 在壓縮前就檢查大小，手機端也一樣，所以你手機上的檔案必須已經低於上限。從 ShrinkKit 匯出後直接分享到 Discord。"
        }
      ],
      "checklist": [
        "目標約 19 MB，不要正好 20 MB，免得被捨入拒絕。",
        "上限按每個檔案算，不按每則訊息：兩個 19 MB 可以一起發。",
        "Boost 伺服器的額外額度只在該伺服器內有效。"
      ],
      "faqs": [
        {
          "q": "Discord 免費上限到底是 10、20 還是 25 MB？",
          "a": "20 MB，2026 年 8 月起。此前的免費上限是 10 MB，25 MB 是更早時期的數字，兩者都還在舊指南裡流傳。本頁於 2026-12-27 複核。"
        },
        {
          "q": "為什麼我 20.4 MB 的影片被拒絕？",
          "a": "上限按你裝置上檔案本身的大小執行，在 Discord 可能做的任何壓縮之前。比上限低約 1 MB，上傳就能穩定通過。"
        },
        {
          "q": "可以不開啟 ShrinkKit、直接從「照片」壓縮嗎？",
          "a": "可以。直接從「照片」或「檔案」使用 ShrinkKit 的分享選單擴充，在那裡設自訂目標，再把結果分享到 Discord。"
        }
      ]
    },
    'email-25mb-video-compression': {
      badge: '郵件附件 • 25MB',
      shortTitle: 'Email / Gmail 25MB 壓縮',
      title: '將 iPhone 影片壓縮至 25MB 以內輕鬆寄送 Email 與 Gmail',
      excerpt: '多數郵件服務商把附件上限設在 25 MB（部分企業伺服器為 20 MB）。把 iPhone 影片縮小到精確的 MB 目標，並使用通用性最高的 H.264 播放格式。',
      steps: [
        {
          title: '在 ShrinkKit 中選取你的片段',
          body: '從圖庫或「檔案」App 中選擇影片。',
        },
        {
          title: '點選「電子郵件 25 MB」預設（或輸入 18–20 MB）',
          body: '郵件編碼會帶來額外的 MIME 開銷，因此以 20–23 MB 為目標能確保在 Gmail、Outlook 與 Apple Mail 中順利送達。',
        },
        {
          title: '使用 H.264 + SDR 以獲得通用桌面播放',
          body: '確保 Windows、macOS 與網頁郵件上的收件者都能播放附件，不會跳出編解碼警告。',
        },
        {
          title: '附加並寄出',
          body: '點「分享」，直接從結果畫面選擇 Mail 或 Gmail。',
        },
      ],
      checklist: [
        '記得 MIME Base64 編碼會為原始附件增加約 33% 開銷——面對嚴格伺服器時，把影片控制在約 18–23 MB。',
        '寄給未知的 Windows／Android 收件者時，優先選擇 H.264 而非 HEVC。',
      ],
      faqs: [
        {
          q: '為什麼 24 MB 的影片在 Gmail 寄送失敗？',
          a: '郵件附件會經過 Base64 編碼，酬載大小隨之增加。使用 18–22 MB 目標或 Mail Drop 就能避免被拒。',
        },
      ],
    },
    'whatsapp-imessage-video-compression': {
      "badge": "即時通訊 • WhatsApp",
      "shortTitle": "WhatsApp 與 iMessage 壓縮",
      "title": "為 WhatsApp 與 iMessage 壓縮 iPhone 影片",
      "excerpt": "WhatsApp 聊天影片上限 64 MB（快連線 100 MB），並重編碼為 720p 或 480p。先在 ShrinkKit 壓好，或以文件方式傳，最高 2 GB 原樣到達。",
      "steps": [
            {
                  "title": "先知道 WhatsApp 的真實上限",
                  "body": "WhatsApp 說明頁寫明：聊天影片所有平台上限 64 MB；連線快時 100 MB、最高 720p，連線慢時 64 MB、480p（2026-12-29 核查）。網上流傳的舊 16 MB 已過時。狀態影片上限 90 秒。"
            },
            {
                  "title": "預壓到約 60 MB、720p H.264 SDR",
                  "body": "在 ShrinkKit 設定略低於 64 MB 的自訂目標，慢連線也能過；匯出 720p H.264，HDR 轉 SDR 避免在 Android 上發白。傳送前用 3 秒分屏預覽看臉和文字。"
            },
            {
                  "title": "要原畫質就以文件方式傳",
                  "body": "附件→文件→選影片：WhatsApp 原樣傳送，最高 2 GB。對方要先下載才能看，所以重要原片用文件，日常聊天用約 60 MB 路線。同一壓好的檔案用 iMessage 在行動數據下也傳得更快。"
            }
      ],
      "checklist": [
            "聊天影片上限 64 MB，快連線 100 MB；HD 指 720p。",
            "文件路線最高 2 GB、不重編碼、先下載後看。",
            "SDR 色調映射避免杜比視界片段在 Android 上發白。"
      ],
      "faqs": [
            {
                  "q": "WhatsApp 影片上限是 16 MB、64 MB 還是 100 MB？",
                  "a": "聊天影片所有平台 64 MB，連線快時升到 100 MB、720p，據 2026-12-29 核查的 WhatsApp 說明頁。16 MB 是舊上限，已過時。"
            },
            {
                  "q": "怎麼在 WhatsApp 傳 HD 影片？",
                  "a": "傳送前點畫質圖示選 HD，或在設定→儲存空間與資料→媒體上傳品質裡設為預設。WhatsApp 的 HD 指 720p，標準是 480p，連線情況仍會影響結果。"
            },
            {
                  "q": "為什麼 iPhone 影片用 WhatsApp 傳後發白？",
                  "a": "有些通訊軟體剝離 10 位元 HDR 中繼資料卻不做色調映射。ShrinkKit 的 HDR 轉 SDR 能保住膚色與高光，以文件方式傳則完全避開重編碼。"
            }
      ]
},
    'preserve-hdr-dolby-vision-video': {
      badge: '色彩與 HDR • 10-bit',
      shortTitle: '保留 10-bit HDR 與杜比視界',
      title: '壓縮 iPhone 影片時如何保留 HDR 杜比視界不發灰、不過曝',
      excerpt: '別再讓壓縮後的 iPhone 影片發灰、過曝或發紫。可選擇原生保留 10 位元 HDR，或精準地做 HDR 轉 SDR 色調對映。',
      steps: [
        {
          title: '在 ShrinkKit 中打開 HDR 影片',
          body: 'ShrinkKit 會自動偵測 10 位元 HLG、PQ 與 Dolby Vision 軌道，並以 HDR 徽章標示。',
        },
        {
          title: '選擇「保留 HDR」或「轉換為 SDR」',
          body: '保留 HDR 會為 Apple 裝置與新款電視保留完整的 10 位元動態範圍。轉換為 SDR 則會做正確的色調對映，方便到處分享。',
        },
        {
          title: '在 3 秒分屏預覽中驗證高光',
          body: '在執行完整匯出之前，先並排檢查明亮的天空與膚色。',
        },
      ],
      checklist: [
        '絕不要在沒有色調對映的情況下，用 8 位元 H.264 編碼器處理 HDR 素材。',
        '為 iPhone、iPad、Mac 與 Apple TV 典藏回憶時，使用「保留 HDR」。',
      ],
      faqs: [
        {
          q: '為什麼其他壓縮工具會讓 HDR 影片過曝？',
          a: '它們把 10 位元 HLG／PQ 當成標準 8 位元 SDR 來解碼，沒有做色彩空間轉換，於是高光爆掉。ShrinkKit 會明確處理這兩條路徑。',
        },
      ],
    },
    'hevc-vs-h264-iphone': {
      badge: '編碼對比 • HEVC vs H.264',
      shortTitle: 'HEVC 與 H.264 怎麼選',
      title: 'iPhone 影片壓縮選 HEVC（H.265）還是 H.264？',
      excerpt: 'HEVC 能在相同畫質下把檔案縮小多達 40–50%；H.264 則保證在幾乎所有舊螢幕與瀏覽器上都能播放。',
      steps: [
        {
          title: '個人儲存與 Apple 生態選 HEVC（H.265）',
          body: '最適合釋放 iPhone 與 iCloud 空間，同時保留 4K 與 10 位元 HDR。',
        },
        {
          title: 'Discord、郵件與舊 PC 選 H.264',
          body: '當收件者使用舊瀏覽器、Windows Media Player 或嵌入式網頁播放器時最合適。',
        },
      ],
      checklist: [
        '用 HEVC 做 Space Saver 的批次圖庫清理。',
        '當相容性比最後 20% 的檔案大小更重要時，用 H.264。',
      ],
      faqs: [
        {
          q: 'HEVC 在 iPhone 上壓縮會比較慢嗎？',
          a: '不會。現代 iPhone 具備專用的 Apple VideoToolbox 硬體編碼器，HEVC 與 H.264 都支援。',
        },
      ],
    },
    'keep-video-metadata-gps-albums': {
      badge: '中繼資料 • 相簿保留',
      shortTitle: '保留拍攝時間、GPS 與相簿',
      title: '壓縮影片後如何保留原拍攝時間、GPS 與相簿歸屬',
      excerpt: '多數壓縮工具會重設你的拍攝日期，並丟掉 GPS 與相簿連結。ShrinkKit 會自動保留建立日期、位置、我的最愛與相簿。',
      steps: [
        {
          title: '確認「保留中繼資料與相簿」已開啟',
          body: 'ShrinkKit 預設保留原始時間戳、GPS 座標與最愛狀態。',
        },
        {
          title: '可選：開啟「分享時移除位置」',
          body: '讓圖庫裡的副本保持完整，只在分享匯出時移除 GPS 座標。',
        },
        {
          title: '在「照片」中檢視壓縮後的片段',
          body: '縮小後的影片會留在完全相同的年份、旅程與相簿裡。',
        },
      ],
      checklist: [
        '個人圖庫清理時，保持「保留中繼資料與相簿」開啟。',
        '在網路上公開分享片段時，開啟「移除位置」。',
      ],
      faqs: [
        {
          q: '壓縮後的影片會跳到「最近項目」最下面並變成今天的日期嗎？',
          a: '不會。ShrinkKit 會把原始建立日期寫回 PhotoKit 資產，讓它停留在真正的時間順序位置。',
        },
      ],
    },
    'free-up-iphone-storage-without-icloud': {
      badge: '空間診斷 • Space Saver',
      shortTitle: '不買 iCloud+ 釋放數十 GB',
      title: '不用升級 iCloud+ 也能釋放數十 GB iPhone 儲存空間',
      excerpt: '別再升級每月的 iCloud+ 方案了。批次縮小 4K 影片、精簡原況照片、清理重複連拍，全部在本機完成，找回數十 GB。',
      steps: [
        {
          title: '打開 ShrinkKit 的 Space Saver 分頁',
          body: '立即看到大型 4K 影片、原況照片與相似連拍各能回收多少 GB。',
        },
        {
          title: '批次縮小你最大的影片',
          body: '把多支巨大片段排入佇列，並在動態島上即時追蹤進度。',
        },
        {
          title: '清理相似照片與臃腫的原況照片',
          body: '保留每個連拍中最銳利的最佳照片，並精簡非必要的原況照片。',
        },
      ],
      checklist: [
        '確認新副本看起來很好後，記得清空 iOS 的「最近刪除」。',
        '從 500 MB 以上的影片開始，回收 GB 最快。',
      ],
      faqs: [
        {
          q: 'ShrinkKit 能壓縮目前存在 iCloud 的影片嗎（「最佳化 iPhone 儲存空間」）？',
          a: '可以。ShrinkKit 會按需下載所需資產，在本機壓縮，再把較小的版本存回你的圖庫。',
        },
      ],
    },
    'shrink-live-photos-iphone': {
      badge: '原況瘦身 • Live Photo',
      shortTitle: '批次瘦身原況照片',
      title: '批次瘦身 iPhone 原況照片，釋放數 GB 空間',
      excerpt: '每張原況照片都在靜態影像旁藏著一段 3 秒 MOV 影片。把非必要的原況照片轉成清晰的靜態照片，同時保留你的最愛完好無損。',
      steps: [
        {
          title: '在 Space Saver 或「工具」中打開原況照片瘦身',
          body: 'ShrinkKit 會掃描你的原況照片，並估算總共可回收的空間。',
        },
        {
          title: '挑選不需要動態的原況照片',
          body: '收據、文件、風景與靜態畫面很少需要 3 秒的影片片段。',
        },
        {
          title: '轉成靜態照片，並把原片移到「最近刪除」',
          body: '你的高解析度靜態畫面、日期、GPS 與相簿連結都原封不動。',
        },
      ],
      checklist: [
        '寵物、孩子與動作瞬間，請保留原況動態。',
        '瘦身靜態畫面與相機拍的螢幕截圖，立即省空間。',
      ],
      faqs: [
        {
          q: '瘦身原況照片會降低靜態照片的解析度嗎？',
          a: '不會。它只移除配對的動態影片串流，保留全解析度的靜態影像。',
        },
      ],
    },
    'clean-similar-duplicate-photos-iphone': {
      badge: '照片清理 • 本機 Vision',
      shortTitle: '清理相似與重複照片',
      title: '在本機查找並清理 iPhone 相似連拍與重複照片',
      excerpt: '連拍與近乎重複的照片會悄悄吃掉數 GB。ShrinkKit 以 Apple Vision 在裝置端聚類相似照片，並推薦最佳照片。',
      steps: [
        {
          title: '在 ShrinkKit 中啟動「相似與重複照片」',
          body: '兩階段本機聚類能精準找出完全重複與近乎相同的連拍。',
        },
        {
          title: '檢視自動挑選的最佳照片',
          body: 'ShrinkKit 會優先考慮我的最愛、睜開的眼睛、銳利度、解析度與原況照片。',
        },
        {
          title: '安全地清理選定的多餘照片',
          body: '多餘照片會移到 iOS「最近刪除」，需要時 30 天內可以復原。',
        },
      ],
      checklist: [
        '點「清理」之前，先逐組快速檢查。',
        '我的最愛會自動優先成為最佳照片。',
      ],
      faqs: [
        {
          q: 'ShrinkKit 如何挑選最佳照片？',
          a: '它先給我的最愛評分，再依臉部／眼睛品質、銳利度、像素解析度與是否為原況照片來評分。',
        },
      ],
    },
    'batch-compress-photos-heic-jpg': {
      badge: '圖片壓縮 • HEIC/JPG',
      shortTitle: '批次壓縮 HEIC／JPG 照片',
      title: '在本機批次壓縮 iPhone 照片（HEIC、JPG 與 48MP）',
      excerpt: '把 48 MP ProRAW、單眼 RAW 或沉重的 JPEG 匯出檔，批次縮小成清晰的 HEIC 或 JPG，並做正確的 SDR 色調對映與完整 EXIF 保留。',
      steps: [
        {
          title: '在「工具」中打開批次照片壓縮',
          body: '一次選取數十張沉重的照片或 48 MP 拍攝。',
        },
        {
          title: '挑選目標品質或最大尺寸',
          body: '選擇 HEIC 以獲得最高效率，或 JPG 以便到處分享。',
        },
        {
          title: '安全地匯出或取代原始檔案',
          body: '把照片存回圖庫，日期與相簿保持完好。',
        },
      ],
      checklist: [
        '在 iPhone／Mac 上典藏時使用 HEIC。',
        '上傳到舊式網頁表單時使用 JPG。',
      ],
      faqs: [
        {
          q: 'ShrinkKit 能正確處理 iPhone 的 HDR 增益圖照片嗎？',
          a: '可以。ShrinkKit 會做正確的 SDR 色調對映，讓高光不被裁切也不變暗。',
        },
      ],
    },
    'video-to-gif-extract-audio-iphone': {
      badge: '輕量工具 • GIF 與音訊',
      shortTitle: '影片轉 GIF 與擷取音訊',
      title: '在 iPhone 離線把影片轉成 GIF 或擷取音訊',
      excerpt: '不需要網頁轉換器，離線也能把短片轉成可分享的 GIF，或從講座與音樂片段擷取乾淨的 M4A／AAC 音訊。',
      steps: [
        {
          title: '打開「工具」→「影片轉 GIF」或「擷取音訊」',
          body: '從「照片」或「檔案」App 挑選任何影片。',
        },
        {
          title: '調整裁切或輸出設定',
          body: '設定幀率與寬度，做出清晰輕量的 GIF，或直接擷取音訊。',
        },
        {
          title: '立即儲存或分享',
          body: '直接匯出到「檔案」、訊息或 Discord。',
        },
      ],
      checklist: [
        '把 GIF 控制在 10 秒以內、15–20 fps，檔案流暢又精巧。',
      ],
      faqs: [
        {
          q: '把影片轉成 GIF 或音訊需要網路連線嗎？',
          a: '不需要。全部在你的 iPhone 上離線運行。',
        },
      ],
    },
    'compress-without-full-photo-access': {
      badge: '隱私模式 • 零相簿權限',
      shortTitle: '無需完整相簿權限即可壓縮',
      title: '不給完整相簿權限，也能用 PhotosPicker 與「檔案」壓縮影片',
      excerpt: '不想授予完整的照片圖庫權限？ShrinkKit 完全支援 Apple 私密的 PhotosPicker 與「檔案」／iCloud Drive 選取器。',
      steps: [
        {
          title: '選擇「挑選影片（無需權限）」或「從檔案匯入」',
          body: '只選取你想壓縮的那支影片——ShrinkKit 永遠看不到你圖庫的其餘部分。',
        },
        {
          title: '壓縮並分享或儲存',
          body: '直接透過分享表單匯出，或只把壓縮結果存回「照片」。',
        },
      ],
      checklist: [
        '單支片段想獲得最大隱私時，使用 PhotosPicker。',
        '只有當你想讓 Space Saver 掃描整個圖庫尋找大檔案時，才授予完整權限。',
      ],
      faqs: [
        {
          q: '如果我在照片權限上點了「不允許」，還能用 ShrinkKit 嗎？',
          a: '可以。PhotosPicker、從「檔案」匯入與分享表單擴充功能，都能在沒有完整圖庫權限的情況下運作。',
        },
      ],
    },
    'split-preview-anti-bloat-compression': {
      badge: '畫質保障 • 對比與護欄',
      shortTitle: '3 秒簾幕對比與防反向護欄',
      title: '3 秒範例簾幕對比與防反向壓縮護欄原理解析',
      excerpt: '壓縮前先看 3 秒即時對比；已達最佳的檔案會自動跳過，不浪費電力。',
      steps: [
        {
          title: '在任何影片上點「3 秒分屏預覽」',
          body: 'ShrinkKit 只用幾秒編碼一段 3 秒範例，讓你檢查真實的壓縮瑕疵。',
        },
        {
          title: '在「原始」與「壓縮後」之間滑動簾幕',
          body: '在下定決心之前，檢查文字、臉孔與細緻紋理。',
        },
        {
          title: '讓防反向護欄保護你的佇列',
          body: '若輸出會比來源更大、或幾乎沒有更小，ShrinkKit 會自動跳過。',
        },
      ],
      checklist: [
        '壓縮水面、五彩紙屑或夜景等複雜場景時，使用分屏預覽。',
      ],
      faqs: [
        {
          q: '為什麼 ShrinkKit 把一支影片標記為「已跳過（已達最佳）」？',
          a: '那支影片已經被高度壓縮。再編碼會浪費電力或讓檔案變大，因此 ShrinkKit 的護欄會保護你。',
        },
      ],
    },
    'offline-vs-cloud-video-compression': {
      badge: '對比評測 • 本機 vs 雲端',
      shortTitle: '本機壓縮 vs 線上雲端壓縮',
      title: '為什麼 iPhone 本機離線影片壓縮全面勝過線上網頁壓縮',
      excerpt: '零上傳等待、不耗流量、不洩露隱私，且不丟失相簿與時間軸。',
      steps: [
        {
          title: '比較速度：本機 VideoToolbox vs 上傳＋排隊＋下載',
          body: '裝置端硬體編碼在雲端網站連你的 2 GB 檔案都還沒上傳完之前就結束了。',
        },
        {
          title: '比較隱私與中繼資料',
          body: '雲端網站會剝除你的「照片」相簿，並要求你信任未知的保留政策。ShrinkKit 從不接觸伺服器。',
        },
      ],
      checklist: [
        '避免把私人的家庭影片或敏感的工作片段，上傳到有廣告的網頁壓縮工具。',
      ],
      faqs: [
        {
          q: '離線壓縮在飛機上或沒有訊號時能用嗎？',
          a: '可以，適用於所有儲存在你 iPhone 本機的影片與照片。',
        },
      ],
    },
    "compress-video-instagram-reels-iphone": {
      badge: "社群限制 • Instagram",
      shortTitle: "Instagram Reels 影片",
      title: "把 iPhone 影片壓縮後發 Instagram Reels 不糊",
      excerpt: "Instagram 會對每個上傳的 Reel 重新編碼。與其直接傳巨大的 4K 原片，不如先在 iPhone 上壓成乾淨的 1080×1920、大小合理的檔案，檢查預覽後再以最高品質上傳。",
      steps: [
        {
          title: "先剪好並裁成直式",
          body: "壓縮前先把片段剪到最終長度、9:16 畫幅。Instagram 推薦 Reels 用 1080×1920（至少 720 像素寬）；構圖不對、開頭拖沓，壓縮救不回來。",
        },
        {
          title: "在 ShrinkKit 裡選片段並設目標大小",
          body: "選預設或自訂 MB 目標。1080×1920 可按每秒約 1–1.5 MB 估算——60 秒的 Reel 約 60–90 MB，遠小於 4K 原片，又足夠 Instagram 重新編碼。",
        },
        {
          title: "看分割預覽；HDR 發灰就選 SDR",
          body: "拖動預覽分隔線檢查人臉和畫面文字再決定。HDR 片段可保留 HDR，若顏色發灰或發紫，匯出 SDR 相容性更好。",
        },
        {
          title: "儲存副本、去掉位置、最高品質上傳",
          body: "分享前移除位置資訊，原片保留到 Reel 發布為止。在 Instagram 的「媒體品質」設定裡打開「以最高品質上傳」，並盡量用 Wi-Fi 上傳，避免弱網時被降畫質。",
        },
      ],
      checklist: [
        "保持拍攝幀率（30 或 60 fps），不要把 720p 硬拉到 1080×1920。",
        "不要二次壓縮從 Instagram 下載回來的副本——雙重壓縮正是畫面糊的原因。",
        "原片保留到 Reel 發布並在另一台裝置上確認無誤之後。",
      ],
      faqs: [
        {
          q: "為什麼上傳後 Reel 變糊了？",
          a: "Instagram 會重新編碼每個上傳檔案。變糊通常是因為來源檔案已被壓縮過一次、畫幅低於 720 像素，或沒開「以最高品質上傳」。給它一份乾淨的 1080×1920、每秒約 1–1.5 MB 的來源檔案。",
        },
        {
          q: "反正 Instagram 會再壓，為什麼還要先壓縮？",
          a: "這樣取捨由你控制：檔案大小合適，上傳更快、行動網路下更不易失敗，而且離開手機前就能在分割預覽裡確認人臉和文字。",
        },
        {
          q: "該傳 HDR 還是 SDR？",
          a: "預覽裡 HDR 顏色發灰就匯出 SDR；顏色正常則保留 HDR，在支援的螢幕上色域更寬。",
        },
      ],
    },
    "compress-video-under-100mb-iphone": {
      badge: "上傳限制 • 100 MB",
      shortTitle: "影片壓到 100 MB 內",
      title: "在 iPhone 上把影片壓縮到 100 MB 以內",
      excerpt: "目標別設 100，設 92–95 MB：在 ShrinkKit 裡填這個目標大小，依長度選解析度（約 3 分鐘內用 1080p，更長用 720p），看一眼分割預覽，上傳入口一次通過。",
      steps: [
        {
          title: "先看長度，再談壓縮",
          body: "100 MB 本質是位元率預算，長度決定一切：目標 95 MB 時，1 分鐘約有 12.7 Mbps（1080p 很清晰），3 分鐘約 4.2 Mbps，5 分鐘約 2.5 Mbps，10 分鐘只剩約 1.3 Mbps。先剪掉沒用的秒數——剪得越短，剩下的每一秒畫質越高。",
        },
        {
          title: "在 ShrinkKit 裡設 92–95 MB 目標大小",
          body: "選好影片，自訂目標填 92–95 MB，不要填滿 100。不同入口對 MB 的算法不同，檔案容器還有額外開銷，留出餘量才不會卡在 100.4 MB 被拒。位元率由 ShrinkKit 自動算，不用自己拿計算機。",
        },
        {
          title: "解析度跟預算匹配",
          body: "2–3 分鐘以內，1080p HEVC 依然銳利。3–5 分鐘時，口播或螢幕錄影類內容 1080p 還行，快速運動畫面用 720p 更乾淨。超過 5 分鐘選 720p——乾淨的 720p 永遠好過位元率餓死的馬賽克 1080p。",
        },
        {
          title: "分割預覽確認，再上傳副本",
          body: "送出前拖動預覽分隔線，檢查人臉和畫面文字。儲存壓縮副本，傳到入口或表單前去掉位置資訊，原片保留到確認上傳成功為止。",
        },
      ],
      checklist: [
        "目標設 92–95 MB，永遠別設滿 100 MB，餘量用來吸收算法差異。",
        "先剪輯、後壓縮：長度越短，每秒分到的位元率越高。",
        "長影片加快速運動就用 720p，別拿 1.3 Mbps 的預算硬撐 1080p。",
      ],
      faqs: [
        {
          q: "為什麼正好 100 MB 的檔案被拒了？",
          a: "有的入口按 1 MB = 1,000,000 位元組算，有的按 1,048,576 算，檔案容器在影片串流之外還有開銷。目標設 92–95 MB，兩種算法都能穩穩過線。",
        },
        {
          q: "100 MB 能裝多長的影片還保持清晰？",
          a: "約 2–3 分鐘的清晰 1080p，5 分鐘左右的良好 720p（安靜場景 1080p 也可接受），10 分鐘只能 720p 且運動畫面會明顯發軟。帳是固定的：95 MB 攤到更多秒，每秒的位元就更少。",
        },
        {
          q: "先降解析度還是先降影格率？",
          a: "先降解析度。1080p 降到 720p 省下的位元率遠多於 60 fps 降到 30 fps，而且入口和觀眾先注意到的是馬賽克，不是影格率。除非是螢幕錄影，否則保持拍攝影格率。",
        },
      ],
    },
    "compress-iphone-screen-recording": {
      badge: "螢幕錄影 • iPhone",
      shortTitle: "錄影壓縮",
      title: "壓縮 iPhone 螢幕錄影，文字不糊的方法",
      excerpt: "螢幕錄影的畫面大部分時間幾乎不動，所以很好壓——但小字最先糊。保留 1080p，在 ShrinkKit 裡設目標大小，送出前在分割預覽裡盯著最小的字檢查。",
      steps: [
        {
          title: "先剪掉停頓，再壓縮",
          body: "螢幕錄影裡全是無效時間：等 App 載入、思考停頓、滑掉的通知。先在「照片」裡剪掉頭尾。每剪掉一分鐘，就少一分鐘的位元率開銷；同樣的目標大小下，片子越短，每秒分到的位元越多。",
        },
        {
          title: "在 ShrinkKit 裡選錄影，設目標大小",
          body: "選預設或自訂 MB 目標。預算上，1080p 螢幕錄影大約每分鐘 15–30 MB（約 2–4 Mbps）就能保持可讀，因為靜態畫面比實拍影片好壓得多。5 分鐘教學在 1080p 下約 75–150 MB，720p 約 40–75 MB。",
        },
        {
          title: "保文字：解析度優先，預覽盯小字",
          body: "螢幕錄影和實拍不同，生死全在最小的字上——選單、程式碼、聊天泡泡。觀眾要跟著讀就保留 1080p，只有大按鈕操作示範才降到 720p。把分割預覽的分隔線拖到畫面裡最小的字上；如果字在抖動或碎掉，就調高目標大小，而不是降解析度。",
        },
        {
          title: "存一份副本，放大檢查再發",
          body: "匯出壓縮副本後打開，放大到文字最密的一幀確認能讀清再分享。發到客服單或公開貼文時去掉位置資訊，原片留到對方確認能讀清再刪。",
        },
      ],
      checklist: [
        "先剪停頓——無效秒數和有用秒數花一樣的位元率。",
        "文字多的錄影用 1080p；沒什麼小字要讀才用 720p。",
        "預覽要盯最小的字判斷，不要看主畫面。",
      ],
      faqs: [
        {
          q: "為什麼 iPhone 螢幕錄影檔案這麼大？",
          a: "iOS 按全螢幕高位元率錄製，保證快速滑動也流暢，哪怕大多數畫面幾乎沒變。這部分餘量正是壓縮能回收的：靜態畫面每秒需要的位元遠少於同等長度的實拍影片。",
        },
        {
          q: "螢幕錄影選 1080p 還是 720p？",
          a: "觀眾要讀選單、程式碼或訊息就選 1080p——小字是 720p 最先崩的地方。大按鈕操作示範、遊戲片段這類沒什麼小字要看清的，用 720p 沒問題，體積大約減半。",
        },
        {
          q: "5 分鐘螢幕錄影能壓到多小？",
          a: "按 1080p 每分鐘約 15–30 MB 的可讀預算，約 75–150 MB；720p 約 40–75 MB。基本靜止的投影片或設定頁面靠近下限，快速滑動和子母畫面影片會靠近上限。",
        },
      ],
    },
    "compress-video-for-x-twitter": {
      badge: "社群限制 • X",
      shortTitle: "X 512 MB 影片",
      title: "壓縮 iPhone 影片發 X，控制在 512 MB 以內",
      excerpt: "X 免費帳號影片上限 140 秒、512 MB。先剪到 2 分 20 秒內，再在 ShrinkKit 設 1080p H.264 目標大小，一次發成功。",
      steps: [
        {
          title: "先剪到 2 分 20 秒以內",
          body: "X 免費帳號是雙重上限：長度 140 秒（2 分 20 秒）、大小 512 MB。壓縮只能減小體積、改不了長度，3 分鐘的片子壓得再小也會被拒。先在「照片」裡剪短，或拆成每段 2 分 20 秒以內再發。",
        },
        {
          title: "在 ShrinkKit 裡設 512 MB 以下的目標大小",
          body: "在 ShrinkKit 裡選取影片，設自訂 MB 目標，最多約 480 MB，留出餘裕不怕四捨五入超限。其實很少需要這麼大：140 秒壓到 150 MB 仍有約 8.6 Mbps，1080p 綽綽有餘，上傳還快得多。超限元兇通常是 4K/60，Apple 自己的估算是每分鐘約 400 MB，拍滿 2 分 20 秒就是約 930 MB。",
        },
        {
          title: "匯出 1080p H.264 SDR，檢查分割預覽",
          body: "X 會把每個上傳的影片重新編碼再播放，傳 4K 大多是把位元餵給一次會丟棄它們的轉碼。乾淨的 1080p H.264 SDR 檔案反而給轉碼更好的來源，也不會出現 HDR 泛白。把分割預覽分隔線拖到人臉、文字和快速移動處檢查，這些沒問題，發出去就沒問題。",
        },
        {
          title: "移除位置資訊再發，原片先留著",
          body: "X 貼文是公開的，除非地點本身就是內容，否則分享前移除位置資訊。原片留到貼文發成功、播放正常之後，再決定那份 4K 母版還值不值得占空間。",
        },
      ],
      checklist: [
        "先看長度（免費帳號 ≤2 分 20 秒），再看大小（≤512 MB，目標約 480 MB 或更小）。",
        "經過 X 轉碼後，1080p H.264 SDR 比 4K HEVC HDR 上傳更划算。",
        "目標設 120–200 MB 上傳更快，1080p 的位元率依然充足。",
      ],
      faqs: [
        {
          q: "為什麼我 2 分鐘的 iPhone 影片被 X 拒絕了？",
          a: "長度沒問題，大小超了。按 Apple 自己的估算，iPhone 以 4K/60 錄製約每分鐘 400 MB，2 分鐘就是約 800 MB，遠超免費帳號 512 MB 上限。壓到上限以下的目標大小就能發。",
        },
        {
          q: "傳 4K 到 X 畫質會更好嗎？",
          a: "通常不會。X 會把每個上傳影片重新編碼播放，多出來的 4K 位元率大多在這一步被丟棄。做得好的 1080p H.264 檔案給轉碼的來源更乾淨，體積和上傳時間卻只有一小部分。",
        },
        {
          q: "60 秒的片子目標大小設多少合適？",
          a: "約 60–100 MB，換算成 1080p 約 8–13 Mbps，畫質舒服、上傳也快。512 MB 上限允許大得多，但 X 轉碼之後，填滿上限並不會帶來任何好處。",
        },
      ],
    },
    'compress-video-for-tiktok-iphone': {
      "badge": "社群上傳 • TikTok",
      "shortTitle": "TikTok 影片不糊",
      "title": "iPhone 影片發 TikTok 前如何壓縮不糊",
      "excerpt": "TikTok 會把每個上傳影片重新編碼。用 ShrinkKit 匯出 1080×1920 H.264 SDR、約 8–10 Mbps，再開啟高畫質上傳，人臉和文字都清晰。",
      "steps": [
        {
          "title": "從原片開始，畫幅用 1080×1920",
          "body": "用相機原片，不要用從別的 App 下載下來的副本——那個檔案已經被壓縮過一次，TikTok 還會再壓一次。直式 1080×1920（9:16）正好鋪滿動態；傳 4K 多半只是給 TikTok 的轉碼更多像素去丟棄。"
        },
        {
          "title": "按時長定目標大小",
          "body": "實用的起點是 1080p/30fps 約 8–10 Mbps，也就是每秒約 1–1.25 MB：30 秒約 30–38 MB，一分鐘約 60–75 MB。在 ShrinkKit 裡把這個數設為自訂 MB 目標，匯出 H.264 SDR，讓 HDR 色調映射由你完成，而不是讓平台去猜。"
        },
        {
          "title": "用分割預覽看人臉、文字和運動",
          "body": "把 3 秒分割預覽拖到最難的畫面上：人臉、螢幕文字、快速搖鏡、彩帶或水面。如果這些地方出現色塊，就調高 MB 目標——把解析度加回去很少能解決位元率不足的問題。"
        },
        {
          "title": "開啟高畫質上傳再發布",
          "body": "在 TikTok 發布頁開啟「更多選項」，啟用「允許高畫質上傳」（有些版本叫 Upload HD，名稱隨更新變化）。地點不是重點時去掉位置資訊，原片保留到貼文上線且播放正常為止。"
        }
      ],
      "checklist": [
        "TikTok 轉碼之後，1080×1920 H.264 SDR 勝過 4K HDR 上傳。",
        "30fps 每秒預算約 1–1.25 MB，快速運動可能需要更多。",
        "原片還在時，絕不要重發下載下來的副本。"
      ],
      "faqs": [
        {
          "q": "為什麼發到 TikTok 後變糊了？",
          "a": "TikTok 會把每個上傳影片重新編碼成自己的播放版本，輕微變軟是正常的。明顯糊通常來自高畫質上傳開關沒開、位元率對運動量不夠，或發的是已被別的平台壓縮過的副本。"
        },
        {
          "q": "傳 4K 到 TikTok 畫質會更好嗎？",
          "a": "很少有幫助，上傳還慢得多。大多數觀眾看的是 1080p，TikTok 會用自己的編碼器把檔案縮下去。乾淨的 1080×1920 H.264 檔案讓你自己控制這次縮小和位元率。"
        },
        {
          "q": "8–10 Mbps 是 TikTok 官方要求嗎？",
          "a": "不是。TikTok 沒有公布完整的一般上傳規格，1080p/30fps 約 8–10 Mbps 是實用區間，2026-12-27 核查，並非官方數字。用分割預覽判斷自己的片子，文字或運動碎了就調高目標。"
        }
      ]
    },
    'compress-video-for-telegram-iphone': {
      "badge": "即時通訊 • Telegram",
      "shortTitle": "Telegram 傳影片不糊",
      "title": "Telegram 傳 iPhone 影片不被壓縮的方法",
      "excerpt": "以媒體方式傳，Telegram 會重新編碼。先在 ShrinkKit 壓一次，再以檔案方式傳送即可原樣到達：免費單檔 2 GB，Premium 4 GB。",
      "steps": [
            {
                  "title": "先分清 Telegram 的兩種傳法",
                  "body": "從相簿以媒體方式傳，影片能在聊天裡直接播放，但 Telegram 會按它選的解析度和位元率重新編碼。以檔案方式傳，位元組原樣到達，免費帳號單檔上限 2 GB，Premium 4 GB（2026-12-29 核查）；代價是對方要先下載才能看。"
            },
            {
                  "title": "先壓一次，大小自己定",
                  "body": "4K 原片以檔案方式傳，像素和體積都原樣保留。先在 ShrinkKit 設定自訂 MB 目標，例如幾分鐘 1080p 壓到約 100–200 MB，匯出 H.264 SDR，用 3 秒分屏預覽看臉和文字。畫質由你定一次，而不是交給 Telegram。"
            },
            {
                  "title": "以檔案方式附件，不要選媒體",
                  "body": "在聊天裡點附件按鈕選「檔案」（有些版本叫「以檔案傳送」），再選壓好的片段。傳送前核對顯示的大小與匯出一致；變小了表示選錯媒體路線。"
            },
            {
                  "title": "傳群組或頻道前先去掉位置",
                  "body": "原樣傳送的檔案也保留中繼資料。傳到公開群組或頻道前，在 ShrinkKit 打開「分享時去除位置」，原片留到對方確認能播再刪。"
            }
      ],
      "checklist": [
            "媒體＝聊天內播放、Telegram 重編碼；檔案＝原樣到達、先下載後看。",
            "免費單檔上限 2 GB，Premium 4 GB；限制的是大小不是時長。",
            "先壓到自己的 MB 目標，「原樣」才不等於「巨大」。"
      ],
      "faqs": [
            {
                  "q": "為什麼 Telegram 傳的影片變糊？",
                  "a": "因為以媒體方式傳送，Telegram 重新編碼了。同一片段以檔案方式傳，對方收到的就是你傳的原樣，免費上限 2 GB、Premium 4 GB。本頁 2026-12-29 核查。"
            },
            {
                  "q": "以檔案方式傳能保留 HDR 和 4K 嗎？",
                  "a": "能，檔案原樣傳輸，解析度和 HDR 都在。廣泛分享時 H.264 SDR 仍更穩妥：下載後到處能播，HDR 在舊螢幕上可能發灰。"
            },
            {
                  "q": "影片超過 2 GB 怎麼辦？",
                  "a": "在 ShrinkKit 用自訂 MB 目標壓到上限以內，或分段傳送，或用 Premium 的 4 GB 上限。保文字清晰通常降位元率比降解析度好。"
            }
      ]
},
  },
  ja: {
    'compress-4k-iphone-video': {
      badge: '動画圧縮 • 4K',
      shortTitle: '4K動画を綺麗に圧縮',
      title: 'iPhoneの4K動画を画質を保ったまま圧縮する方法',
      excerpt: 'iPhoneの4K/60fps動画を、Apple VideoToolboxのHEVCで70〜85%小さく。画質はそのままに、撮影日時・GPS・アルバムも保持します。',
      steps: [
        {
          title: 'ShrinkKitで一番大きい4K動画を選ぶ',
          body: 'ShrinkKitを開いて「大きい順」に並べ替えましょう。4K/60fpsやHDRの重いクリップが、正確なファイルサイズ付きで上位に表示されます。',
        },
        {
          title: 'スマート圧縮かカスタム解像度を選ぶ',
          body: 'スマート圧縮はビットレートと解像度（例：4Kまたは1080p HEVC）のバランスを取り、ブロックノイズなく最大限小さくします。',
        },
        {
          title: '3秒スプリットプレビューで確認する',
          body: '3秒のサンプルクリップ上でライブカーテンをドラッグし、全体をエンコードする前にシャープさと色味をチェックできます。',
        },
        {
          title: '保存して元の動画を「最近削除した項目」へ',
          body: 'ShrinkKitが音声・映像トラックの完全性を検証し、日時・GPS・アルバムを引き継いだうえで、元の動画をワンタップで安全に削除できます。',
        },
      ],
      checklist: [
        '圧縮効率を最大化するならHEVC（H.265）を選びましょう。',
        '「メタデータとアルバムを保持」をオンにして、タイムラインの時系列を崩さないようにしましょう。',
        '動きの速いシーンや木の葉などのシーンでは、3秒スプリットプレビューで必ず確認を。',
      ],
      faqs: [
        {
          q: '1GBのiPhone 4K動画でどれくらい節約できますか？',
          a: '多くの4K/60fps動画は約1.0GBから150〜280MBまで小さくなり、スマホでもテレビでもくっきりした画質を保てます。',
        },
        {
          q: 'ShrinkKitが元の動画を自動で削除することはありますか？',
          a: 'いいえ。圧縮結果を必ず先に確認し、「元の動画を削除」をタップして初めて、古いコピーがiOSの「最近削除した項目」（30日間復元可能）へ移動します。',
        },
      ],
    },
    'discord-10mb-video-compression': {
      "badge": "SNS制限 • Discord",
      "shortTitle": "Discord 20MB圧縮",
      "title": "iPhone動画をDiscordの20MB以下に圧縮",
      "excerpt": "Discordの無料上限は2026年8月に10MBから20MBへ。ShrinkKitで19MBのカスタム目標を設定し、共有シートからそのまま送信。",
      "steps": [
        {
          "title": "まず自分の上限を確認",
          "body": "2026年8月から無料上限は1ファイル20MBで、それ以前は10MBでした（2026-12-27確認）。Nitro Basicは50MB、Nitroは最大1GB。ブーストレベル2のサーバーでは全員50MB、レベル3では100MBですが、そのサーバー内だけです。Discordは上限を実験中と述べており、アプリの表示が正解です。"
        },
        {
          "title": "ShrinkKitで約19MBのカスタム目標を設定",
          "body": "ShrinkKitまたはiOS共有シートで動画を開き、上限の少し下にカスタムMB目標を設定しましょう。無料アカウントなら約19MBです。古い10MBプリセットでも通りますが、予算の半分しか使わず無駄に軟らかくなります。"
        },
        {
          "title": "H.264 SDRで書き出し、公開サーバーでは位置を外す",
          "body": "H.264 SDRは古いWindows PCやWebブラウザでもきれいに再生できます。公開の場に投稿する前に「共有時に位置情報を削除」をオンにしましょう。"
        },
        {
          "title": "ファイル自体を上限未満に",
          "body": "2026年8月からDiscordは圧縮前にサイズを確認し、モバイルでも同じです。スマホ上のファイル自体が上限未満でなければなりません。ShrinkKitから書き出してDiscordへ直接共有しましょう。"
        }
      ],
      "checklist": [
        "目標はちょうど20MBではなく約19MB。丸めで弾かれないためです。",
        "上限はメッセージごとではなくファイルごと。19MBを2つ同時でも可。",
        "ブーストサーバーの余裕はそのサーバー内だけ有効です。"
      ],
      "faqs": [
        {
          "q": "Discordの無料上限は10MB、20MB、25MBのどれ？",
          "a": "2026年8月から20MBです。10MBはそれ以前の無料上限、25MBはさらに前の時期の数字で、どちらも古いガイドに残っています。本ページは2026-12-27に再確認しました。"
        },
        {
          "q": "20.4MBの動画が弾かれたのはなぜ？",
          "a": "上限は、Discordが行うかもしれない圧縮の前に、端末上のファイル自体のサイズで判定されます。上限より約1MB下を狙えば安定して通ります。"
        },
        {
          "q": "写真アプリから直接圧縮できますか？",
          "a": "はい。写真やファイルからShrinkKitの共有シート拡張を使い、そこでカスタム目標を設定して結果をDiscordへ共有できます。"
        }
      ]
    },
    'email-25mb-video-compression': {
      badge: 'メール添付 • 25MB',
      shortTitle: 'メール 25MB 圧縮',
      title: 'Gmailやメール添付向けにiPhone動画を25MB以下へ圧縮',
      excerpt: '多くのメールサービスは添付上限が25MB（一部の法人サーバーでは20MB）。iPhone動画を正確なMB指定で小さくし、汎用性の高いH.264で届けます。',
      steps: [
        {
          title: 'ShrinkKitでクリップを選ぶ',
          body: 'ライブラリまたはファイルアプリから動画を選びます。',
        },
        {
          title: '「メール 25MB」プリセットをタップ（または18〜20MBを指定）',
          body: 'メールはMIMEエンコードで容量が増えるため、20〜23MBを狙うとGmail・Outlook・Apple Mailで確実に届きます。',
        },
        {
          title: 'パソコンでの再生に強いH.264 + SDRを使う',
          body: 'Windows、macOS、Webメールの受信者がコーデック警告なく添付ファイルを開けます。',
        },
        {
          title: '添付して送信',
          body: '結果画面から「共有」をタップし、メールまたはGmailをそのまま選べます。',
        },
      ],
      checklist: [
        'MIMEのBase64エンコードで添付は約33%増える点に注意。厳しいサーバー向けには約18〜23MBに収めましょう。',
        '相手のWindows/Android環境が不明な場合は、HEVCよりH.264を優先しましょう。',
      ],
      faqs: [
        {
          q: '24MBの動画がGmailで送れなかったのはなぜ？',
          a: '添付ファイルはBase64エンコードで膨らみます。18〜22MBを目標にするか、Mail Dropを使えば拒否を避けられます。',
        },
      ],
    },
    'whatsapp-imessage-video-compression': {
      "badge": "メッセージ • WhatsApp",
      "shortTitle": "WhatsAppとiMessage圧縮",
      "title": "WhatsAppとiMessage用にiPhone動画を圧縮",
      "excerpt": "WhatsAppのチャット動画上限は64 MB（高速接続で100 MB）、720pまたは480pに再エンコードされます。ShrinkKitで事前圧縮するか、ドキュメントで最大2 GBそのまま送れます。",
      "steps": [
            {
                  "title": "まずWhatsAppの実際の上限を知る",
                  "body": "WhatsAppのヘルプでは、チャット動画は全プラットフォーム64 MBまで、高速接続では100 MB・最大720p、低速では64 MB・480pです（2026-12-29確認）。古い16 MBという数字は期限切れです。ステータス動画は90秒まで。"
            },
            {
                  "title": "約60 MB、720p H.264 SDRに事前圧縮",
                  "body": "ShrinkKitで64 MBを少し下回るカスタム目標を設定すれば低速接続でも通ります。720p H.264で書き出し、HDRはSDRに変換してAndroidでの色あせを防ぎ、送信前に3秒分割プレビューで顔と文字を確認しましょう。"
            },
            {
                  "title": "原画質ならドキュメントとして送る",
                  "body": "添付→ドキュメント→動画を選択：WhatsAppは最大2 GBまでそのまま送ります。相手はダウンロードしてから見るので、大事な元動画はドキュメント、日常のチャットは約60 MB経路が向きます。同じ圧縮ファイルはiMessageでもモバイル回線で速く送れます。"
            }
      ],
      "checklist": [
            "チャット動画上限64 MB、高速接続で100 MB。HDは720pのこと。",
            "ドキュメント経路は最大2 GB、再エンコードなし、先にダウンロード。",
            "SDRトーンマッピングでDolby Visionの色あせを防ぎます。"
      ],
      "faqs": [
            {
                  "q": "WhatsApp動画の上限は16 MB、64 MB、100 MBのどれ？",
                  "a": "チャット動画は全プラットフォーム64 MB、高速接続では100 MB・720pまで（2026-12-29確認のWhatsAppヘルプ）。16 MBは古い上限で期限切れです。"
            },
            {
                  "q": "WhatsAppでHD動画を送るには？",
                  "a": "送信前に画質アイコンを押してHDを選ぶか、設定→ストレージとデータ→メディアのアップロード画質で既定にします。WhatsAppのHDは720p、標準は480pで、接続状況も結果に影響します。"
            },
            {
                  "q": "iPhone動画がWhatsAppで色あせて見えるのはなぜ？",
                  "a": "一部のメッセージアプリは10ビットHDRメタデータをトーンマッピングなしで剥がします。ShrinkKitのHDR→SDR変換は肌色とハイライトを自然に保ち、ドキュメント送信なら再エンコード自体を避けられます。"
            }
      ]
},
    'preserve-hdr-dolby-vision-video': {
      badge: 'HDR・色再現 • 10-bit',
      shortTitle: '10-bit HDRを保持',
      title: 'iPhoneのHDR・Dolby Vision動画を白飛びさせず圧縮する方法',
      excerpt: '圧縮したiPhone動画がグレーになったり、白飛びしたり、紫がかったりする問題を解決。10ビットHDRのネイティブ保持か、正確なHDR→SDRトーンマッピングを選べます。',
      steps: [
        {
          title: 'ShrinkKitでHDR動画を開く',
          body: 'ShrinkKitは10ビットのHLG・PQ・Dolby Visionトラックを自動検出し、HDRバッジを付けます。',
        },
        {
          title: '「HDRを保持」か「SDRに変換」を選ぶ',
          body: '「HDRを保持」はAppleデバイスや最新テレビ向けに10ビットのダイナミックレンジをそのまま保持。「SDRに変換」はどこへでも送れるよう適切にトーンマッピングします。',
        },
        {
          title: '3秒スプリットプレビューでハイライトを確認',
          body: '全体を書き出す前に、明るい空と肌色を左右で見比べられます。',
        },
      ],
      checklist: [
        'トーンマッピングなしでHDR映像を8ビットH.264でエンコードするのは厳禁です。',
        'iPhone・iPad・Mac・Apple TV用のアーカイブには「HDRを保持」がおすすめです。',
      ],
      faqs: [
        {
          q: '他の圧縮アプリだとHDR動画が露出オーバーになるのはなぜ？',
          a: '10ビットのHLG/PQを色空間変換なしに標準の8ビットSDRとしてデコードするため、ハイライトが飛んでしまいます。ShrinkKitは両方の経路を明示的に処理します。',
        },
      ],
    },
    'hevc-vs-h264-iphone': {
      badge: 'コーデック • HEVC vs H.264',
      shortTitle: 'HEVCとH.264の選び方',
      title: 'iPhoneのHEVC（H.265）とH.264、どちらを選ぶ？',
      excerpt: 'HEVCは同じ画質で最大40〜50%小さくなります。一方H.264は、ほぼすべての古い画面やブラウザで再生できる安心感があります。',
      steps: [
        {
          title: '個人保存とAppleエコシステムにはHEVC（H.265）',
          body: '4Kと10ビットHDRを保ったまま、iPhoneとiCloudの空き容量を増やすのに最適です。',
        },
        {
          title: 'Discord・メール・古いPCにはH.264',
          body: '相手が古いブラウザ、Windows Media Player、埋め込みWebプレイヤーを使う場合に最適です。',
        },
      ],
      checklist: [
        'ライブラリの一括整理（Space Saver）にはHEVCを。',
        '最後の20%のファイルサイズより互換性を優先するならH.264を。',
      ],
      faqs: [
        {
          q: 'HEVCはiPhoneでの圧縮が遅いのですか？',
          a: 'いいえ。最近のiPhoneにはHEVC・H.264両対応のVideoToolboxハードウェアエンコーダが搭載されています。',
        },
      ],
    },
    'keep-video-metadata-gps-albums': {
      badge: 'メタデータ • アルバム',
      shortTitle: '日時・GPS・アルバムを保持',
      title: '圧縮しても撮影日時・GPS・アルバムを保持する方法',
      excerpt: '多くの圧縮アプリは撮影日時をリセットし、GPSやアルバムの紐付けを失います。ShrinkKitは作成日時・位置情報・お気に入り・アルバムを自動で保持します。',
      steps: [
        {
          title: '「メタデータとアルバムを保持」がオンか確認',
          body: 'ShrinkKitはデフォルトで元のタイムスタンプ、GPS座標、お気に入り状態を保持します。',
        },
        {
          title: '任意：「共有時に位置情報を削除」をオン',
          body: 'ライブラリ内のコピーはそのままに、共有する書き出しだけGPS座標を取り除けます。',
        },
        {
          title: '圧縮したクリップを写真アプリで確認',
          body: '小さくなった動画も、同じ年・同じ旅行・同じアルバムの中に残ります。',
        },
      ],
      checklist: [
        '個人ライブラリの整理には「メタデータとアルバムを保持」をオンのままに。',
        'オンラインで公開共有するときは「位置情報を削除」をオンにしましょう。',
      ],
      faqs: [
        {
          q: '圧縮した動画が「最近の項目」の一番下に今日の日付で移動しませんか？',
          a: '移動しません。ShrinkKitは元の作成日時をPhotoKitのアセットに書き戻すため、本来の時系列の位置に残ります。',
        },
      ],
    },
    'free-up-iphone-storage-without-icloud': {
      badge: '容量節約 • Space Saver',
      shortTitle: 'iCloud+なしで容量確保',
      title: 'iCloud+を増量せずにiPhoneの空き容量を数十GB増やす方法',
      excerpt: 'iCloud+の月額プランを上げるのはもう終わりに。4K動画の一括圧縮、Live Photosのスリム化、重複バーストの整理をすべて端末内で行い、数十GBを取り戻せます。',
      steps: [
        {
          title: 'ShrinkKitの「Space Saver」タブを開く',
          body: '大きな4K動画・Live Photos・類似バーストごとに、取り戻せるGB数が一目で分かります。',
        },
        {
          title: '一番大きな動画をまとめて圧縮',
          body: '巨大なクリップを複数キューに入れ、Dynamic Islandで進捗をライブ確認できます。',
        },
        {
          title: '類似写真と太いLive Photosを整理',
          body: '各バーストのベストショットを残し、不要なLive Photosをスリム化します。',
        },
      ],
      checklist: [
        '新しいコピーの出来栄えを確認したら、iOSの「最近削除した項目」を空にしましょう。',
        '500MB超の動画から始めると、最速でGB単位の成果が出ます。',
      ],
      faqs: [
        {
          q: 'iCloudに保存された動画（「iPhoneのストレージを最適化」）も圧縮できますか？',
          a: 'はい。ShrinkKitが必要なアセットをその場でダウンロードし、端末内で圧縮して、小さくなった版をライブラリに戻します。',
        },
      ],
    },
    'shrink-live-photos-iphone': {
      badge: 'Live Photos • 整理',
      shortTitle: 'Live Photosをスリム化',
      title: 'iPhoneのLive Photosを小さくしてGB単位で節約',
      excerpt: 'Live Photoには静止画の裏に3秒のMOV動画が隠れています。不要なLive Photosをくっきりした静止画に変換し、お気に入りはそのまま残せます。',
      steps: [
        {
          title: 'Space Saverまたはツールで「Live Photoスリム化」を開く',
          body: 'ShrinkKitがLive Photosをスキャンし、取り戻せる容量の合計を推定します。',
        },
        {
          title: '動きが要らないLive Photosを選ぶ',
          body: '領収書・書類・風景・静物などのショットに、3秒の動画はほとんど必要ありません。',
        },
        {
          title: '静止画に変換し、元を「最近削除した項目」へ',
          body: '高解像度の静止画フレーム、日時、GPS、アルバムの紐付けはそのまま残ります。',
        },
      ],
      checklist: [
        'ペット・子ども・アクションシーンの瞬間はLiveの動きを残しましょう。',
        '静物やカメラで撮ったスクリーンショット風の写真はスリム化で即節約。',
      ],
      faqs: [
        {
          q: 'Live Photoをスリム化すると静止画の解像度は下がりますか？',
          a: '下がりません。付随する動画ストリームだけを取り除き、静止画はフル解像度のまま保持されます。',
        },
      ],
    },
    'clean-similar-duplicate-photos-iphone': {
      badge: '写真整理 • Vision',
      shortTitle: '類似・重複写真を整理',
      title: 'iPhoneの類似写真・重複写真を整理する方法',
      excerpt: 'バースト撮影やそっくりな写真が、気づかないうちにGB単位で容量を圧迫。ShrinkKitはApple Visionで端末内クラスタリングし、ベストショットをおすすめします。',
      steps: [
        {
          title: 'ShrinkKitで「類似・重複写真」を起動',
          body: '2段階のローカルクラスタリングで、完全な重複とほぼ同一のバーストを正確に見つけます。',
        },
        {
          title: '自動選択されたベストショットを確認',
          body: 'ShrinkKitはお気に入り、開いた目、シャープさ、解像度、Live Photoかどうかを優先します。',
        },
        {
          title: '選んだ余分な写真を安全に整理',
          body: '余分な写真はiOSの「最近削除した項目」へ移動するので、必要なら30日以内に復元できます。',
        },
      ],
      checklist: [
        '「整理」をタップする前に、各グループをざっと確認しましょう。',
        'お気に入りは自動的にベストショットとして優先されます。',
      ],
      faqs: [
        {
          q: 'ShrinkKitはどうやってベストショットを選ぶのですか？',
          a: 'お気に入りを最優先に、顔と目の品質、シャープさ、画素解像度、Live Photoかどうかをスコア化して選びます。',
        },
      ],
    },
    'batch-compress-photos-heic-jpg': {
      badge: '写真圧縮 • HEIC/JPG',
      shortTitle: '写真をまとめて圧縮',
      title: 'iPhoneの写真をまとめて圧縮（HEIC・JPG）',
      excerpt: '48MPのProRAW、一眼のRAW、重いJPEG書き出しを、適切なSDRトーンマッピングと完全なEXIF保持で、くっきりしたHEICやJPGにまとめて変換できます。',
      steps: [
        {
          title: 'ツールで「写真の一括圧縮」を開く',
          body: '重い写真や48MPのショットを一度に何十枚も選べます。',
        },
        {
          title: '目標品質か最大サイズを選ぶ',
          body: '効率最大ならHEIC、どこへでも送るならJPGを選びます。',
        },
        {
          title: '安全に書き出すか元を置き換える',
          body: '日時とアルバムを保持したままライブラリへ保存します。',
        },
      ],
      checklist: [
        'iPhone/MacでのアーカイブにはHEICを。',
        '古いWebフォームへのアップロードにはJPGを。',
      ],
      faqs: [
        {
          q: 'iPhoneのHDRゲインマップ写真も正しく扱えますか？',
          a: 'はい。ShrinkKitは適切なSDRトーンマッピングを適用するため、ハイライトが飛んだり暗くなったりしません。',
        },
      ],
    },
    'video-to-gif-extract-audio-iphone': {
      badge: 'ツール • GIFと音声',
      shortTitle: '動画をGIF化・音声抽出',
      title: 'iPhone動画をGIFに変換・音声を抽出する方法',
      excerpt: '短いクリップを共有しやすいGIFに変換したり、講義や音楽クリップからクリーンなM4A/AAC音声を取り出したり。Web変換サイトもアップロード待ちも不要です。',
      steps: [
        {
          title: 'ツール →「動画をGIFに」または「音声を抽出」を開く',
          body: '写真アプリやファイルアプリから任意の動画を選べます。',
        },
        {
          title: 'トリミングや出力設定を調整',
          body: 'フレームレートと幅を設定して軽くてくっきりしたGIFに。または音声をそのまま抽出します。',
        },
        {
          title: 'そのまま保存・共有',
          body: 'ファイル、メッセージ、Discordへ直接書き出せます。',
        },
      ],
      checklist: [
        'GIFは10秒以下・15〜20fpsに収めると、滑らかでコンパクトなファイルになります。',
      ],
      faqs: [
        {
          q: '動画のGIF化や音声抽出にネット接続は必要ですか？',
          a: 'いいえ。すべてiPhone上でオフラインで動作します。',
        },
      ],
    },
    'compress-without-full-photo-access': {
      badge: 'プライバシー • 権限ゼロ',
      shortTitle: 'フルアクセスなしで圧縮',
      title: '写真へのフルアクセスなしで動画を圧縮する方法',
      excerpt: '写真ライブラリへのフルアクセスはちょっと…という方へ。ShrinkKitはAppleのプライベートなPhotosPickerと、ファイル/iCloud Driveのピッカーだけで完結します。',
      steps: [
        {
          title: '「権限なしで動画を選ぶ」または「ファイルから読み込む」を選ぶ',
          body: '圧縮したい動画だけを選ぶので、ShrinkKitがライブラリの残りを見ることは一切ありません。',
        },
        {
          title: '圧縮して共有または保存',
          body: '共有シートから直接書き出すか、圧縮結果だけを写真アプリへ戻せます。',
        },
      ],
      checklist: [
        '単発のクリップには、プライバシー最大のPhotosPickerを。',
        'フルアクセスは、Space Saverにライブラリ全体から大きなファイルを探させたいときだけ許可しましょう。',
      ],
      faqs: [
        {
          q: '写真の権限で「許可しない」を押してしまっても使えますか？',
          a: 'はい。PhotosPicker、ファイルからの読み込み、共有シート拡張機能はすべて、ライブラリへのフル権限なしで動作します。',
        },
      ],
    },
    'split-preview-anti-bloat-compression': {
      badge: '画質 • プレビューとガードレール',
      shortTitle: '3秒スプリットプレビューと保護',
      title: '3秒スプリットプレビュー：肥大化を防ぐガードレール',
      excerpt: '5分かけてエンコードしたのに、ぼやけた映像やもっと大きなファイルができたら台無し。3秒を左右でプレビューし、最適化済みのクリップは自動でスキップします。',
      steps: [
        {
          title: '動画で「3秒スプリットプレビュー」をタップ',
          body: 'ShrinkKitは3秒分だけを数秒でエンコードするので、実際の圧縮アーティファクトをその場で確認できます。',
        },
        {
          title: 'カーテンを「元の動画」と「圧縮後」の間でスライド',
          body: '文字・顔・細かい質感を、確定前にチェックできます。',
        },
        {
          title: '肥大化防止のガードレールがキューを守る',
          body: '出力が元の動画より大きくなる、またはほとんど小さくならない場合、ShrinkKitは自動でスキップします。',
        },
      ],
      checklist: [
        '水・紙吹雪・夜景など複雑なシーンを圧縮するときはスプリットプレビューを使いましょう。',
      ],
      faqs: [
        {
          q: '動画が「スキップ済み（すでに最適）」と表示されたのはなぜ？',
          a: 'その動画はすでに十分に圧縮されています。再エンコードするとバッテリーを浪費するかファイルが大きくなるため、ShrinkKitのガードレールが守ってくれています。',
        },
      ],
    },
    'offline-vs-cloud-video-compression': {
      badge: '比較 • プライバシー',
      shortTitle: 'オフライン vs クラウド圧縮',
      title: 'オフライン圧縮がクラウド圧縮に勝る理由',
      excerpt: '2GBの4K動画をWeb圧縮サイトへアップロードするのは遅く、モバイルデータを消費し、私的な映像を第三者のサーバーに渡すことになります。端末内処理が勝る理由を解説します。',
      steps: [
        {
          title: '速度を比較：ローカルVideoToolbox vs アップロード＋待機＋ダウンロード',
          body: '端末内のハードウェアエンコードは、クラウドサイトが2GBファイルのアップロードを終える前に完了します。',
        },
        {
          title: 'プライバシーとメタデータを比較',
          body: 'クラウドサイトは写真のアルバム情報を剥がし、未知の保持ポリシーへの信頼を要求します。ShrinkKitはサーバーに一切触れません。',
        },
      ],
      checklist: [
        '家族の動画や仕事の機密クリップを、広告付きWeb圧縮サイトへアップロードするのは避けましょう。',
      ],
      faqs: [
        {
          q: 'オフライン圧縮は機内や圏外でも使えますか？',
          a: 'はい。iPhone内にローカル保存されたすべての動画と写真で使えます。',
        },
      ],
    },
    "compress-video-instagram-reels-iphone": {
      badge: "SNS制限 • Instagram",
      shortTitle: "Instagramリール動画",
      title: "iPhone動画を圧縮してInstagramリールにぼやけず投稿",
      excerpt: "Instagramはアップロードされたリールをすべて再エンコードします。巨大な4Kオリジナルではなく、きれいな1080×1920で適正サイズのファイルを渡しましょう。iPhoneで先に圧縮し、プレビューを確認して最高画質でアップロードします。",
      steps: [
        {
          title: "先にトリミングして縦向きに",
          body: "圧縮前に最終の長さと9:16に編集します。Instagramのリール推奨は1080×1920（最低720ピクセル幅）。構図の失敗や冒頭の無駄は圧縮では直せません。",
        },
        {
          title: "ShrinkKitでクリップを選び目標サイズを設定",
          body: "プリセットかカスタムMB目標を選びます。1080×1920の目安は1秒あたり約1〜1.5MB、60秒のリールで約60〜90MB。4Kオリジナルよりずっと小さく、再エンコードには十分です。",
        },
        {
          title: "分割プレビューを確認、HDRが白っぽければSDRに",
          body: "プレビューの仕切りを顔や画面上の文字の上でドラッグして確認します。HDRは保持もできますが、色が灰色や紫っぽければSDR書き出しが互換性に優れます。",
        },
        {
          title: "コピーを保存し位置情報を消して最高画質で投稿",
          body: "共有前に位置情報を削除し、リール公開までオリジナルを残します。Instagramのメディア品質設定で「最高画質でアップロード」をオンにし、Wi-Fiで投稿すると弱い回線での画質低下を避けられます。",
        },
      ],
      checklist: [
        "撮影時のフレームレート（30または60fps）を維持し、720pを1080×1920に拡大しない。",
        "Instagramからダウンロードしたコピーを再圧縮しない。二重圧縮がぼやけの原因です。",
        "リールを投稿し別の端末で確認するまでオリジナルを残す。",
      ],
      faqs: [
        {
          q: "投稿後にリールがぼやけるのはなぜ？",
          a: "Instagramはすべてのアップロードを再エンコードします。ぼやけの主因は、すでに一度圧縮されたファイル、720ピクセル未満の画面、「最高画質でアップロード」がオフのいずれかです。きれいな1080×1920で1秒あたり約1〜1.5MBのソースを渡しましょう。",
        },
        {
          q: "どうせ再圧縮されるのに先に圧縮する意味は？",
          a: "取捨選択を自分でコントロールできます。適正サイズならアップロードが速くモバイル回線でも失敗しにくく、送信前に分割プレビューで顔や文字を確認できます。",
        },
        {
          q: "HDRとSDRどちらで投稿すべき？",
          a: "プレビューでHDRの色が白っぽければSDR書き出しを。色が正常ならHDR保持で、対応画面では広い色域を活かせます。",
        },
      ],
    },
    "compress-video-under-100mb-iphone": {
      badge: "アップロード制限 • 100 MB",
      shortTitle: "動画を100 MB以下に",
      title: "iPhoneで動画を100 MB以下に圧縮する方法",
      excerpt: "目標はちょうど100ではなく92〜95 MB。ShrinkKitでその目標サイズを設定し、長さに合わせて解像度を選び（約3分まで1080p、それ以上は720p）、分割プレビューで確認すれば、アップロード先に一発で通ります。",
      steps: [
        {
          title: "まず長さを確認する",
          body: "100 MBはビットレートの予算そのもので、長さがすべてを決めます。目標95 MBなら、1分で約12.7 Mbps（1080pでも十分きれい）、3分で約4.2 Mbps、5分で約2.5 Mbps、10分では約1.3 Mbpsしかありません。不要な秒数を先に切るほど、残りの1秒あたりの画質が上がります。",
        },
        {
          title: "ShrinkKitで92〜95 MBを目標サイズに設定",
          body: "動画を選び、カスタム目標に100ではなく92〜95 MBを入力します。サイトごとにMBの数え方が違い、コンテナのオーバーヘッドも加わるため、この余裕が100.4 MBで弾かれる事態を防ぎます。ビットレートはShrinkKitが計算するので、手計算は不要です。",
        },
        {
          title: "解像度を予算に合わせる",
          body: "2〜3分以内なら1080p HEVCでもシャープです。3〜5分では、トークや画面録画なら1080pでも大丈夫ですが、動きの速い映像は720pの方がきれいです。5分を超えたら720pを選びましょう。ビットレート不足でブロックノイズだらけの1080pより、クリーンな720pが常に上です。",
        },
        {
          title: "分割プレビューで確認してからアップロード",
          body: "確定前にプレビューの仕切りを動かし、顔や画面上の文字をチェックします。圧縮コピーを保存し、ポータルやフォームへ送る前に位置情報を削除。アップロード完了が確認できるまでオリジナルは残しておきましょう。",
        },
      ],
      checklist: [
        "目標は92〜95 MB。ちょうど100 MBにはしない——余裕が数え方の違いを吸収します。",
        "先にトリミング、次に圧縮。短いほど1秒あたりのビットレートが増えます。",
        "長い動画＋速い動きなら720p。1.3 Mbpsの予算で1080pを無理に維持しない。",
      ],
      faqs: [
        {
          q: "ちょうど100 MBのファイルが弾かれたのはなぜ？",
          a: "1 MBを1,000,000バイトと数えるサイトと1,048,576バイトと数えるサイトがあり、ファイルコンテナのオーバーヘッドも上乗せされます。92〜95 MBを目標にすれば、どちらの数え方でも余裕を持って通ります。",
        },
        {
          q: "100 MBに何分の動画がきれいに入りますか？",
          a: "シャープな1080pで約2〜3分、良好な720p（落ち着いた場面なら1080pも可）で約5分、10分では720pのみで動きのある場面は目に見えて柔らかくなります。計算は固定です。95 MBを多くの秒に分けるほど、1秒あたりのビットは減ります。",
        },
        {
          q: "解像度とフレームレート、どちらを先に下げるべき？",
          a: "解像度が先です。1080pから720pへの変更は60 fpsから30 fpsよりはるかに多くのビットレートを節約でき、見る人が先に気づくのはブロックノイズです。画面録画でない限り、撮影時のフレームレートは維持しましょう。",
        },
      ],
    },
    "compress-iphone-screen-recording": {
      badge: "画面収録 • iPhone",
      shortTitle: "画面収録の圧縮",
      title: "iPhoneの画面収録を文字がぼやけずに圧縮する方法",
      excerpt: "画面収録はほとんどのフレームがほぼ静止しているのでよく縮みますが、小さなUI文字が真っ先にぼやけます。1080pを維持し、ShrinkKitで目標サイズを設定して、確定前に分割プレビューで一番小さい文字を確認しましょう。",
      steps: [
        {
          title: "圧縮の前に間をカットする",
          body: "画面収録には無駄な時間が溜まります。アプリの読み込み待ち、考え込む間、払いのけた通知。まず「写真」で前後をトリミングしましょう。1分切れば1分分のビットレートが不要になり、同じ目標サイズでも秒あたりのビットが増えます。",
        },
        {
          title: "ShrinkKitで収録を選び、目標サイズを設定",
          body: "プリセットかカスタムMB目標を選びます。目安として、1080pの画面収録は1分あたり約15〜30MB（約2〜4Mbps）で読める画質を保てます。静止画面は実写映像よりずっと圧縮が効くからです。5分のチュートリアルなら1080pで約75〜150MB、720pで約40〜75MBです。",
        },
        {
          title: "文字を守る：解像度優先、プレビューは小さい文字で",
          body: "実写と違い、画面収録の成否は一番小さい文字——メニュー、コード、吹き出し——で決まります。視聴者が読みながら見るなら1080pを維持し、大きなボタンの操作説明だけ720pに落としましょう。分割プレビューの境界線を一番小さい文字の上にドラッグし、ちらついたり崩れたりするなら解像度ではなく目標サイズを上げてください。",
        },
        {
          title: "コピーを保存し、拡大して確認してから送る",
          body: "圧縮コピーを書き出したら開いて、文字の多いフレームを拡大して読めるか確認してから共有しましょう。サポートチケットや公開投稿に出す場合は位置情報を外し、相手が読めると確認するまで元のファイルは残してください。",
        },
      ],
      checklist: [
        "まず間をカット——無駄な秒も有用な秒も同じビットレートを消費します。",
        "文字の多い収録は1080p、小さい文字を読む必要がないときだけ720p。",
        "プレビューはホーム画面ではなく一番小さい文字で判断を。",
      ],
      faqs: [
        {
          q: "iPhoneの画面収録はなぜこんなに大きい？",
          a: "iOSは高速スクロールでも滑らかになるよう、画面全体を高ビットレートで録画します。ほとんどのフレームがほぼ変わらなくてもです。その余裕こそ圧縮で取り戻せる部分で、静止画面は同じ長さの実写映像より秒あたりのビットがずっと少なくて済みます。",
        },
        {
          q: "画面収録は1080pと720pのどちら？",
          a: "視聴者がメニューやコード、メッセージを読むなら1080pです。小さい文字が720pで真っ先に崩れる場所だからです。大きなボタンの操作説明やゲームクリップなど、小さい文字を読む必要がないものは720pで問題なく、サイズはおよそ半分になります。",
        },
        {
          q: "5分の画面収録はどこまで小さくなる？",
          a: "1080pで1分あたり約15〜30MBの読める予算なら、約75〜150MBです。720pなら約40〜75MB。ほぼ静止したスライドや設定画面は下限寄り、高速スクロールやワイプ動画は上限寄りになります。",
        },
      ],
    },
    "compress-video-for-x-twitter": {
      badge: "SNS制限 • X",
      shortTitle: "X 512 MB 動画",
      title: "iPhone動画をX用に512MB以下へ圧縮する方法",
      excerpt: "Xの無料アカウントは動画140秒・512MBまで。2分20秒以内に切り、ShrinkKitで1080p H.264の目標サイズを設定すれば投稿できます。",
      steps: [
        {
          title: "まず2分20秒以内に切る",
          body: "Xの無料アカウントには長さ140秒（2分20秒）と512MBの二つの上限があります。圧縮で減るのは容量だけで長さは変わらないため、3分の動画はどれだけ小さくしても拒否されます。先に「写真」で短くするか、2分20秒以内のパートに分けてください。",
        },
        {
          title: "ShrinkKitで512MB未満の目標サイズを設定",
          body: "ShrinkKitで動画を選び、MB単位の目標サイズを設定します。丸めで上限を超えないよう最大でも約480MBが安全です。実際はそこまで要りません。140秒を150MBにしても約8.6Mbpsあり、1080pには十分でアップロードも速くなります。超過の主犯は4K/60で、Appleの見積もりでは1分約400MB、2分20秒で約930MBになります。",
        },
        {
          title: "1080p H.264 SDRで書き出し、分割プレビューで確認",
          body: "Xはアップロードされた動画をすべて再エンコードして再生します。4Kを送っても、そのビットの大半は再エンコードで捨てられます。きれいな1080p H.264 SDRファイルの方が良い入力になり、HDRの白っぽさも避けられます。分割プレビューの境界を顔・文字・速い動きの上にドラッグして確認してください。",
        },
        {
          title: "位置情報を消して投稿し、原本は残す",
          body: "Xの投稿は公開されます。場所自体が内容でない限り、共有前に位置情報を削除してください。原本は投稿が公開され正常に再生されるまで残し、その後で4Kマスターを残す価値があるか判断しましょう。",
        },
      ],
      checklist: [
        "まず長さ（無料アカウントは2分20秒以内）、次に容量（512MB以下、目標は約480MB以下）。",
        "Xの再エンコード後は、4K HEVC HDRより1080p H.264 SDRの方が有利です。",
        "目標120〜200MBならアップロードが速く、1080pのビットレートも十分です。",
      ],
      faqs: [
        {
          q: "2分のiPhone動画がXに拒否されたのはなぜですか？",
          a: "長さではなく容量です。Appleの見積もりでは4K/60のiPhone録画は1分約400MBで、2分なら約800MBとなり、無料アカウントの512MB上限を大きく超えます。上限未満の目標サイズに圧縮すれば投稿できます。",
        },
        {
          q: "4KでアップロードすればXの画質は良くなりますか？",
          a: "たいてい良くなりません。Xはすべてのアップロードを再エンコードするため、余分な4Kビットレートの大半はその段階で捨てられます。よく作られた1080p H.264ファイルは、はるかに小さい容量と時間できれいな入力を渡せます。",
        },
        {
          q: "60秒の動画にはどの目標サイズが適していますか？",
          a: "約60〜100MBです。1080pで約8〜13Mbpsに相当し、画質もアップロード速度も快適です。512MBまで許容されますが、Xの再エンコード後に上限いっぱいまで使うメリットはありません。",
        },
      ],
    },
    'compress-video-for-tiktok-iphone': {
      "badge": "SNS投稿 • TikTok",
      "shortTitle": "TikTok動画をぼかさない",
      "title": "iPhone動画をTikTok向けにぼかさず圧縮",
      "excerpt": "TikTokは投稿をすべて再エンコードします。ShrinkKitで1080×1920 H.264 SDR・約8〜10Mbpsで書き出し、高画質アップロードをオンに。",
      "steps": [
        {
          "title": "元動画から、1080×1920で始める",
          "body": "他アプリからダウンロードしたコピーではなくカメラの元動画を使いましょう。そのファイルは一度圧縮済みで、TikTokがさらに圧縮します。縦1080×1920（9:16）がフィードを埋めます。4K投稿は、TikTokの再エンコードに捨てるピクセルを増やすだけになりがちです。"
        },
        {
          "title": "長さから目標サイズを決める",
          "body": "実用的な出発点は1080p/30fpsで約8〜10Mbps、つまり1秒あたり約1〜1.25MBです。30秒で約30〜38MB、1分で約60〜75MB。ShrinkKitでその値をカスタムMB目標に設定し、H.264 SDRで書き出しましょう。HDRのトーンマッピングはプラットフォーム任せにせず自分で行います。"
        },
        {
          "title": "顔・文字・動きで分割プレビューを判定",
          "body": "3秒分割プレビューを一番厳しい場面へドラッグしましょう。顔、画面上の文字、速いパン、紙吹雪や水面。ブロック状に崩れるならMB目標を上げてください。解像度を戻してもビットレート不足はまず直りません。"
        },
        {
          "title": "高画質アップロードをオンにして投稿",
          "body": "TikTokの投稿画面で「その他のオプション」を開き、「高画質アップロードを許可」を有効にしましょう（バージョンによりUpload HDと表示、名称は更新で変わります）。場所が主題でなければ位置情報を外し、投稿が公開され正しく再生されるまで元動画を残しましょう。"
        }
      ],
      "checklist": [
        "TikTokの再エンコード後は、4K HDR投稿より1080×1920 H.264 SDR。",
        "30fpsでは1秒あたり約1〜1.25MBを目安に。速い動きは多めに。",
        "元動画があるのにダウンロードしたコピーを再投稿しない。"
      ],
      "faqs": [
        {
          "q": "投稿後にTikTokがぼやけるのはなぜ？",
          "a": "TikTokはすべての投稿を自社の再生用に再エンコードするため、多少の軟化は普通です。明らかなぼやけは、高画質アップロードがオフ、動きに対してビットレート不足、または他プラットフォームで圧縮済みのコピーを投稿した場合に起きます。"
        },
        {
          "q": "4Kで投稿すればTikTokの画質は良くなりますか？",
          "a": "たいてい良くならず、アップロードもずっと遅くなります。視聴者の大半は1080pで見ており、TikTokは自社エンコーダーで縮小します。きれいな1080×1920 H.264なら、その縮小とビットレートを自分で管理できます。"
        },
        {
          "q": "8〜10MbpsはTikTokの公式要件ですか？",
          "a": "いいえ。TikTokは通常投稿の完全な仕様を公表していないため、1080p/30fpsで約8〜10Mbpsは2026-12-27確認の実用範囲であり、公式数値ではありません。分割プレビューで判断し、文字や動きが崩れるなら目標を上げましょう。"
        }
      ]
    },
    'compress-video-for-telegram-iphone': {
      "badge": "メッセージ • Telegram",
      "shortTitle": "Telegram 動画を劣化なしで",
      "title": "TelegramでiPhone動画を圧縮なしで送る方法",
      "excerpt": "メディアとして送るとTelegramが再エンコードします。ShrinkKitで一度圧縮し、ファイルとして送ればそのまま届きます。無料2 GB、Premium 4 GBまで。",
      "steps": [
            {
                  "title": "Telegramの2つの送り方を知る",
                  "body": "ギャラリーからメディアとして送るとチャット内で再生できますが、Telegramが選んだ解像度とビットレートで再エンコードされます。ファイルとして送ればバイト列がそのまま届き、上限は無料アカウントで1ファイル2 GB、Premiumで4 GBです（2026-12-29確認）。代わりに相手はダウンロードしてから見ます。"
            },
            {
                  "title": "一度だけ、自分で決めたサイズに圧縮",
                  "body": "4Kの元動画をファイルで送れば画素も容量もそのままです。先にShrinkKitでカスタムMB目標を設定し、例えば数分の1080pを約100–200 MBに、H.264 SDRで書き出して、3秒分割プレビューで顔と文字を確認しましょう。画質はTelegramではなくあなたが決めます。"
            },
            {
                  "title": "メディアではなくファイルとして添付",
                  "body": "チャットで添付ボタンを押し「ファイル」（バージョンにより「ファイルとして送信」）を選んで、圧縮したクリップを選びます。送信前に表示サイズが書き出しと一致するか確認を。小さくなっていたらメディア経路を選んでいます。"
            },
            {
                  "title": "グループやチャンネル投稿前に位置情報を削除",
                  "body": "そのまま送るファイルはメタデータも保持します。公開グループやチャンネルへ投稿する前にShrinkKitで「共有時に位置情報を削除」をオンにし、相手の再生確認まで元動画を残しましょう。"
            }
      ],
      "checklist": [
            "メディア＝チャット内再生・Telegramが再エンコード。ファイル＝そのまま・先にダウンロード。",
            "無料上限は1ファイル2 GB、Premiumは4 GB。制限は長さではなくサイズです。",
            "先に自分のMB目標へ圧縮すれば「そのまま」が「巨大」になりません。"
      ],
      "faqs": [
            {
                  "q": "Telegramの動画がぼやけるのはなぜ？",
                  "a": "メディアとして送られ、Telegramが再エンコードしたためです。同じクリップをファイルとして送れば、無料2 GB・Premium 4 GBまで送ったそのままが届きます。本ページは2026-12-29確認。"
            },
            {
                  "q": "ファイル送信でHDRと4Kは残りますか？",
                  "a": "はい、ファイルはそのまま転送されるので解像度もHDRも残ります。広く共有するならH.264 SDRが無難です。ダウンロード後にどこでも再生でき、HDRは古い画面で色あせて見えることがあります。"
            },
            {
                  "q": "動画が2 GBを超えたら？",
                  "a": "ShrinkKitのカスタムMB目標で上限以下に圧縮するか、分割するか、Premiumの4 GB上限を使いましょう。文字の読みやすさには解像度よりビットレートを下げる方が効きます。"
            }
      ]
},
  },
  ko: {
    'compress-4k-iphone-video': {
      badge: '동영상 압축 • 4K',
      shortTitle: '4K 동영상 고화질 압축',
      title: '아이폰 4K 동영상을 화질 손실 없이 압축하는 방법',
      excerpt: '아이폰 4K/60fps 동영상을 Apple VideoToolbox HEVC로 70~85% 줄이면서 화질, 촬영 날짜, GPS, 앨범은 그대로 유지하세요.',
      steps: [
        {
          title: 'ShrinkKit에서 가장 큰 4K 동영상 고르기',
          body: 'ShrinkKit을 열고 "큰 파일 순"으로 정렬하세요. 4K/60fps와 HDR 같은 무거운 클립이 정확한 파일 크기와 함께 맨 위에 나타납니다.',
        },
        {
          title: '스마트 압축 또는 맞춤 해상도 선택',
          body: '스마트 압축은 비트레이트와 해상도(예: 4K 또는 1080p HEVC)의 균형을 맞춰 깨짐 없이 최대한 줄여 줍니다.',
        },
        {
          title: '3초 분할 미리보기로 확인하기',
          body: '3초 샘플 클립 위에서 라이브 커튼을 드래그해 전체 인코딩 전에 선명도와 색감을 확인하세요.',
        },
        {
          title: '저장하고 원본은 최근 삭제된 항목으로',
          body: 'ShrinkKit이 오디오/비디오 트랙 무결성을 검증하고 날짜·GPS·앨범을 이전한 뒤, 원본을 한 번의 탭으로 안전하게 지울 수 있게 합니다.',
        },
      ],
      checklist: [
        '아이폰에서 압축 효율을 최대로 높이려면 HEVC(H.265)를 사용하세요.',
        '"메타데이터 및 앨범 유지"를 켜 두면 타임라인의 시간 순서가 그대로 유지됩니다.',
        '빠른 움직임이나 나뭇잎 장면에서는 3초 분할 미리보기로 꼭 확인하세요.',
      ],
      faqs: [
        {
          q: '1GB짜리 아이폰 4K 동영상에서 얼마나 절약할 수 있나요?',
          a: '대부분의 4K/60fps 동영상은 약 1.0GB에서 150~280MB로 줄면서도 휴대폰과 TV 화면에서 선명함을 유지합니다.',
        },
        {
          q: 'ShrinkKit이 원본 동영상을 자동으로 삭제하나요?',
          a: '아니요. 항상 압축 결과를 먼저 확인한 뒤 "원본 삭제"를 탭해야 기존 복사본이 iOS 최근 삭제된 항목(30일간 복구 가능)으로 이동합니다.',
        },
      ],
    },
    'discord-10mb-video-compression': {
      "badge": "업로드 제한 • Discord",
      "shortTitle": "Discord 20MB 압축",
      "title": "아이폰 영상을 Discord 20MB 이하로 맞추기",
      "excerpt": "Discord 무료 한도는 2026년 8월 10MB에서 20MB로 올랐습니다. ShrinkKit에서 19MB 맞춤 목표를 설정하고 공유 시트에서 바로 보내세요.",
      "steps": [
        {
          "title": "먼저 내 한도 확인하기",
          "body": "2026년 8월부터 무료 한도는 파일당 20MB이며 그 전에는 10MB였습니다(2026-12-27 확인). Nitro Basic은 50MB, Nitro는 최대 1GB입니다. 부스트 레벨 2 서버는 모두 50MB, 레벨 3은 100MB이지만 그 서버 안에서만 적용됩니다. Discord는 한도를 실험 중이라고 하므로 앱 표시가 정답입니다."
        },
        {
          "title": "ShrinkKit에서 약 19MB 맞춤 목표 설정",
          "body": "ShrinkKit 또는 iOS 공유 시트에서 영상을 열고 한도 바로 아래로 맞춤 MB 목표를 설정하세요. 무료 계정은 약 19MB입니다. 오래된 10MB 프리셋도 통과하지만 예산의 절반만 써서 괜히 부드러워집니다."
        },
        {
          "title": "H.264 SDR로 내보내고 공개 서버에서는 위치 제거",
          "body": "H.264 SDR은 오래된 Windows PC와 웹 브라우저에서도 깨끗하게 재생됩니다. 공개 장소에 게시하기 전에 공유 시 위치 제거를 켜세요."
        },
        {
          "title": "파일 자체를 한도 아래로",
          "body": "2026년 8월부터 Discord는 압축 전에 크기를 확인하며 모바일도 마찬가지입니다. 휴대폰의 파일 자체가 한도 아래여야 합니다. ShrinkKit에서 내보내 Discord로 바로 공유하세요."
        }
      ],
      "checklist": [
        "목표는 정확히 20MB가 아닌 약 19MB로. 반올림으로 거부되지 않게요.",
        "한도는 메시지가 아닌 파일당입니다. 19MB 두 개를 함께 보낼 수 있습니다.",
        "부스트 서버의 여유는 그 서버 안에서만 유효합니다."
      ],
      "faqs": [
        {
          "q": "Discord 무료 한도는 10MB, 20MB, 25MB 중 무엇인가요?",
          "a": "2026년 8월부터 20MB입니다. 10MB는 그 이전 무료 한도, 25MB는 더 이른 시기의 수치이며 둘 다 오래된 가이드에 남아 있습니다. 이 페이지는 2026-12-27에 다시 확인했습니다."
        },
        {
          "q": "20.4MB 영상이 거부된 이유는?",
          "a": "한도는 Discord가 할 수도 있는 압축 전에 기기의 파일 자체 크기로 판정됩니다. 한도보다 약 1MB 아래를 노리면 안정적으로 통과합니다."
        },
        {
          "q": "사진 앱에서 바로 압축할 수 있나요?",
          "a": "네. 사진이나 파일에서 ShrinkKit 공유 시트 확장을 사용해 맞춤 목표를 설정하고 결과를 Discord로 공유하세요."
        }
      ]
    },
    'email-25mb-video-compression': {
      badge: '이메일 첨부 • 25MB',
      shortTitle: '이메일 25MB 압축',
      title: 'Gmail·이메일 첨부용으로 아이폰 동영상 25MB 이하 압축하기',
      excerpt: '대부분의 메일 서비스는 첨부를 25MB로 제한합니다(일부 회사 서버는 20MB). 아이폰 동영상을 정확한 MB 크기로 줄이고 범용 H.264로 보내세요.',
      steps: [
        {
          title: 'ShrinkKit에서 클립 선택하기',
          body: '보관함이나 파일 앱에서 동영상을 고르세요.',
        },
        {
          title: '"이메일 25MB" 프리셋 탭하기(또는 18~20MB 입력)',
          body: '메일 인코딩에는 MIME 오버헤드가 붙기 때문에 20~23MB를 노리면 Gmail, Outlook, Apple Mail에서 확실히 전달됩니다.',
        },
        {
          title: '데스크톱 재생을 위해 H.264 + SDR 사용',
          body: 'Windows, macOS, 웹메일 수신자가 코덱 경고 없이 첨부를 재생할 수 있습니다.',
        },
        {
          title: '첨부하고 보내기',
          body: '결과 화면에서 공유를 탭하고 Mail이나 Gmail을 바로 선택하세요.',
        },
      ],
      checklist: [
        'MIME Base64 인코딩으로 첨부가 약 33% 불어난다는 점을 기억하세요. 엄격한 서버에는 약 18~23MB로 맞추는 게 좋습니다.',
        '상대방의 Windows/Android 환경을 모를 때는 HEVC보다 H.264를 우선하세요.',
      ],
      faqs: [
        {
          q: '24MB 동영상이 Gmail에서 왜 실패했나요?',
          a: '첨부 파일은 Base64로 인코딩되면서 크기가 늘어납니다. 18~22MB를 목표로 하거나 Mail Drop을 쓰면 거부를 피할 수 있습니다.',
        },
      ],
    },
    'whatsapp-imessage-video-compression': {
      "badge": "메시징 • WhatsApp",
      "shortTitle": "WhatsApp·iMessage 압축",
      "title": "WhatsApp과 iMessage용 iPhone 동영상 압축",
      "excerpt": "WhatsApp 채팅 동영상 한도는 64 MB(빠른 연결 100 MB)이며 720p나 480p로 다시 인코딩됩니다. ShrinkKit에서 미리 압축하거나 문서로 최대 2 GB 그대로 보내세요.",
      "steps": [
            {
                  "title": "먼저 WhatsApp의 실제 한도 알기",
                  "body": "WhatsApp 도움말 기준 채팅 동영상은 모든 플랫폼 64 MB까지, 빠른 연결에서는 100 MB·최대 720p, 느린 연결에서는 64 MB·480p입니다(2026-12-29 확인). 오래된 16 MB 수치는 지났습니다. 상태 동영상은 90초까지입니다."
            },
            {
                  "title": "약 60 MB, 720p H.264 SDR로 미리 압축",
                  "body": "ShrinkKit에서 64 MB보다 조금 낮은 사용자 지정 목표를 정하면 느린 연결에서도 통과합니다. 720p H.264로 내보내고 HDR은 SDR로 바꿔 Android에서 뿌옇게 되는 것을 막으며, 보내기 전 3초 분할 미리보기로 얼굴과 글자를 확인하세요."
            },
            {
                  "title": "원화질이면 문서로 보내기",
                  "body": "첨부→문서→동영상 선택: WhatsApp이 최대 2 GB까지 그대로 보냅니다. 받는 사람이 다운로드한 뒤 봐야 하므로 중요한 원본은 문서, 일상 채팅은 약 60 MB 경로가 맞습니다. 같은 압축 파일은 iMessage에서도 셀룰러에서 더 빨리 갑니다."
            }
      ],
      "checklist": [
            "채팅 동영상 한도 64 MB, 빠른 연결 100 MB. HD는 720p입니다.",
            "문서 경로는 최대 2 GB, 재인코딩 없음, 먼저 다운로드.",
            "SDR 톤 매핑으로 Dolby Vision이 Android에서 뿌옇게 되는 것을 막습니다."
      ],
      "faqs": [
            {
                  "q": "WhatsApp 동영상 한도는 16 MB, 64 MB, 100 MB 중 무엇인가요?",
                  "a": "채팅 동영상은 모든 플랫폼 64 MB, 빠른 연결에서는 100 MB·720p까지입니다(2026-12-29 확인한 WhatsApp 도움말). 16 MB는 옛 한도로 지났습니다."
            },
            {
                  "q": "WhatsApp에서 HD 동영상을 보내려면?",
                  "a": "보내기 전 화질 아이콘을 눌러 HD를 고르거나, 설정→저장공간 및 데이터→미디어 업로드 화질에서 기본값으로 정하세요. WhatsApp의 HD는 720p, 표준은 480p이며 연결 상태도 결과에 영향을 줍니다."
            },
            {
                  "q": "iPhone 동영상이 WhatsApp에서 뿌옇게 보이는 이유는?",
                  "a": "일부 메시징 앱은 톤 매핑 없이 10비트 HDR 메타데이터를 떼어 냅니다. ShrinkKit의 HDR→SDR 변환은 피부톤과 하이라이트를 자연스럽게 유지하고, 문서로 보내면 재인코딩 자체를 피할 수 있습니다."
            }
      ]
},
    'preserve-hdr-dolby-vision-video': {
      badge: 'HDR 색상 • 10-bit',
      shortTitle: '10-bit HDR 유지',
      title: '아이폰 HDR 및 Dolby Vision 동영상 색감 유지하며 압축하기',
      excerpt: '압축한 아이폰 동영상이 회색으로 뜨거나, 하얗게 날아가거나, 보라색으로 변하는 문제를 해결하세요. 10비트 HDR 원본 유지와 정확한 HDR→SDR 톤 매핑 중 선택할 수 있습니다.',
      steps: [
        {
          title: 'ShrinkKit에서 HDR 동영상 열기',
          body: 'ShrinkKit은 10비트 HLG, PQ, Dolby Vision 트랙을 자동으로 감지해 HDR 배지를 붙입니다.',
        },
        {
          title: '"HDR 유지" 또는 "SDR로 변환" 선택',
          body: '"HDR 유지"는 Apple 기기와 최신 TV를 위해 10비트 다이내믹 레인지를 그대로 보존합니다. "SDR로 변환"은 어디서든 공유할 수 있게 올바르게 톤 매핑합니다.',
        },
        {
          title: '3초 분할 미리보기로 하이라이트 확인',
          body: '전체 내보내기 전에 밝은 하늘과 피부 톤을 나란히 비교하세요.',
        },
      ],
      checklist: [
        '톤 매핑 없이 HDR 영상을 8비트 H.264 인코더로 처리하면 절대 안 됩니다.',
        '아이폰, 아이패드, Mac, Apple TV용 보관에는 "HDR 유지"를 쓰세요.',
      ],
      faqs: [
        {
          q: '다른 압축 앱은 왜 HDR 동영상을 과노출로 만드나요?',
          a: '10비트 HLG/PQ를 색 공간 변환 없이 표준 8비트 SDR로 디코딩해 하이라이트가 날아가 버립니다. ShrinkKit은 두 경로를 명시적으로 처리합니다.',
        },
      ],
    },
    'hevc-vs-h264-iphone': {
      badge: '코덱 • HEVC vs H.264',
      shortTitle: 'HEVC와 H.264 고르기',
      title: '아이폰 HEVC(H.265)와 H.264, 무엇을 고를까?',
      excerpt: 'HEVC는 같은 화질에서 최대 40~50% 더 작은 파일을 만듭니다. 반면 H.264는 거의 모든 구형 화면과 브라우저에서 재생되는 안정감이 있습니다.',
      steps: [
        {
          title: '개인 보관과 Apple 생태계에는 HEVC(H.265)',
          body: '4K와 10비트 HDR을 유지하면서 아이폰과 iCloud 공간을 비우는 데 이상적입니다.',
        },
        {
          title: 'Discord, 이메일, 구형 PC에는 H.264',
          body: '상대방이 구형 브라우저, Windows Media Player, 임베디드 웹 플레이어를 쓸 때 가장 좋습니다.',
        },
      ],
      checklist: [
        'Space Saver 일괄 보관함 정리에는 HEVC를 쓰세요.',
        '마지막 20%의 파일 크기보다 호환성이 중요하면 H.264를 쓰세요.',
      ],
      faqs: [
        {
          q: 'HEVC는 아이폰에서 압축이 더 느린가요?',
          a: '아니요. 최신 아이폰에는 HEVC와 H.264 모두를 위한 전용 VideoToolbox 하드웨어 인코더가 들어 있습니다.',
        },
      ],
    },
    'keep-video-metadata-gps-albums': {
      badge: '메타데이터 • 앨범',
      shortTitle: '날짜·GPS·앨범 유지',
      title: '압축해도 날짜·GPS·앨범을 유지하는 방법',
      excerpt: '대부분의 압축 앱은 촬영 날짜를 초기화하고 GPS와 앨범 연결을 잃어버립니다. ShrinkKit은 생성 날짜, 위치, 즐겨찾기, 앨범을 자동으로 유지합니다.',
      steps: [
        {
          title: '"메타데이터 및 앨범 유지"가 켜져 있는지 확인',
          body: 'ShrinkKit은 기본적으로 원본 타임스탬프, GPS 좌표, 즐겨찾기 상태를 보존합니다.',
        },
        {
          title: '선택 사항: "공유 시 위치 제거" 켜기',
          body: '보관함 속 복사본은 그대로 두고, 공유용 내보내기에서만 GPS 좌표를 제거합니다.',
        },
        {
          title: '사진 앱에서 압축된 클립 확인하기',
          body: '줄어든 동영상도 같은 해, 같은 여행, 같은 앨범 안에 그대로 남습니다.',
        },
      ],
      checklist: [
        '개인 보관함 정리에는 "메타데이터 및 앨범 유지"를 켠 채로 두세요.',
        '온라인에 공개 공유할 때는 "위치 제거"를 켜세요.',
      ],
      faqs: [
        {
          q: '압축한 동영상이 오늘 날짜로 "최근 항목" 맨 아래로 이동하나요?',
          a: '아니요. ShrinkKit은 원본 생성 날짜를 PhotoKit 항목에 다시 기록하므로 실제 시간 순서 자리에 그대로 남습니다.',
        },
      ],
    },
    'free-up-iphone-storage-without-icloud': {
      badge: '저장 공간 • Space Saver',
      shortTitle: 'iCloud+ 없이 용량 확보',
      title: 'iCloud+ 추가 결제 없이 아이폰 저장 공간 수십 GB 확보하기',
      excerpt: 'iCloud+ 요금제를 계속 올리는 일은 이제 그만. 4K 동영상 일괄 압축, Live Photo 다이어트, 중복 연속 촬영 정리를 모두 기기 안에서 처리해 수십 GB를 되찾으세요.',
      steps: [
        {
          title: 'ShrinkKit의 Space Saver 탭 열기',
          body: '큰 4K 동영상, Live Photo, 비슷한 연속 촬영별로 되찾을 수 있는 GB를 한눈에 볼 수 있습니다.',
        },
        {
          title: '가장 큰 동영상들을 일괄로 줄이기',
          body: '거대한 클립 여러 개를 대기열에 넣고 Dynamic Island에서 진행 상황을 실시간으로 확인하세요.',
        },
        {
          title: '비슷한 사진과 불어난 Live Photo 정리하기',
          body: '각 연속 촬영에서 가장 선명한 베스트 샷을 남기고 불필요한 Live Photo를 가볍게 만드세요.',
        },
      ],
      checklist: [
        '새 복사본이 잘 나왔는지 확인한 뒤에는 iOS 최근 삭제된 항목을 비우세요.',
        '500MB가 넘는 동영상부터 시작하면 가장 빠르게 GB를 확보할 수 있습니다.',
      ],
      faqs: [
        {
          q: 'iCloud에 저장된 동영상("iPhone 저장 공간 최적화")도 압축할 수 있나요?',
          a: '네. ShrinkKit이 필요한 항목을 그때그때 내려받아 기기에서 압축하고, 작아진 버전을 보관함에 다시 저장합니다.',
        },
      ],
    },
    'shrink-live-photos-iphone': {
      badge: 'Live Photo • 정리',
      shortTitle: 'Live Photo 가볍게 만들기',
      title: '아이폰 Live Photo를 줄여 GB 단위로 절약하기',
      excerpt: '모든 Live Photo에는 정지 이미지 뒤에 3초짜리 MOV 동영상이 숨어 있습니다. 불필요한 Live Photo는 선명한 정지 사진으로 바꾸고, 즐겨찾기는 그대로 두세요.',
      steps: [
        {
          title: 'Space Saver나 도구에서 Live Photo 다이어트 열기',
          body: 'ShrinkKit이 Live Photo를 스캔해 되찾을 수 있는 전체 공간을 추정합니다.',
        },
        {
          title: '움직임이 필요 없는 Live Photo 고르기',
          body: '영수증, 문서, 풍경, 정물 사진에는 3초 클립이 거의 필요 없습니다.',
        },
        {
          title: '정지 사진으로 바꾸고 원본은 최근 삭제된 항목으로',
          body: '고해상도 정지 프레임, 날짜, GPS, 앨범 연결은 그대로 유지됩니다.',
        },
      ],
      checklist: [
        '반려동물, 아이, 액션 순간에는 Live 움직임을 남겨 두세요.',
        '정물 사진과 카메라로 찍은 스크린샷류는 가볍게 만들면 바로 절약됩니다.',
      ],
      faqs: [
        {
          q: 'Live Photo를 가볍게 만들면 정지 사진 해상도가 떨어지나요?',
          a: '아니요. 딸린 움직임 동영상 스트림만 제거하고 정지 이미지는 전체 해상도 그대로 유지합니다.',
        },
      ],
    },
    'clean-similar-duplicate-photos-iphone': {
      badge: '사진 정리 • Vision',
      shortTitle: '비슷한·중복 사진 정리',
      title: '아이폰에서 비슷한 사진과 중복 사진 정리하기',
      excerpt: '연속 촬영과 거의 똑같은 사진들이 조용히 GB를 먹어 치웁니다. ShrinkKit은 Apple Vision으로 기기 안에서 비슷한 사진을 묶고 베스트 샷을 추천합니다.',
      steps: [
        {
          title: 'ShrinkKit에서 비슷한·중복 사진 실행하기',
          body: '2단계 로컬 클러스터링이 완전 중복과 거의 똑같은 연속 촬영을 정확히 찾아냅니다.',
        },
        {
          title: '자동으로 골라진 베스트 샷 확인하기',
          body: 'ShrinkKit은 즐겨찾기, 뜬 눈, 선명도, 해상도, Live Photo 여부를 우선합니다.',
        },
        {
          title: '선택한 여분 사진 안전하게 정리하기',
          body: '여분은 iOS 최근 삭제된 항목으로 이동하므로 필요하면 30일 안에 복구할 수 있습니다.',
        },
      ],
      checklist: [
        '"정리"를 탭하기 전에 각 그룹을 한 번씩 훑어보세요.',
        '즐겨찾기는 자동으로 베스트 샷으로 우선됩니다.',
      ],
      faqs: [
        {
          q: 'ShrinkKit은 베스트 샷을 어떻게 고르나요?',
          a: '즐겨찾기를 가장 먼저, 그다음 얼굴·눈 품질, 선명도, 픽셀 해상도, Live Photo 여부를 점수화해 고릅니다.',
        },
      ],
    },
    'batch-compress-photos-heic-jpg': {
      badge: '사진 압축 • HEIC/JPG',
      shortTitle: '사진 일괄 압축',
      title: '아이폰 사진을 한 번에 압축하기(HEIC·JPG)',
      excerpt: '48MP ProRAW, DSLR RAW, 무거운 JPEG 내보내기를 올바른 SDR 톤 매핑과 완전한 EXIF 유지로 선명한 HEIC나 JPG 파일로 한 번에 줄이세요.',
      steps: [
        {
          title: '도구에서 사진 일괄 압축 열기',
          body: '무거운 사진이나 48MP 촬영본을 한 번에 수십 장 고를 수 있습니다.',
        },
        {
          title: '목표 품질 또는 최대 크기 고르기',
          body: '효율 최대는 HEIC, 어디서나 공유는 JPG를 고르세요.',
        },
        {
          title: '안전하게 내보내거나 원본 교체하기',
          body: '날짜와 앨범을 그대로 유지한 채 보관함에 저장합니다.',
        },
      ],
      checklist: [
        '아이폰/Mac 보관에는 HEIC를 쓰세요.',
        '구형 웹 양식에 올릴 때는 JPG를 쓰세요.',
      ],
      faqs: [
        {
          q: 'ShrinkKit은 아이폰 HDR 게인 맵 사진을 제대로 처리하나요?',
          a: '네. 올바른 SDR 톤 매핑을 적용해 하이라이트가 잘리거나 어두워지지 않습니다.',
        },
      ],
    },
    'video-to-gif-extract-audio-iphone': {
      badge: '도구 • GIF와 오디오',
      shortTitle: '동영상 GIF 변환·오디오 추출',
      title: '아이폰 동영상을 GIF로 바꾸고 오디오 추출하기',
      excerpt: '짧은 클립을 공유하기 좋은 GIF로 바꾸거나, 강의와 음악 클립에서 깨끗한 M4A/AAC 오디오를 뽑아내세요. 웹 변환 사이트도, 업로드 대기도 없습니다.',
      steps: [
        {
          title: '도구 → 동영상 GIF 변환 또는 오디오 추출 열기',
          body: '사진 앱이나 파일 앱에서 아무 동영상이나 고르세요.',
        },
        {
          title: '자르기나 출력 설정 조정하기',
          body: '프레임 속도와 너비를 설정해 선명하고 가벼운 GIF를 만들거나, 오디오를 바로 추출하세요.',
        },
        {
          title: '바로 저장하거나 공유하기',
          body: '파일, 메시지, Discord로 직접 내보낼 수 있습니다.',
        },
      ],
      checklist: [
        'GIF는 10초 아래, 15~20fps로 유지하면 부드럽고 작은 파일이 됩니다.',
      ],
      faqs: [
        {
          q: '동영상을 GIF나 오디오로 바꾸려면 인터넷이 필요한가요?',
          a: '아니요. 모든 작업이 아이폰에서 오프라인으로 실행됩니다.',
        },
      ],
    },
    'compress-without-full-photo-access': {
      badge: '개인정보 • 권한 제로',
      shortTitle: '전체 접근 없이 압축',
      title: '사진 전체 접근 권한 없이 동영상 압축하기',
      excerpt: '사진 보관함 전체 접근을 주고 싶지 않으신가요? ShrinkKit은 Apple의 비공개 PhotosPicker와 파일/iCloud Drive 선택기만으로 완전히 동작합니다.',
      steps: [
        {
          title: '"권한 없이 동영상 고르기" 또는 "파일에서 가져오기" 선택',
          body: '압축하고 싶은 바로 그 동영상만 고르면 됩니다. ShrinkKit은 보관함의 나머지를 절대 보지 않습니다.',
        },
        {
          title: '압축하고 공유하거나 저장하기',
          body: '공유 시트로 바로 내보내거나, 압축 결과만 사진 앱에 다시 저장하세요.',
        },
      ],
      checklist: [
        '개별 클립에는 개인정보 보호가 가장 강한 PhotosPicker를 쓰세요.',
        '전체 접근은 Space Saver가 보관함 전체에서 큰 파일을 찾게 하고 싶을 때만 허용하세요.',
      ],
      faqs: [
        {
          q: '사진 권한에서 "허용 안 함"을 눌렀어도 ShrinkKit을 쓸 수 있나요?',
          a: '네. PhotosPicker, 파일 가져오기, 공유 시트 확장 기능 모두 전체 보관함 권한 없이 동작합니다.',
        },
      ],
    },
    'split-preview-anti-bloat-compression': {
      badge: '화질 • 미리보기와 가드레일',
      shortTitle: '3초 분할 미리보기와 보호 장치',
      title: '3초 분할 미리보기: 팽창 방지 가드레일',
      excerpt: '5분이나 인코딩했는데 흐릿한 영상이나 더 큰 파일이 나오면 허탈하죠. 3초를 나란히 미리 보고, 이미 최적화된 클립은 자동으로 건너뜁니다.',
      steps: [
        {
          title: '동영상에서 "3초 분할 미리보기" 탭하기',
          body: 'ShrinkKit은 3초 구간만 몇 초 만에 인코딩해 실제 압축 아티팩트를 바로 확인할 수 있게 합니다.',
        },
        {
          title: '원본과 압축본 사이로 커튼 밀기',
          body: '확정하기 전에 글자, 얼굴, 미세한 질감을 확인하세요.',
        },
        {
          title: '팽창 방지 가드레일이 대기열을 지키게 하기',
          body: '결과물이 원본보다 크거나 거의 줄지 않을 경우 ShrinkKit이 자동으로 건너뜁니다.',
        },
      ],
      checklist: [
        '물, 색종이 조각, 야경처럼 복잡한 장면을 압축할 때는 분할 미리보기를 쓰세요.',
      ],
      faqs: [
        {
          q: '왜 ShrinkKit이 동영상을 "건너뜀(이미 최적화됨)"으로 표시했나요?',
          a: '그 동영상은 이미 충분히 압축돼 있습니다. 다시 인코딩하면 배터리를 낭비하거나 파일이 더 커지므로 ShrinkKit의 가드레일이 보호해 주는 것입니다.',
        },
      ],
    },
    'offline-vs-cloud-video-compression': {
      badge: '비교 • 개인정보',
      shortTitle: '오프라인 vs 클라우드 압축',
      title: '오프라인 압축이 클라우드 압축을 이기는 이유',
      excerpt: '2GB짜리 4K 동영상을 웹 압축 사이트에 올리는 건 느리고, 모바일 데이터를 태우고, 사적인 영상을 제3자 서버에 넘기는 일입니다. 기기 내 처리가 이기는 이유를 설명합니다.',
      steps: [
        {
          title: '속도 비교: 로컬 VideoToolbox vs 업로드 + 대기 + 다운로드',
          body: '기기 내 하드웨어 인코딩은 클라우드 사이트가 2GB 파일 업로드를 마치기도 전에 끝납니다.',
        },
        {
          title: '개인정보와 메타데이터 비교',
          body: '클라우드 사이트는 사진 앨범 정보를 벗겨 내고 알 수 없는 보관 정책을 믿으라고 요구합니다. ShrinkKit은 서버에 절대 닿지 않습니다.',
        },
      ],
      checklist: [
        '가족 동영상이나 민감한 업무 클립을 광고 달린 웹 압축 사이트에 올리지 마세요.',
      ],
      faqs: [
        {
          q: '오프라인 압축은 비행기 안이나 신호가 없을 때도 되나요?',
          a: '네. 아이폰에 로컬로 저장된 모든 동영상과 사진에 사용할 수 있습니다.',
        },
      ],
    },
    "compress-video-instagram-reels-iphone": {
      badge: "소셜 제한 • Instagram",
      shortTitle: "Instagram 릴스 영상",
      title: "iPhone 영상을 압축해 Instagram 릴스에 흐리지 않게 올리기",
      excerpt: "Instagram은 업로드된 모든 릴스를 다시 인코딩합니다. 거대한 4K 원본 대신 깨끗한 1080×1920에 적당한 크기의 파일을 넘기세요. iPhone에서 먼저 압축하고 미리보기를 확인한 뒤 최고 품질로 업로드합니다.",
      steps: [
        {
          title: "먼저 자르고 세로로 맞추기",
          body: "압축 전에 최종 길이와 9:16으로 편집하세요. Instagram 릴스 권장 규격은 1080×1920(최소 너비 720픽셀)입니다. 구도 실수나 늘어지는 도입부는 압축으로 고칠 수 없습니다.",
        },
        {
          title: "ShrinkKit에서 클립을 고르고 목표 크기 설정",
          body: "프리셋이나 사용자 지정 MB 목표를 선택하세요. 1080×1920 기준 초당 약 1–1.5MB, 60초 릴스면 약 60–90MB가 적당합니다. 4K 원본보다 훨씬 작으면서 재인코딩에는 충분합니다.",
        },
        {
          title: "분할 미리보기 확인, HDR가 뿌옇면 SDR 선택",
          body: "미리보기 구분선을 얼굴과 화면 텍스트 위로 드래그해 확인하세요. HDR를 유지할 수도 있지만 색이 회색이나 보라색으로 뜨면 SDR 내보내기가 호환성이 좋습니다.",
        },
        {
          title: "사본 저장, 위치 제거, 최고 품질로 업로드",
          body: "공유 전에 위치 정보를 제거하고 릴스가 게시될 때까지 원본을 보관하세요. Instagram 미디어 품질 설정에서 최고 품질 업로드를 켜고 Wi-Fi로 올리면 약한 연결에서 화질이 떨어지는 것을 피할 수 있습니다.",
        },
      ],
      checklist: [
        "촬영한 프레임 속도(30 또는 60fps)를 유지하고 720p를 1080×1920으로 늘리지 마세요.",
        "Instagram에서 다시 내려받은 사본을 재압축하지 마세요. 이중 압축이 흐릿함의 원인입니다.",
        "릴스를 게시하고 다른 기기에서 확인할 때까지 원본을 보관하세요.",
      ],
      faqs: [
        {
          q: "업로드 후 릴스가 흐려지는 이유는?",
          a: "Instagram은 모든 업로드를 다시 인코딩합니다. 흐릿함은 대개 이미 한 번 압축된 파일, 720픽셀 미만의 화면, 최고 품질 업로드가 꺼진 경우에 생깁니다. 깨끗한 1080×1920에 초당 약 1–1.5MB인 원본을 넘기세요.",
        },
        {
          q: "어차피 다시 압축되는데 왜 먼저 압축하나요?",
          a: "선택권을 직접 갖기 위해서입니다. 적당한 크기면 업로드가 빠르고 모바일 데이터에서도 실패가 적으며, 보내기 전에 분할 미리보기로 얼굴과 텍스트를 확인할 수 있습니다.",
        },
        {
          q: "HDR와 SDR 중 무엇으로 올릴까요?",
          a: "미리보기에서 HDR 색이 뿌옇면 SDR로 내보내세요. 색이 정상이면 HDR를 유지해 지원 화면에서 넓은 색역을 살릴 수 있습니다.",
        },
      ],
    },
    "compress-video-under-100mb-iphone": {
      badge: "업로드 제한 • 100 MB",
      shortTitle: "동영상 100 MB 이하로",
      title: "iPhone에서 동영상을 100 MB 이하로 압축하기",
      excerpt: "목표는 딱 100이 아니라 92–95 MB입니다. ShrinkKit에 그 목표 크기를 설정하고 길이에 맞춰 해상도를 고른 뒤(약 3분까지 1080p, 그 이상은 720p) 분할 미리보기로 확인하면 업로드 포털을 한 번에 통과합니다.",
      steps: [
        {
          title: "길이부터 확인하기",
          body: "100 MB는 곧 비트레이트 예산이라 길이가 모든 것을 결정합니다. 목표 95 MB 기준으로 1분이면 약 12.7 Mbps(1080p도 선명), 3분이면 약 4.2 Mbps, 5분이면 약 2.5 Mbps, 10분이면 약 1.3 Mbps뿐입니다. 불필요한 초를 먼저 잘라낼수록 남은 영상의 초당 화질이 올라갑니다.",
        },
        {
          title: "ShrinkKit에서 목표 크기를 92–95 MB로 설정",
          body: "동영상을 고르고 사용자 지정 목표에 100이 아닌 92–95 MB를 입력하세요. 포털마다 MB 계산 방식이 다르고 컨테이너 오버헤드도 더해지므로, 이 여유가 100.4 MB로 거부되는 일을 막아 줍니다. 비트레이트는 ShrinkKit이 계산하니 직접 계산할 필요가 없습니다.",
        },
        {
          title: "해상도를 예산에 맞추기",
          body: "2–3분 이내라면 1080p HEVC도 선명합니다. 3–5분에서는 토킹헤드나 화면 녹화는 1080p도 괜찮지만 움직임이 빠른 영상은 720p가 더 깨끗합니다. 5분을 넘으면 720p를 고르세요. 비트레이트가 굶주린 블록투성이 1080p보다 깨끗한 720p가 언제나 낫습니다.",
        },
        {
          title: "분할 미리보기로 확인 후 업로드",
          body: "확정 전에 미리보기 구분선을 움직여 얼굴과 화면 속 글자를 확인하세요. 압축본을 저장하고, 포털이나 양식에 보낼 때는 위치 정보를 제거하며, 업로드가 수락될 때까지 원본은 보관하세요.",
        },
      ],
      checklist: [
        "목표는 92–95 MB, 딱 100 MB는 금지 — 여유가 계산 방식 차이를 흡수합니다.",
        "먼저 자르고 그다음 압축: 짧을수록 초당 비트레이트가 늘어납니다.",
        "긴 영상에 빠른 움직임이면 720p. 1.3 Mbps 예산으로 1080p를 버티지 마세요.",
      ],
      faqs: [
        {
          q: "딱 100 MB 파일이 왜 거부됐나요?",
          a: "어떤 포털은 1 MB를 1,000,000바이트로, 어떤 곳은 1,048,576바이트로 세고, 파일 컨테이너 오버헤드도 영상 스트림 위에 더해집니다. 92–95 MB를 목표로 하면 두 계산 방식 모두 여유 있게 통과합니다.",
        },
        {
          q: "100 MB에 몇 분짜리 영상이 선명하게 들어가나요?",
          a: "선명한 1080p로 약 2–3분, 좋은 720p(잔잔한 장면이면 1080p도 가능)로 약 5분, 10분이면 720p만 가능하고 움직임에서 눈에 띄게 부드러워집니다. 계산은 고정돼 있습니다. 95 MB를 더 많은 초에 나누면 초당 비트가 줄어듭니다.",
        },
        {
          q: "해상도와 프레임레이트 중 무엇을 먼저 낮춰야 하나요?",
          a: "해상도가 먼저입니다. 1080p에서 720p로 내리면 60 fps에서 30 fps로 내리는 것보다 훨씬 많은 비트레이트를 아끼고, 시청자는 프레임레이트보다 블록 노이즈를 먼저 알아챕니다. 화면 녹화가 아니라면 촬영 프레임레이트를 유지하세요.",
        },
      ],
    },
    "compress-iphone-screen-recording": {
      badge: "화면 녹화 • iPhone",
      shortTitle: "화면 녹화 압축",
      title: "글자가 흐려지지 않게 iPhone 화면 녹화 압축하기",
      excerpt: "화면 녹화는 대부분의 프레임이 거의 움직이지 않아 잘 줄어들지만, 작은 UI 글자가 가장 먼저 흐려집니다. 1080p를 유지하고 ShrinkKit에서 목표 크기를 정한 뒤, 확정 전에 분할 미리보기에서 가장 작은 글자를 확인하세요.",
      steps: [
        {
          title: "압축 전에 멈춤 구간부터 자르기",
          body: "화면 녹화에는 빈 시간이 쌓입니다. 앱 로딩 대기, 생각하는 동안의 멈춤, 밀어낸 알림. 먼저 사진 앱에서 앞뒤를 다듬으세요. 1분을 자르면 1분치 비트레이트가 통째로 필요 없어지고, 같은 목표 크기에서도 초당 비트가 늘어납니다.",
        },
        {
          title: "ShrinkKit에서 녹화를 고르고 목표 크기 설정",
          body: "프리셋이나 사용자 지정 MB 목표를 고르세요. 기준으로 1080p 화면 녹화는 분당 약 15–30MB(약 2–4Mbps)면 읽을 수 있는 화질을 유지합니다. 정적인 화면은 실사 영상보다 훨씬 잘 압축되기 때문입니다. 5분짜리 튜토리얼이면 1080p에서 약 75–150MB, 720p에서 약 40–75MB입니다.",
        },
        {
          title: "글자 지키기: 해상도 우선, 미리보기는 작은 글자로",
          body: "실사와 달리 화면 녹화의 성패는 가장 작은 글자, 즉 메뉴, 코드, 말풍선에서 갈립니다. 시청자가 따라 읽어야 하면 1080p를 유지하고, 큰 버튼 위주의 설명만 720p로 내리세요. 분할 미리보기 경계선을 가장 작은 글자 위에 올려 보고, 글자가 흔들리거나 깨지면 해상도가 아니라 목표 크기를 올리세요.",
        },
        {
          title: "사본을 저장하고 확대해 확인한 뒤 보내기",
          body: "압축 사본을 내보낸 뒤 열어 글자가 빽빽한 프레임을 확대해 읽히는지 확인하고 공유하세요. 지원 티켓이나 공개 게시물에 올릴 때는 위치 정보를 제거하고, 상대가 읽을 수 있다고 확인할 때까지 원본은 남겨 두세요.",
        },
      ],
      checklist: [
        "멈춤 구간 먼저 자르기 — 빈 초도 유용한 초와 같은 비트레이트를 씁니다.",
        "글자가 많은 녹화는 1080p, 작은 글자를 읽을 필요가 없을 때만 720p.",
        "미리보기는 홈 화면이 아니라 가장 작은 글자로 판단하세요.",
      ],
      faqs: [
        {
          q: "iPhone 화면 녹화 파일은 왜 이렇게 큰가요?",
          a: "iOS는 빠른 스크롤도 부드럽도록 화면 전체를 높은 비트레이트로 녹화합니다. 대부분의 프레임이 거의 변하지 않아도요. 그 여유가 바로 압축으로 되찾는 부분입니다. 정적인 화면은 같은 길이의 실사 영상보다 초당 비트가 훨씬 적게 듭니다.",
        },
        {
          q: "화면 녹화는 1080p와 720p 중 무엇이 좋나요?",
          a: "시청자가 메뉴, 코드, 메시지를 읽어야 하면 1080p입니다. 작은 글자가 720p에서 가장 먼저 무너지는 곳이기 때문입니다. 큰 버튼 위주의 설명이나 게임 클립처럼 작은 글자를 읽을 필요가 없으면 720p로 충분하고 크기는 대략 절반이 됩니다.",
        },
        {
          q: "5분짜리 화면 녹화는 얼마나 작아질 수 있나요?",
          a: "1080p 분당 약 15–30MB의 읽을 수 있는 예산이면 약 75–150MB, 720p면 약 40–75MB입니다. 거의 정적인 슬라이드나 설정 화면은 하한 쪽, 빠른 스크롤과 화면 속 영상은 상한 쪽에 가깝습니다.",
        },
      ],
    },
    "compress-video-for-x-twitter": {
      badge: "소셜 제한 • X",
      shortTitle: "X 512 MB 영상",
      title: "iPhone 영상을 X용 512MB 이하로 압축하기",
      excerpt: "X 무료 계정은 영상 140초·512MB까지 가능합니다. 2분 20초 이내로 자르고 ShrinkKit에서 1080p H.264 목표 크기를 설정하세요.",
      steps: [
        {
          title: "먼저 2분 20초 이내로 자르기",
          body: "X 무료 계정에는 길이 140초(2분 20초)와 512MB라는 두 가지 상한이 있습니다. 압축은 용량만 줄일 뿐 길이는 바꾸지 못하므로, 3분짜리 영상은 아무리 작게 만들어도 거부됩니다. 먼저 사진 앱에서 줄이거나 2분 20초 이내의 구간으로 나누세요.",
        },
        {
          title: "ShrinkKit에서 512MB 미만의 목표 크기 설정",
          body: "ShrinkKit에서 영상을 고르고 MB 단위 목표 크기를 설정하세요. 반올림으로 상한을 넘지 않도록 최대 약 480MB가 안전합니다. 사실 그만큼도 필요 없습니다. 140초를 150MB로 줄여도 약 8.6Mbps가 남아 1080p에 충분하고 업로드도 훨씬 빠릅니다. 초과 원인은 대개 4K/60으로, Apple 추정치 기준 분당 약 400MB, 2분 20초면 약 930MB입니다.",
        },
        {
          title: "1080p H.264 SDR로 내보내고 분할 미리보기 확인",
          body: "X는 업로드된 모든 영상을 다시 인코딩해 재생합니다. 4K를 올려도 그 비트 대부분은 재인코딩에서 버려집니다. 깨끗한 1080p H.264 SDR 파일이 더 좋은 입력이 되고 HDR가 뿌옇게 되는 것도 피할 수 있습니다. 분할 미리보기 경계를 얼굴, 글자, 빠른 움직임 위로 드래그해 확인하세요.",
        },
        {
          title: "위치 정보를 지우고 게시, 원본은 보관",
          body: "X 게시물은 공개됩니다. 장소 자체가 내용이 아니라면 공유 전에 위치 정보를 제거하세요. 원본은 게시가 완료되고 정상 재생되는 것을 확인한 뒤, 4K 마스터를 남길 가치가 있는지 판단하세요.",
        },
      ],
      checklist: [
        "길이 먼저(무료 계정 2분 20초 이내), 그다음 용량(512MB 이하, 목표 약 480MB 이하).",
        "X 재인코딩 후에는 4K HEVC HDR보다 1080p H.264 SDR가 유리합니다.",
        "목표 120~200MB면 업로드가 빠르고 1080p 비트레이트도 충분합니다.",
      ],
      faqs: [
        {
          q: "2분짜리 iPhone 영상이 X에서 거부된 이유는 무엇인가요?",
          a: "길이가 아니라 용량 때문입니다. Apple 추정치로 4K/60 iPhone 녹화는 분당 약 400MB라 2분이면 약 800MB로, 무료 계정 상한 512MB를 크게 넘습니다. 상한 미만의 목표 크기로 압축하면 게시됩니다.",
        },
        {
          q: "4K로 올리면 X 화질이 좋아지나요?",
          a: "대개 그렇지 않습니다. X는 모든 업로드를 다시 인코딩하므로 여분의 4K 비트레이트 대부분은 그 단계에서 버려집니다. 잘 만든 1080p H.264 파일은 훨씬 작은 용량과 시간으로 깨끗한 입력을 제공합니다.",
        },
        {
          q: "60초 영상에는 어떤 목표 크기가 적당한가요?",
          a: "약 60~100MB입니다. 1080p 기준 약 8~13Mbps로 화질과 업로드 속도 모두 쾌적합니다. 512MB까지 허용되지만 X 재인코딩 후에는 상한을 채울 이점이 없습니다.",
        },
      ],
    },
    'compress-video-for-tiktok-iphone': {
      "badge": "소셜 업로드 • TikTok",
      "shortTitle": "TikTok 영상 흐림 없이",
      "title": "아이폰 영상을 TikTok용으로 흐림 없이 압축",
      "excerpt": "TikTok은 모든 업로드를 다시 인코딩합니다. ShrinkKit에서 1080×1920 H.264 SDR 약 8~10Mbps로 내보내고 고화질 업로드를 켜세요.",
      "steps": [
        {
          "title": "원본에서 1080×1920으로 시작하기",
          "body": "다른 앱에서 내려받은 복사본이 아닌 카메라 원본을 쓰세요. 그 파일은 이미 한 번 압축됐고 TikTok이 또 압축합니다. 세로 1080×1920(9:16)이 피드를 채웁니다. 4K 업로드는 대개 TikTok 재인코딩이 버릴 픽셀만 늘립니다."
        },
        {
          "title": "길이로 목표 크기 정하기",
          "body": "실용적인 출발점은 1080p/30fps 약 8~10Mbps, 즉 초당 약 1~1.25MB입니다. 30초면 약 30~38MB, 1분이면 약 60~75MB. ShrinkKit에서 그 값을 맞춤 MB 목표로 설정하고 H.264 SDR로 내보내세요. HDR 톤 매핑은 플랫폼에 맡기지 말고 직접 하세요."
        },
        {
          "title": "얼굴·텍스트·움직임으로 분할 미리보기 판단",
          "body": "3초 분할 미리보기를 가장 힘든 장면으로 드래그하세요. 얼굴, 화면 텍스트, 빠른 팬, 색종이나 수면. 블록으로 깨지면 MB 목표를 올리세요. 해상도를 되돌려도 비트레이트 부족은 거의 해결되지 않습니다."
        },
        {
          "title": "고화질 업로드를 켜고 게시하기",
          "body": "TikTok 게시 화면에서 추가 옵션을 열고 고화질 업로드 허용을 켜세요(버전에 따라 Upload HD로 표시되며 이름은 업데이트마다 바뀝니다). 장소가 주제가 아니면 위치 정보를 제거하고, 게시물이 공개되어 제대로 재생될 때까지 원본을 보관하세요."
        }
      ],
      "checklist": [
        "TikTok 재인코딩 후에는 4K HDR 업로드보다 1080×1920 H.264 SDR.",
        "30fps에서는 초당 약 1~1.25MB를 예산으로. 빠른 움직임은 더 필요할 수 있습니다.",
        "원본이 있는데 내려받은 복사본을 다시 게시하지 마세요."
      ],
      "faqs": [
        {
          "q": "게시 후 TikTok이 흐려지는 이유는?",
          "a": "TikTok은 모든 업로드를 자체 재생용으로 다시 인코딩하므로 약간 부드러워지는 것은 정상입니다. 뚜렷한 흐림은 대개 고화질 업로드가 꺼져 있거나, 움직임에 비해 비트레이트가 부족하거나, 다른 플랫폼에서 이미 압축된 복사본을 게시했을 때 생깁니다."
        },
        {
          "q": "4K로 올리면 TikTok 화질이 좋아지나요?",
          "a": "대개 그렇지 않고 업로드도 훨씬 느립니다. 대부분 시청자는 1080p로 보며 TikTok은 자체 인코더로 줄입니다. 깨끗한 1080×1920 H.264 파일이면 그 축소와 비트레이트를 직접 관리할 수 있습니다."
        },
        {
          "q": "8~10Mbps는 TikTok 공식 요구 사항인가요?",
          "a": "아니요. TikTok은 일반 업로드의 완전한 사양을 공개하지 않으므로 1080p/30fps 약 8~10Mbps는 2026-12-27 확인한 실용 범위이며 공식 수치가 아닙니다. 분할 미리보기로 판단하고 텍스트나 움직임이 깨지면 목표를 올리세요."
        }
      ]
    },
    'compress-video-for-telegram-iphone': {
      "badge": "메시징 • Telegram",
      "shortTitle": "Telegram 동영상 무압축 전송",
      "title": "Telegram으로 iPhone 동영상 압축 없이 보내는 법",
      "excerpt": "미디어로 보내면 Telegram이 다시 인코딩합니다. ShrinkKit에서 한 번 압축한 뒤 파일로 보내면 그대로 도착합니다. 무료 2 GB, Premium 4 GB까지.",
      "steps": [
            {
                  "title": "Telegram의 두 가지 전송 방식 알기",
                  "body": "갤러리에서 미디어로 보내면 채팅 안에서 바로 재생되지만 Telegram이 고른 해상도와 비트레이트로 다시 인코딩됩니다. 파일로 보내면 바이트가 그대로 도착하며, 한도는 무료 계정 파일당 2 GB, Premium 4 GB입니다(2026-12-29 확인). 대신 받는 사람이 다운로드한 뒤 봐야 합니다."
            },
            {
                  "title": "한 번만, 원하는 크기로 압축하기",
                  "body": "4K 원본을 파일로 보내면 화소도 용량도 그대로입니다. 먼저 ShrinkKit에서 사용자 지정 MB 목표를 정해, 예를 들어 몇 분짜리 1080p를 약 100–200 MB로 H.264 SDR 내보내고 3초 분할 미리보기로 얼굴과 글자를 확인하세요. 화질은 Telegram이 아니라 당신이 정합니다."
            },
            {
                  "title": "미디어가 아닌 파일로 첨부하기",
                  "body": "채팅에서 첨부 버튼을 눌러 '파일'(버전에 따라 '파일로 보내기')을 고르고 압축한 클립을 선택하세요. 보내기 전 표시된 크기가 내보낸 파일과 같은지 확인하세요. 작아졌다면 미디어 경로를 고른 것입니다."
            },
            {
                  "title": "그룹·채널 게시 전 위치 정보 지우기",
                  "body": "그대로 전송되는 파일은 메타데이터도 유지합니다. 공개 그룹이나 채널에 올리기 전 ShrinkKit에서 '공유 시 위치 제거'를 켜고, 상대가 재생을 확인할 때까지 원본을 남겨 두세요."
            }
      ],
      "checklist": [
            "미디어 = 채팅 내 재생, Telegram 재인코딩. 파일 = 그대로 도착, 먼저 다운로드.",
            "무료 한도는 파일당 2 GB, Premium 4 GB. 제한은 길이가 아니라 크기입니다.",
            "먼저 내 MB 목표로 압축하면 '그대로'가 '거대함'이 되지 않습니다."
      ],
      "faqs": [
            {
                  "q": "Telegram 동영상이 흐릿해지는 이유는?",
                  "a": "미디어로 보내 Telegram이 다시 인코딩했기 때문입니다. 같은 클립을 파일로 보내면 무료 2 GB, Premium 4 GB까지 보낸 그대로 도착합니다. 이 페이지는 2026-12-29에 확인했습니다."
            },
            {
                  "q": "파일로 보내면 HDR과 4K가 유지되나요?",
                  "a": "네, 파일이 그대로 전송되므로 해상도와 HDR이 유지됩니다. 널리 공유할 때는 H.264 SDR이 더 안전합니다. 다운로드 후 어디서나 재생되고, HDR은 오래된 화면에서 뿌옇게 보일 수 있습니다."
            },
            {
                  "q": "동영상이 2 GB를 넘으면요?",
                  "a": "ShrinkKit 사용자 지정 MB 목표로 한도 아래로 압축하거나, 나눠 보내거나, Premium의 4 GB 한도를 쓰세요. 글자 가독성에는 해상도보다 비트레이트를 낮추는 편이 낫습니다."
            }
      ]
},
  },
  es: {
    'compress-4k-iphone-video': {
      badge: 'Compresión de vídeo • 4K',
      shortTitle: 'Comprimir vídeo 4K del iPhone',
      title: 'Comprimir vídeos 4K del iPhone y ahorrar espacio',
      excerpt: 'Reduce tus grabaciones 4K/60fps del iPhone entre un 70 % y un 85 % con HEVC de VideoToolbox, manteniendo el detalle, la fecha, el GPS y los álbumes.',
      steps: [
        {
          title: 'Elige tu vídeo 4K más pesado en ShrinkKit',
          body: 'Abre ShrinkKit y ordena por tamaño, de mayor a menor. Los clips 4K/60fps y HDR aparecen arriba del todo con su tamaño exacto.',
        },
        {
          title: 'Elige Compresión inteligente o una resolución a medida',
          body: 'La compresión inteligente equilibra bitrate y resolución (por ejemplo, 4K o 1080p en HEVC) para ahorrar al máximo sin que aparezcan bloques.',
        },
        {
          title: 'Revisa la vista previa dividida de 3 segundos',
          body: 'Desliza la cortina en vivo sobre una muestra de 3 segundos para comprobar la nitidez y el color antes de codificar el vídeo completo.',
        },
        {
          title: 'Guarda y manda el original a Eliminado',
          body: 'ShrinkKit verifica la integridad de audio y vídeo, migra fecha, GPS y álbumes, y te permite borrar el original de forma segura con un toque.',
        },
      ],
      checklist: [
        'Usa HEVC (H.265) para lograr la máxima eficiencia de compresión en el iPhone.',
        'Activa «Conservar metadatos y álbumes» para que tu cronología mantenga el orden.',
        'Comprueba la vista previa de 3 segundos en escenas con movimiento rápido o follaje.',
      ],
      faqs: [
        {
          q: '¿Cuánto puedo ahorrar en un vídeo 4K de 1 GB del iPhone?',
          a: 'La mayoría de los vídeos 4K/60fps pasan de ~1,0 GB a 150–280 MB y se siguen viendo nítidos en el móvil y en la tele.',
        },
        {
          q: '¿ShrinkKit borra mi vídeo original automáticamente?',
          a: 'No. Siempre revisas primero el resultado comprimido y después tocas «Eliminar originales» para mover la copia antigua a Eliminado de iOS (recuperable durante 30 días).',
        },
      ],
    },
    'discord-10mb-video-compression': {
      "badge": "Límite social • Discord",
      "shortTitle": "Vídeo de 20 MB para Discord",
      "title": "Comprimir vídeo para Discord por debajo de 20 MB",
      "excerpt": "El límite gratuito de Discord subió de 10 MB a 20 MB en agosto de 2026. Fija un objetivo de 19 MB en ShrinkKit y envía desde Compartir.",
      "steps": [
        {
          "title": "Conoce primero tu límite real",
          "body": "Desde agosto de 2026 el límite gratuito es 20 MB por archivo, antes 10 MB (comprobado el 2026-12-27). Nitro Basic permite 50 MB y Nitro hasta 1 GB; un servidor Boost nivel 2 da 50 MB a todos y el nivel 3, 100 MB, solo en ese servidor. Discord dice que experimenta con los límites: si tu app muestra otro número, manda tu app."
        },
        {
          "title": "Fija en ShrinkKit un objetivo de unos 19 MB",
          "body": "Abre el vídeo en ShrinkKit o desde el menú Compartir de iOS y fija un objetivo personalizado justo bajo tu límite: unos 19 MB en una cuenta gratuita. Un ajuste antiguo de 10 MB sigue pasando, pero gasta solo la mitad de tu presupuesto y se ve más suave sin motivo."
        },
        {
          "title": "Exporta H.264 SDR y quita la ubicación en público",
          "body": "El H.264 en SDR se reproduce limpio en PC Windows antiguos y navegadores. Activa Quitar ubicación al compartir antes de publicar en cualquier sitio público."
        },
        {
          "title": "Sube el archivo ya por debajo del límite",
          "body": "Desde agosto de 2026 Discord comprueba el tamaño antes de comprimir, también en el móvil, así que el archivo en tu teléfono ya debe estar bajo el límite. Exporta desde ShrinkKit y compártelo directo a Discord."
        }
      ],
      "checklist": [
        "Apunta a unos 19 MB, no exactamente 20 MB, para que el redondeo no te rechace.",
        "El límite es por archivo, no por mensaje: dos clips de 19 MB pueden ir juntos.",
        "El margen de un servidor Boost solo vale dentro de ese servidor."
      ],
      "faqs": [
        {
          "q": "¿El límite gratuito de Discord es 10, 20 o 25 MB?",
          "a": "20 MB desde agosto de 2026. Los 10 MB fueron el límite gratuito hasta entonces y los 25 MB pertenecen a un periodo anterior; ambos siguen en guías viejas. Esta página se volvió a comprobar el 2026-12-27."
        },
        {
          "q": "¿Por qué rechazaron mi vídeo de 20,4 MB?",
          "a": "El límite se aplica al archivo tal como está en tu dispositivo, antes de cualquier compresión que Discord pudiera hacer. Apunta unos 1 MB por debajo y la subida pasa sin problema."
        },
        {
          "q": "¿Puedo comprimir desde Fotos de Apple?",
          "a": "Sí. Usa la extensión de ShrinkKit en el menú Compartir desde Fotos o Archivos, fija allí el objetivo personalizado y comparte el resultado a Discord."
        }
      ]
    },
    'email-25mb-video-compression': {
      badge: 'Límite de correo • 25 MB',
      shortTitle: 'Correo y Gmail 25 MB',
      title: 'Comprimir vídeos para correo y Gmail hasta 25 MB',
      excerpt: 'La mayoría de proveedores limita los adjuntos a 25 MB. Reduce vídeos del iPhone a un tamaño exacto en MB con H.264, compatible con cualquier pantalla.',
      steps: [
        {
          title: 'Selecciona tu clip en ShrinkKit',
          body: 'Elige el vídeo de tu fototeca o de la app Archivos.',
        },
        {
          title: 'Toca el ajuste «Correo 25 MB» (o introduce 18–20 MB)',
          body: 'El correo añade sobrecarga MIME al codificar, así que apuntar a 20–23 MB garantiza la entrega en Gmail, Outlook y Apple Mail.',
        },
        {
          title: 'Usa H.264 + SDR para reproducirlo en cualquier ordenador',
          body: 'Así los destinatarios en Windows, macOS y webmail podrán ver el adjunto sin avisos de códec.',
        },
        {
          title: 'Adjunta y envía',
          body: 'Toca Compartir y elige Mail o Gmail directamente desde la pantalla de resultado.',
        },
      ],
      checklist: [
        'Recuerda que la codificación base64 de MIME añade ~33 % de sobrecarga: deja los vídeos en ~18–23 MB en servidores estrictos.',
        'Prefiere H.264 frente a HEVC al enviar a destinatarios con Windows o Android desconocidos.',
      ],
      faqs: [
        {
          q: '¿Por qué falló un vídeo de 24 MB en Gmail?',
          a: 'Los adjuntos se codifican en base64 y el tamaño crece. Con un objetivo de 18–22 MB o con Mail Drop evitarás los rechazos.',
        },
      ],
    },
    'whatsapp-imessage-video-compression': {
      "badge": "Mensajería • WhatsApp",
      "shortTitle": "Comprimir para WhatsApp",
      "title": "Comprimir vídeo de iPhone para WhatsApp e iMessage",
      "excerpt": "WhatsApp limita el chat a 64 MB (100 MB rápido) y recodifica a 720p o 480p. Precomprime en ShrinkKit o envía como documento hasta 2 GB.",
      "steps": [
            {
                  "title": "Conoce primero los límites reales de WhatsApp",
                  "body": "La ayuda de WhatsApp pone el vídeo de chat en 64 MB en todas las plataformas, o 100 MB hasta 720p con conexión rápida y 64 MB a 480p con conexión lenta (comprobado el 2026-12-29). La cifra antigua de 16 MB ya no vale. El vídeo de estado dura como máximo 90 segundos."
            },
            {
                  "title": "Precomprime a unos 60 MB, 720p H.264 SDR",
                  "body": "Fija en ShrinkKit un objetivo personalizado justo bajo 64 MB para pasar incluso con conexión lenta, exporta 720p H.264 y convierte HDR a SDR para que no se lave en Android. Revisa caras y texto en la vista previa dividida de 3 segundos."
            },
            {
                  "title": "O envíalo como documento para calidad total",
                  "body": "Adjuntar, luego Documento, y elige el vídeo: WhatsApp lo envía intacto, hasta 2 GB. El destinatario lo descarga antes de verlo, así que usa documento para originales importantes y la ruta de unos 60 MB para el chat diario. El mismo archivo también va más rápido por iMessage con datos móviles."
            }
      ],
      "checklist": [
            "Vídeo de chat: límite 64 MB, 100 MB con conexión rápida; HD significa 720p.",
            "Ruta documento: hasta 2 GB, sin recodificar, descarga antes de ver.",
            "El mapeo de tonos SDR evita que Dolby Vision se lave en Android."
      ],
      "faqs": [
            {
                  "q": "¿El límite de WhatsApp es 16 MB, 64 MB o 100 MB?",
                  "a": "64 MB para vídeo de chat en todas las plataformas, subiendo a 100 MB a 720p con conexiones rápidas, según la ayuda de WhatsApp comprobada el 2026-12-29. 16 MB era el límite antiguo."
            },
            {
                  "q": "¿Cómo envío vídeo HD en WhatsApp?",
                  "a": "Toca el icono de calidad antes de enviar y elige HD, o déjalo por defecto en Ajustes, Almacenamiento y datos, Calidad de subida de medios. HD en WhatsApp es 720p; estándar, 480p, y la conexión sigue influyendo."
            },
            {
                  "q": "¿Por qué el vídeo de iPhone se lava en WhatsApp?",
                  "a": "Algunas apps quitan los metadatos HDR de 10 bits sin mapeo de tonos. La conversión HDR a SDR de ShrinkKit mantiene naturales piel y luces, y enviar como documento evita recodificar."
            }
      ]
},
    'preserve-hdr-dolby-vision-video': {
      badge: 'Color y HDR • 10 bits',
      shortTitle: 'Conservar HDR de 10 bits',
      title: 'Conservar HDR y Dolby Vision al comprimir',
      excerpt: 'Evita que tus vídeos del iPhone se vean grises, quemados o morados al comprimir. Conserva el HDR nativo de 10 bits o aplica un mapeo de tonos HDR a SDR preciso.',
      steps: [
        {
          title: 'Abre un vídeo HDR en ShrinkKit',
          body: 'ShrinkKit detecta automáticamente las pistas HLG, PQ y Dolby Vision de 10 bits y las marca con una insignia HDR.',
        },
        {
          title: 'Elige «Conservar HDR» o «Convertir a SDR»',
          body: 'Conservar HDR mantiene todo el rango dinámico de 10 bits para dispositivos Apple y teles modernas. Convertir a SDR aplica el mapeo de tonos adecuado para compartir en cualquier sitio.',
        },
        {
          title: 'Verifica las luces en la vista previa de 3 segundos',
          body: 'Compara cielos brillantes y tonos de piel lado a lado antes de la exportación completa.',
        },
      ],
      checklist: [
        'Nunca uses un codificador H.264 de 8 bits con material HDR sin mapeo de tonos.',
        'Usa «Conservar HDR» al archivar recuerdos para iPhone, iPad, Mac y Apple TV.',
      ],
      faqs: [
        {
          q: '¿Por qué otros compresores sobreexponen los vídeos HDR?',
          a: 'Decodifican el HLG/PQ de 10 bits como SDR estándar de 8 bits sin convertir el espacio de color, y las luces se queman. ShrinkKit gestiona ambas rutas de forma explícita.',
        },
      ],
    },
    'hevc-vs-h264-iphone': {
      badge: 'Códecs • HEVC vs H.264',
      shortTitle: 'HEVC vs H.264 en iPhone',
      title: 'HEVC (H.265) o H.264 en iPhone: ¿cuál elegir?',
      excerpt: 'HEVC ofrece archivos un 40–50 % más pequeños con la misma calidad; H.264 garantiza la reproducción en prácticamente cualquier pantalla y navegador.',
      steps: [
        {
          title: 'Elige HEVC (H.265) para tu archivo personal y el ecosistema Apple',
          body: 'Ideal para liberar espacio en el iPhone y en iCloud manteniendo el 4K y el HDR de 10 bits.',
        },
        {
          title: 'Elige H.264 para Discord, correo y PC antiguos',
          body: 'Mejor cuando los destinatarios usan navegadores antiguos, Windows Media Player o reproductores web integrados.',
        },
      ],
      checklist: [
        'Usa HEVC en la limpieza por lotes de Ahorro de espacio.',
        'Usa H.264 cuando la compatibilidad importe más que el último 20 % de tamaño.',
      ],
      faqs: [
        {
          q: '¿HEVC tarda más en comprimir en el iPhone?',
          a: 'No. Los iPhone modernos tienen codificadores por hardware de VideoToolbox dedicados tanto para HEVC como para H.264.',
        },
      ],
    },
    'keep-video-metadata-gps-albums': {
      badge: 'Metadatos • Álbumes',
      shortTitle: 'Conservar fecha, GPS y álbumes',
      title: 'Conservar fecha, GPS y álbumes al comprimir',
      excerpt: 'La mayoría de compresores reinicia la fecha y pierde GPS y álbumes. ShrinkKit conserva automáticamente la fecha, la ubicación, los favoritos y los álbumes.',
      steps: [
        {
          title: 'Comprueba que «Conservar metadatos y álbumes» está activado',
          body: 'ShrinkKit conserva por defecto las marcas de tiempo originales, las coordenadas GPS y el estado de favorito.',
        },
        {
          title: 'Opcional: activa «Quitar ubicación al compartir»',
          body: 'Mantén intacta tu copia de la fototeca y elimina las coordenadas GPS solo en las exportaciones compartidas.',
        },
        {
          title: 'Revisa tu clip comprimido en Fotos',
          body: 'Tu vídeo reducido permanece en el mismo año, viaje y álbum.',
        },
      ],
      checklist: [
        'Deja «Conservar metadatos y álbumes» activado para limpiar tu fototeca personal.',
        'Activa «Quitar ubicación» al compartir clips públicamente en internet.',
      ],
      faqs: [
        {
          q: '¿Mi vídeo comprimido saltará al final de Recientes con la fecha de hoy?',
          a: 'No. ShrinkKit vuelve a escribir la fecha de creación original en el recurso de PhotoKit para que ocupe su lugar cronológico real.',
        },
      ],
    },
    'free-up-iphone-storage-without-icloud': {
      badge: 'Almacenamiento • Ahorro de espacio',
      shortTitle: 'Liberar espacio sin iCloud+',
      title: 'Liberar espacio en el iPhone sin pagar iCloud+',
      excerpt: 'Deja de subir de plan en iCloud+. Comprime por lotes vídeos 4K, recorta Fotos Live y limpia ráfagas duplicadas en local para recuperar decenas de gigas.',
      steps: [
        {
          title: 'Abre la pestaña Ahorro de espacio en ShrinkKit',
          body: 'Ve al instante cuántos gigas puedes recuperar entre vídeos 4K grandes, Fotos Live y ráfagas similares.',
        },
        {
          title: 'Comprime por lotes tus vídeos más grandes',
          body: 'Pon en cola varios clips enormes y sigue el progreso en vivo en la Dynamic Island.',
        },
        {
          title: 'Limpia fotos similares y Fotos Live hinchadas',
          body: 'Conserva la mejor foto de cada ráfaga y adelgaza las Fotos Live que no lo necesitan.',
        },
      ],
      checklist: [
        'Vacía Eliminado de iOS cuando confirmes que las copias nuevas se ven bien.',
        'Empieza por los vídeos de más de 500 MB para ganar gigas más rápido.',
      ],
      faqs: [
        {
          q: '¿Puede ShrinkKit comprimir vídeos guardados en iCloud («Optimizar almacenamiento»)?',
          a: 'Sí. ShrinkKit descarga el recurso necesario bajo demanda, lo comprime en local y guarda la versión reducida en tu fototeca.',
        },
      ],
    },
    'shrink-live-photos-iphone': {
      badge: 'Fotos Live • Limpieza',
      shortTitle: 'Adelgazar Fotos Live',
      title: 'Adelgazar Fotos Live del iPhone y ahorrar gigas',
      excerpt: 'Cada Foto Live esconde un vídeo MOV de 3 segundos junto a la imagen. Convierte las prescindibles en fotos fijas nítidas y conserva intactas tus favoritas.',
      steps: [
        {
          title: 'Abre el adelgazador de Fotos Live en Ahorro de espacio o Herramientas',
          body: 'ShrinkKit analiza tus Fotos Live y estima el espacio total recuperable.',
        },
        {
          title: 'Selecciona las Fotos Live que no necesitan movimiento',
          body: 'Recibos, documentos, paisajes y fotos estáticas rara vez necesitan un clip de 3 segundos.',
        },
        {
          title: 'Conviértelas en fotos fijas y manda los originales a Eliminado',
          body: 'El fotograma fijo en alta resolución, la fecha, el GPS y los álbumes quedan intactos.',
        },
      ],
      checklist: [
        'Conserva el movimiento Live en mascotas, niños y momentos de acción.',
        'Adelgaza fotos estáticas y capturas hechas con la cámara para ahorrar al instante.',
      ],
      faqs: [
        {
          q: '¿Adelgazar una Foto Live reduce la resolución de la foto fija?',
          a: 'No. Solo elimina el flujo de vídeo en movimiento asociado y conserva la imagen fija a resolución completa.',
        },
      ],
    },
    'clean-similar-duplicate-photos-iphone': {
      badge: 'Limpieza de fotos • Vision',
      shortTitle: 'Limpiar fotos similares y duplicadas',
      title: 'Limpiar fotos similares y duplicadas en iPhone',
      excerpt: 'Las ráfagas y los casi duplicados devoran gigas en silencio. ShrinkKit agrupa las fotos similares en el dispositivo con Apple Vision y recomienda la mejor foto.',
      steps: [
        {
          title: 'Abre Fotos similares y duplicadas en ShrinkKit',
          body: 'Una agrupación local en dos fases encuentra duplicados exactos y ráfagas casi idénticas con precisión.',
        },
        {
          title: 'Revisa la mejor foto elegida automáticamente',
          body: 'ShrinkKit prioriza favoritos, ojos abiertos, nitidez, resolución y Fotos Live.',
        },
        {
          title: 'Limpia los extras seleccionados con seguridad',
          body: 'Los extras van a Eliminado de iOS, así que puedes recuperarlos durante 30 días si hace falta.',
        },
      ],
      checklist: [
        'Revisa cada grupo antes de tocar Limpiar.',
        'Los favoritos se favorecen automáticamente como mejor foto.',
      ],
      faqs: [
        {
          q: '¿Cómo elige ShrinkKit la mejor foto?',
          a: 'Puntúa primero los favoritos y después la calidad de caras y ojos, la nitidez, la resolución en píxeles y si es Foto Live.',
        },
      ],
    },
    'batch-compress-photos-heic-jpg': {
      badge: 'Compresión de fotos • HEIC/JPG',
      shortTitle: 'Comprimir fotos por lotes',
      title: 'Comprimir fotos de iPhone por lotes (HEIC y JPG)',
      excerpt: 'Reduce ProRAW de 48 MP, RAW de réflex o JPEG pesados a archivos HEIC o JPG nítidos, por lotes, con mapeo de tonos SDR correcto y EXIF completo.',
      steps: [
        {
          title: 'Abre Compresión de fotos por lotes en Herramientas',
          body: 'Selecciona decenas de fotos pesadas o tomas de 48 MP de una vez.',
        },
        {
          title: 'Elige calidad objetivo o dimensión máxima',
          body: 'Elige HEIC para máxima eficiencia o JPG para compartir en cualquier sitio.',
        },
        {
          title: 'Exporta o sustituye los originales con seguridad',
          body: 'Guarda en tu fototeca con fechas y álbumes intactos.',
        },
      ],
      checklist: [
        'Usa HEIC al archivar en iPhone o Mac.',
        'Usa JPG al subir a formularios web antiguos.',
      ],
      faqs: [
        {
          q: '¿ShrinkKit trata bien las fotos HDR con mapa de ganancia del iPhone?',
          a: 'Sí. Aplica el mapeo de tonos SDR adecuado para que las luces no se recorten ni se oscurezcan.',
        },
      ],
    },
    'video-to-gif-extract-audio-iphone': {
      badge: 'Herramientas • GIF y audio',
      shortTitle: 'Vídeo a GIF y audio',
      title: 'Convertir vídeo de iPhone a GIF o extraer audio',
      excerpt: 'Convierte clips cortos en GIF para compartir o extrae pistas de audio M4A/AAC limpias de clases y música, sin conversores web ni esperas de subida.',
      steps: [
        {
          title: 'Abre Herramientas → Vídeo a GIF o Extraer audio',
          body: 'Elige cualquier vídeo de Fotos o de la app Archivos.',
        },
        {
          title: 'Ajusta el recorte o los parámetros de salida',
          body: 'Define la frecuencia de imagen y el ancho para GIF ligeros y nítidos, o extrae el audio directamente.',
        },
        {
          title: 'Guarda o comparte al instante',
          body: 'Exporta directamente a Archivos, Mensajes o Discord.',
        },
      ],
      checklist: [
        'Mantén los GIF por debajo de 10 segundos y a 15–20 fps para archivos fluidos y compactos.',
      ],
      faqs: [
        {
          q: '¿Necesito conexión a internet para convertir vídeo a GIF o audio?',
          a: 'No. Todo funciona sin conexión en tu iPhone.',
        },
      ],
    },
    'compress-without-full-photo-access': {
      badge: 'Privacidad • Cero permisos',
      shortTitle: 'Comprimir sin acceso total',
      title: 'Comprimir vídeos sin acceso total a Fotos',
      excerpt: '¿No quieres dar acceso total a tu fototeca? ShrinkKit funciona con el selector privado PhotosPicker de Apple y con el selector de Archivos e iCloud Drive.',
      steps: [
        {
          title: 'Elige «Elegir vídeos (sin permiso)» o «Importar desde Archivos»',
          body: 'Selecciona solo el vídeo exacto que quieres comprimir: ShrinkKit nunca ve el resto de tu fototeca.',
        },
        {
          title: 'Comprime y comparte o guarda',
          body: 'Exporta directamente desde el menú Compartir o guarda solo el resultado comprimido en Fotos.',
        },
      ],
      checklist: [
        'Usa PhotosPicker para máxima privacidad en clips sueltos.',
        'Concede el acceso total solo si quieres que Ahorro de espacio analice toda tu fototeca en busca de archivos grandes.',
      ],
      faqs: [
        {
          q: '¿Puedo usar ShrinkKit si toqué «No permitir» en el permiso de Fotos?',
          a: 'Sí. PhotosPicker, la importación desde Archivos y la extensión del menú Compartir funcionan sin permiso total a la fototeca.',
        },
      ],
    },
    'split-preview-anti-bloat-compression': {
      badge: 'Calidad • Vista previa y límites',
      shortTitle: 'Vista previa de 3 s y límites',
      title: 'Vista previa dividida de 3 s antirrelleno',
      excerpt: 'No pierdas 5 minutos codificando para obtener vídeo borroso o un archivo mayor. Previsualiza 3 segundos lado a lado y salta los clips ya óptimos.',
      steps: [
        {
          title: 'Toca «Vista previa dividida de 3 s» en cualquier vídeo',
          body: 'ShrinkKit codifica solo un segmento de 3 segundos en segundos para que inspecciones los artefactos reales de compresión.',
        },
        {
          title: 'Desliza la cortina entre Original y Comprimido',
          body: 'Comprueba texto, caras y texturas finas antes de decidirte.',
        },
        {
          title: 'Deja que los límites antihinchado protejan tu cola',
          body: 'Si un resultado fuera más grande o apenas menor que el original, ShrinkKit lo salta automáticamente.',
        },
      ],
      checklist: [
        'Usa la vista previa dividida al comprimir escenas complejas como agua, confeti o tomas nocturnas.',
      ],
      faqs: [
        {
          q: '¿Por qué ShrinkKit marcó un vídeo como «Omitido (ya óptimo)»?',
          a: 'Ese vídeo ya está muy comprimido. Volver a codificarlo gastaría batería o haría el archivo más grande, así que el límite de ShrinkKit te protege.',
        },
      ],
    },
    'offline-vs-cloud-video-compression': {
      badge: 'Comparativa • Privacidad',
      shortTitle: 'Sin conexión vs en la nube',
      title: 'Por qué comprimir sin conexión supera a la nube',
      excerpt: 'Subir un vídeo 4K de 2 GB a un compresor web es lento, gasta datos móviles y entrega imágenes privadas a un servidor ajeno. Así gana el dispositivo.',
      steps: [
        {
          title: 'Compara velocidad: VideoToolbox local frente a subir + esperar + descargar',
          body: 'La codificación por hardware en el dispositivo termina antes de que una web acabe de subir tu archivo de 2 GB.',
        },
        {
          title: 'Compara privacidad y metadatos',
          body: 'Las webs eliminan tus álbumes de Fotos y exigen confiar en políticas de retención desconocidas. ShrinkKit nunca toca un servidor.',
        },
      ],
      checklist: [
        'Evita subir vídeos familiares personales o clips de trabajo sensibles a compresores web con anuncios.',
      ],
      faqs: [
        {
          q: '¿La compresión sin conexión funciona en avión o sin cobertura?',
          a: 'Sí, para todos los vídeos y fotos guardados localmente en tu iPhone.',
        },
      ],
    },
    "compress-video-instagram-reels-iphone": {
      badge: "Límite social • Instagram",
      shortTitle: "Vídeo para Reels de Instagram",
      title: "Vídeo para Reels de Instagram sin borrosidad",
      excerpt: "Instagram recodifica cada Reel: sube un archivo de 1080×1920 con un tamaño sensato en vez del original 4K. Comprime en tu iPhone y sube en calidad máxima.",
      steps: [
        {
          title: "Recorta y encuadra en vertical primero",
          body: "Edita el clip a su duración final en 9:16 antes de comprimir. Instagram recomienda 1080×1920 para Reels (al menos 720 píxeles de ancho); la compresión no arregla un mal encuadre ni segundos muertos al inicio.",
        },
        {
          title: "Elige el clip en ShrinkKit y fija un tamaño objetivo",
          body: "Usa un preajuste o un objetivo personalizado en MB. Para 1080×1920, una buena referencia es 1–1,5 MB por segundo: unos 60–90 MB para un Reel de 60 segundos, mucho menos que el original 4K y suficiente para la recodificación.",
        },
        {
          title: "Revisa la vista previa dividida; SDR si el HDR se lava",
          body: "Arrastra el divisor sobre caras y texto en pantalla antes de confirmar. En clips HDR puedes conservar el HDR o exportar en SDR para compatibilidad si los colores se ven grises o morados.",
        },
        {
          title: "Guarda una copia, quita la ubicación y sube en máxima calidad",
          body: "Elimina la ubicación antes de compartir y conserva el original hasta publicar el Reel. En los ajustes de calidad multimedia de Instagram activa la subida en máxima calidad y sube por Wi-Fi para que la app no reduzca la calidad con una conexión débil.",
        },
      ],
      checklist: [
        "Mantén los fps que grabaste (30 o 60); no amplíes un clip 720p a 1080×1920.",
        "Nunca recomprimas una copia descargada de Instagram: la doble compresión es lo que deja los Reels pastosos.",
        "Conserva el original hasta publicar el Reel y revisarlo en otro dispositivo.",
      ],
      faqs: [
        {
          q: "¿Por qué mi Reel se ve borroso tras subirlo?",
          a: "Instagram recodifica cada subida. La borrosidad suele venir de un archivo ya comprimido una vez, un encuadre bajo 720 píxeles o la subida en máxima calidad desactivada. Entrégale una fuente limpia de 1080×1920 a unos 1–1,5 MB por segundo.",
        },
        {
          q: "Si Instagram recomprime igual, ¿para qué comprimir antes?",
          a: "Tú controlas el equilibrio: un archivo bien dimensionado sube más rápido, falla menos con datos móviles y puedes verificar caras y texto en la vista previa dividida antes de que salga del teléfono.",
        },
        {
          q: "¿Subo en HDR o en SDR?",
          a: "Si el HDR se ve lavado en la vista previa, exporta en SDR. Si el color aguanta, conservar el HDR mantiene la gama amplia en pantallas compatibles.",
        },
      ],
    },
    "compress-video-under-100mb-iphone": {
      badge: "Límite de subida • 100 MB",
      shortTitle: "Video bajo 100 MB",
      title: "Comprimir un video a menos de 100 MB en iPhone",
      excerpt: "Apunta a 92–95 MB, no a 100 exactos: fija ese tamaño en ShrinkKit y elige resolución según la duración (1080p hasta unos 3 minutos, 720p después).",
      steps: [
        {
          title: "Mira primero la duración",
          body: "100 MB es un presupuesto de bitrate y la duración lo decide todo: con un objetivo de 95 MB, 1 minuto recibe unos 12,7 Mbps (de sobra para 1080p nítido), 3 minutos unos 4,2 Mbps, 5 minutos unos 2,5 Mbps y 10 minutos solo unos 1,3 Mbps. Recorta primero los segundos muertos: cada segundo que quitas mejora la calidad del resto.",
        },
        {
          title: "Fija un objetivo de 92–95 MB en ShrinkKit",
          body: "Elige el video e introduce un objetivo personalizado de 92–95 MB en lugar de 100 exactos. Cada portal cuenta los megabytes de forma distinta y el contenedor añade algo más; ese margen evita el rechazo por 100,4 MB. ShrinkKit calcula el bitrate por ti, sin calculadora manual.",
        },
        {
          title: "Ajusta la resolución al presupuesto",
          body: "Hasta unos 2–3 minutos, 1080p HEVC se mantiene nítido. Entre 3 y 5 minutos, 1080p funciona para planos hablados o grabaciones de pantalla, pero el movimiento rápido se ve más limpio en 720p. Pasados 5 minutos elige 720p: un 720p limpio siempre gana a un 1080p pixelado y sin bitrate.",
        },
        {
          title: "Verifica en la vista previa dividida y sube la copia",
          body: "Arrastra el divisor de la vista previa sobre rostros y texto en pantalla antes de confirmar. Guarda la copia comprimida, elimina la ubicación si va a un portal o formulario y conserva el original hasta que la subida se confirme.",
        },
      ],
      checklist: [
        "Objetivo de 92–95 MB, nunca 100 exactos: el margen absorbe las diferencias de conteo.",
        "Primero recorta, luego comprime: los clips cortos reciben más bitrate por segundo.",
        "Clip largo con movimiento rápido significa 720p; no fuerces 1080p con 1,3 Mbps.",
      ],
      faqs: [
        {
          q: "¿Por qué rechazaron mi archivo de exactamente 100 MB?",
          a: "Algunos portales cuentan 1 MB como 1.000.000 de bytes y otros como 1.048.576, y el contenedor suma su propio peso al flujo de video. Apuntar a 92–95 MB supera ambas formas de contar con margen.",
        },
        {
          q: "¿Cuánto video cabe bien en 100 MB?",
          a: "Unos 2–3 minutos en 1080p nítido, alrededor de 5 minutos en buen 720p (o 1080p aceptable en escenas tranquilas) y 10 minutos solo en 720p con suavidad visible en movimiento. La cuenta es fija: repartir 95 MB entre más segundos deja menos bits por segundo.",
        },
        {
          q: "¿Bajo primero la resolución o los fps?",
          a: "La resolución. Pasar de 1080p a 720p libera mucho más bitrate que bajar de 60 a 30 fps, y el pixelado se nota antes que la tasa de fotogramas. Mantén los fps originales salvo en grabaciones de pantalla.",
        },
      ],
    },
    "compress-iphone-screen-recording": {
      badge: "Grabación de pantalla • iPhone",
      shortTitle: "Grabación de pantalla",
      title: "Comprimir grabación de iPhone sin texto borroso",
      excerpt: "Las grabaciones de pantalla se reducen bien porque casi nada se mueve, pero el texto pequeño se emborrona primero. Mantén 1080p y fija un tamaño en ShrinkKit.",
      steps: [
        {
          title: "Recorta las pausas antes de comprimir",
          body: "Las grabaciones acumulan tiempo muerto: la app cargando, pausas para pensar, la notificación que descartaste. Recorta primero el inicio y el final en Fotos. Cada minuto que cortas es un minuto que no necesita bitrate, y un clip más corto también recibe más bits por segundo con el mismo tamaño objetivo.",
        },
        {
          title: "Elige la grabación en ShrinkKit y fija un tamaño objetivo",
          body: "Elige un ajuste o un objetivo personalizado en MB. Como presupuesto, una pantalla en 1080p suele seguir legible con unos 15–30 MB por minuto (aprox. 2–4 Mbps), porque las pantallas estáticas se comprimen mucho mejor que el vídeo de cámara. Un tutorial de 5 minutos cabe así en unos 75–150 MB en 1080p, o 40–75 MB en 720p.",
        },
        {
          title: "Protege el texto: resolución primero, vista previa en la letra pequeña",
          body: "A diferencia del vídeo de cámara, una grabación de pantalla vive o muere por su texto más pequeño: menús, código, burbujas de chat. Mantén 1080p si el espectador debe leer, y baja a 720p solo en guías de botones grandes. Arrastra el divisor de la vista previa sobre el texto más pequeño; si tiembla o se rompe, sube el tamaño objetivo en vez de bajar la resolución.",
        },
        {
          title: "Guarda una copia y revísala a tamaño completo",
          body: "Exporta la copia comprimida, ábrela y amplía un fotograma con mucho texto antes de compartirla. Quita la ubicación si va a un ticket de soporte o a una publicación pública, y guarda el original hasta que el destinatario confirme que puede leerlo.",
        },
      ],
      checklist: [
        "Recorta las pausas primero: los segundos muertos cuestan el mismo bitrate que los útiles.",
        "Grabación con mucho texto, 1080p; 720p solo cuando nada pequeño deba leerse.",
        "Juzga la vista previa por el texto más pequeño, no por la pantalla de inicio.",
      ],
      faqs: [
        {
          q: "¿Por qué mi grabación de pantalla de iPhone es tan grande?",
          a: "iOS graba toda la pantalla con un bitrate generoso para que el desplazamiento rápido se vea fluido, aunque casi ningún fotograma cambie. Ese margen es justo lo que recupera la compresión: las pantallas estáticas necesitan muchos menos bits por segundo que el vídeo de cámara de la misma duración.",
        },
        {
          q: "¿1080p o 720p para una grabación de pantalla?",
          a: "1080p siempre que el espectador deba leer menús, código o mensajes: el texto pequeño es donde el 720p se rompe primero. El 720p basta para guías de botones grandes y clips de juegos donde nada pequeño deba leerse, y reduce el archivo aproximadamente a la mitad.",
        },
        {
          q: "¿Cuánto puede encoger una grabación de 5 minutos?",
          a: "Con un presupuesto legible en 1080p de unos 15–30 MB por minuto, unos 75–150 MB. En 720p, unos 40–75 MB. Las diapositivas o pantallas de ajustes casi estáticas quedan en el extremo bajo; el desplazamiento rápido y el vídeo dentro de vídeo empujan hacia el alto.",
        },
      ],
    },
    "compress-video-for-x-twitter": {
      badge: "Límite social • X",
      shortTitle: "Vídeo X 512 MB",
      title: "Comprime vídeo de iPhone para X bajo 512 MB",
      excerpt: "X gratis admite 140 segundos y 512 MB de vídeo. Recorta a 2:20, fija en ShrinkKit un objetivo en 1080p H.264 y publica sin rechazo.",
      steps: [
        {
          title: "Recorta primero a 2:20 o menos",
          body: "En una cuenta gratuita de X hay dos topes a la vez: 140 segundos (2 minutos 20 segundos) y 512 MB. Comprimir reduce los bytes, no la duración, así que un clip de 3 minutos se rechaza por pequeño que sea el archivo. Recórtalo antes en Fotos o divídelo en partes de menos de 2:20.",
        },
        {
          title: "Fija en ShrinkKit un tamaño objetivo bajo 512 MB",
          body: "Elige el clip en ShrinkKit y fija un objetivo en MB: unos 480 MB como máximo, para que el redondeo nunca te pase del tope. Rara vez necesitas tanto: 140 segundos en 150 MB aún dan unos 8,6 Mbps, de sobra para 1080p, y sube mucho más rápido. El culpable habitual es el 4K/60, que Apple estima en unos 400 MB por minuto: un clip completo de 2:20 ronda los 930 MB.",
        },
        {
          title: "Exporta en 1080p H.264 SDR y revisa la vista previa",
          body: "X vuelve a codificar cada vídeo subido para reproducirlo, así que subir 4K alimenta sobre todo una recodificación que descarta esos bits. Un archivo 1080p H.264 en SDR limpio da mejor fuente a ese codificador y evita el HDR lavado. Arrastra el divisor de la vista previa sobre caras, texto y movimiento rápido; si eso aguanta, la publicación también.",
        },
        {
          title: "Quita la ubicación, publica y guarda el original",
          body: "Una publicación en X es pública: elimina los metadatos de ubicación antes de compartir, salvo que el lugar sea el tema. Guarda el clip original hasta que la publicación esté en línea y se reproduzca bien; luego decide si el máster 4K merece su espacio.",
        },
      ],
      checklist: [
        "Primero la duración (≤2:20 en cuenta gratuita), luego el tamaño (≤512 MB, objetivo ~480 MB o menos).",
        "Tras la recodificación de X, 1080p H.264 SDR gana a subir 4K HEVC HDR.",
        "Un objetivo de 120–200 MB sube más rápido y deja bitrate de sobra al 1080p.",
      ],
      faqs: [
        {
          q: "¿Por qué X rechazó mi vídeo de iPhone de 2 minutos?",
          a: "La duración estaba bien; el tamaño no. En 4K/60 un iPhone graba unos 400 MB por minuto según la estimación de Apple, así que 2 minutos son unos 800 MB, muy por encima del tope de 512 MB de las cuentas gratuitas. Comprime a un objetivo bajo el tope y se publica.",
        },
        {
          q: "¿Subir en 4K mejora la calidad en X?",
          a: "Rara vez. X recodifica cada subida para reproducirla, así que la mayor parte del bitrate 4K extra se descarta en ese paso. Un buen archivo 1080p H.264 da una fuente limpia a la recodificación con una fracción del tamaño y del tiempo de subida.",
        },
        {
          q: "¿Qué tamaño objetivo conviene a un clip de 60 segundos?",
          a: "Unos 60–100 MB, es decir, unos 8–13 Mbps en 1080p: calidad cómoda y subida rápida. El tope de 512 MB permite mucho más, pero llenarlo no aporta nada después de que X recodifique el vídeo.",
        },
      ],
    },
    'compress-video-for-tiktok-iphone': {
      "badge": "Subida social • TikTok",
      "shortTitle": "Vídeo TikTok sin borrosidad",
      "title": "Comprimir vídeo del iPhone para TikTok sin borrosidad",
      "excerpt": "TikTok recodifica cada subida. Exporta en ShrinkKit a 1080×1920 H.264 SDR, unos 8–10 Mbps, y activa la subida en HD.",
      "steps": [
        {
          "title": "Empieza desde el original, en 1080×1920",
          "body": "Usa el original de la cámara, no una copia descargada de otra app: ese archivo ya se comprimió una vez y TikTok lo comprimirá otra. El vertical 1080×1920 (9:16) llena el feed; subir 4K suele dar a la recodificación de TikTok más píxeles que tirar."
        },
        {
          "title": "Fija el tamaño objetivo según la duración",
          "body": "Un punto de partida práctico es unos 8–10 Mbps en 1080p/30fps, es decir, alrededor de 1–1,25 MB por segundo: unos 30–38 MB para 30 segundos y 60–75 MB para un minuto. Ponlo como objetivo personalizado en MB en ShrinkKit y exporta H.264 en SDR, para hacer tú el mapeo tonal HDR en vez de dejarlo a la plataforma."
        },
        {
          "title": "Juzga la vista previa en caras, texto y movimiento",
          "body": "Desliza la vista previa dividida de 3 segundos sobre los fotogramas más difíciles: caras, texto en pantalla, paneos rápidos, confeti o agua. Si se rompen en bloques, sube el objetivo en MB; recuperar resolución rara vez arregla un problema de bitrate."
        },
        {
          "title": "Activa la subida en alta calidad y publica",
          "body": "En la pantalla de publicación de TikTok, abre Más opciones y activa Permitir subidas en alta calidad (algunas versiones lo llaman Upload HD; el nombre cambia con las actualizaciones). Quita la ubicación si el lugar no es el tema y guarda el original hasta que la publicación esté en línea y se reproduzca bien."
        }
      ],
      "checklist": [
        "Tras la recodificación de TikTok, 1080×1920 H.264 SDR gana a subir 4K HDR.",
        "Presupuesta unos 1–1,25 MB por segundo a 30fps; el movimiento rápido puede pedir más.",
        "Nunca republicas una copia descargada si aún existe el original."
      ],
      "faqs": [
        {
          "q": "¿Por qué mi TikTok se ve borroso tras publicar?",
          "a": "TikTok recodifica cada subida a sus propias versiones de reproducción, así que algo de suavizado es normal. La borrosidad clara suele venir de tener desactivada la subida en alta calidad, de poco bitrate para el movimiento o de publicar una copia que otra plataforma ya comprimió."
        },
        {
          "q": "¿Subir en 4K mejora la calidad en TikTok?",
          "a": "Rara vez, y la subida es mucho más lenta. La mayoría ve en 1080p y TikTok reduce el archivo con su propio codificador. Un archivo 1080×1920 H.264 limpio te deja controlar esa reducción y el bitrate."
        },
        {
          "q": "¿Es 8–10 Mbps un requisito oficial de TikTok?",
          "a": "No. TikTok no publica una especificación completa de subida orgánica, así que 8–10 Mbps en 1080p/30fps es un rango práctico, comprobado el 2026-12-27, no una cifra oficial. Juzga tu clip en la vista previa y sube el objetivo si el texto o el movimiento se rompen."
        }
      ]
    },
    'compress-video-for-telegram-iphone': {
      "badge": "Mensajería • Telegram",
      "shortTitle": "Vídeo en Telegram sin blur",
      "title": "Enviar vídeo de iPhone por Telegram sin compresión",
      "excerpt": "Telegram recodifica el vídeo multimedia. Comprime en ShrinkKit y envíalo como archivo: llega intacto, hasta 2 GB gratis y 4 GB con Premium.",
      "steps": [
            {
                  "title": "Conoce las dos formas de enviar en Telegram",
                  "body": "Como multimedia desde la galería, el vídeo se reproduce en el chat pero Telegram lo recodifica con la resolución y el bitrate que elige. Como archivo, los bytes llegan intactos, hasta 2 GB por archivo gratis o 4 GB con Premium (comprobado el 2026-12-29); a cambio, el destinatario lo descarga antes de verlo."
            },
            {
                  "title": "Comprime una vez, al tamaño que tú elijas",
                  "body": "Un original 4K enviado como archivo conserva cada píxel y cada megabyte. Fija antes un objetivo personalizado en MB en ShrinkKit —por ejemplo unos 100–200 MB para unos minutos de 1080p—, exporta H.264 en SDR y revisa caras y texto en la vista previa dividida de 3 segundos."
            },
            {
                  "title": "Adjúntalo como archivo, no como multimedia",
                  "body": "En el chat toca el botón de adjuntar y elige Archivo (algunas versiones dicen Enviar como archivo), luego el clip comprimido. Comprueba que el tamaño mostrado coincide con tu exportación; si se redujo, elegiste la ruta multimedia."
            },
            {
                  "title": "Quita la ubicación antes de grupos o canales",
                  "body": "Un archivo intacto también conserva sus metadatos. Activa Quitar ubicación al compartir en ShrinkKit antes de publicar en un grupo o canal público, y guarda el original hasta que confirmen que se reproduce."
            }
      ],
      "checklist": [
            "Multimedia = reproducción en el chat, Telegram recodifica. Archivo = intacto, descarga primero.",
            "Límite gratis: 2 GB por archivo; Premium: 4 GB. Limita el tamaño, no la duración.",
            "Comprime antes a tu objetivo en MB para que «intacto» no signifique «enorme»."
      ],
      "faqs": [
            {
                  "q": "¿Por qué mi vídeo de Telegram se ve borroso?",
                  "a": "Porque se envió como multimedia y Telegram lo recodificó. Envíalo como archivo y el destinatario recibe exactamente lo que enviaste, hasta 2 GB gratis o 4 GB con Premium. Página comprobada el 2026-12-29."
            },
            {
                  "q": "¿Enviar como archivo conserva HDR y 4K?",
                  "a": "Sí, el archivo se transmite intacto, así que resolución y HDR se conservan. Para compartir ampliamente, H.264 SDR sigue siendo más seguro: se reproduce en todas partes tras descargarlo y el HDR puede verse lavado en pantallas antiguas."
            },
            {
                  "q": "Mi vídeo supera 2 GB. ¿Qué hago?",
                  "a": "Comprímelo bajo el límite con un objetivo personalizado en MB en ShrinkKit, divídelo en partes o usa el límite de 4 GB de Premium. Bajar el bitrate suele conservar mejor el texto que bajar la resolución."
            }
      ]
},
  },
  de: {
    'compress-4k-iphone-video': {
      badge: 'Video komprimieren • 4K',
      shortTitle: '4K-Video komprimieren',
      title: 'iPhone-Videos in 4K verlustfrei komprimieren',
      excerpt: 'Verkleinere riesige 4K/60fps-Aufnahmen vom iPhone mit VideoToolbox HEVC um 70–85 % – bei voller Schärfe und mit Datum, GPS und Alben.',
      steps: [
        {
          title: 'Wähle dein größtes 4K-Video in ShrinkKit',
          body: 'Öffne ShrinkKit und sortiere nach „Größte zuerst“. Schwere 4K/60fps- und HDR-Clips stehen mit exakter Dateigröße ganz oben.',
        },
        {
          title: 'Smart Compress oder eigene Auflösung wählen',
          body: 'Smart Compress balanciert Bitrate und Auflösung (z. B. 4K oder 1080p HEVC) für maximale Ersparnis ohne sichtbare Klötzchen.',
        },
        {
          title: 'Die 3-Sekunden-Vorschau im Split-Screen prüfen',
          body: 'Ziehe den Live-Vorhang über einen 3-Sekunden-Ausschnitt, um Schärfe und Farben vor dem kompletten Export zu kontrollieren.',
        },
        {
          title: 'Speichern und Original in „Zuletzt gelöscht“ legen',
          body: 'ShrinkKit prüft die Audio-/Videospuren, übernimmt Datum, GPS und Alben und lässt dich das Original sicher mit einem Tipp löschen.',
        },
      ],
      checklist: [
        'HEVC (H.265) für die beste Kompressionseffizienz auf dem iPhone nutzen.',
        '„Metadaten & Alben behalten“ aktivieren, damit deine Timeline chronologisch bleibt.',
        'Die 3-Sekunden-Vorschau bei schnellen Bewegungen oder Blättern besonders prüfen.',
      ],
      faqs: [
        {
          q: 'Wie viel spare ich bei einem 1 GB großen 4K-Video vom iPhone?',
          a: 'Die meisten 4K/60fps-Videos schrumpfen von ~1,0 GB auf 150–280 MB und bleiben auf Handy und TV gestochen scharf.',
        },
        {
          q: 'Löscht ShrinkKit mein Originalvideo automatisch?',
          a: 'Nein. Du prüfst immer zuerst das Ergebnis und tippst dann auf „Originale löschen“, um die alte Kopie in „Zuletzt gelöscht“ von iOS zu verschieben (30 Tage wiederherstellbar).',
        },
      ],
    },
    'discord-10mb-video-compression': {
      "badge": "Upload-Limit • Discord",
      "shortTitle": "Discord-Video unter 20 MB",
      "title": "Video für Discord unter 20 MB komprimieren",
      "excerpt": "Discords kostenloses Limit stieg im August 2026 von 10 MB auf 20 MB. Setze in ShrinkKit ein 19-MB-Ziel und sende aus dem Teilen-Menü.",
      "steps": [
        {
          "title": "Zuerst deine echte Grenze kennen",
          "body": "Seit August 2026 beträgt das kostenlose Limit 20 MB pro Datei, vorher 10 MB (geprüft am 2026-12-27). Nitro Basic erlaubt 50 MB, Nitro bis 1 GB; ein Boost-Level-2-Server gibt allen 50 MB, Level 3 100 MB, nur in diesem Server. Discord sagt, es experimentiere mit Limits – zeigt deine App eine andere Zahl, gilt deine App."
        },
        {
          "title": "In ShrinkKit ein Ziel von etwa 19 MB setzen",
          "body": "Öffne das Video in ShrinkKit oder über das iOS-Teilen-Menü und setze eine eigene MB-Zielgröße knapp unter deiner Grenze – kostenlos etwa 19 MB. Ein altes 10-MB-Preset geht noch durch, nutzt aber nur die Hälfte deines Budgets und wirkt grundlos weicher."
        },
        {
          "title": "H.264 SDR exportieren, Standort öffentlich entfernen",
          "body": "H.264 in SDR spielt auf alten Windows-PCs und in Browsern sauber ab. Aktiviere Standort beim Teilen entfernen, bevor du irgendwo öffentlich postest."
        },
        {
          "title": "Die Datei selbst unter der Grenze hochladen",
          "body": "Seit August 2026 prüft Discord die Größe vor der Komprimierung, auch mobil. Die Datei auf deinem Handy muss also schon unter der Grenze sein. Exportiere aus ShrinkKit und teile direkt an Discord."
        }
      ],
      "checklist": [
        "Ziele auf etwa 19 MB statt exakt 20 MB, damit Rundung dich nicht ablehnt.",
        "Das Limit gilt pro Datei, nicht pro Nachricht: zwei 19-MB-Clips dürfen zusammen.",
        "Boost-Server-Spielraum gilt nur innerhalb dieses Servers."
      ],
      "faqs": [
        {
          "q": "Ist Discords kostenloses Limit 10, 20 oder 25 MB?",
          "a": "20 MB seit August 2026. 10 MB war bis dahin das kostenlose Limit, 25 MB gehört zu einer früheren Phase; beides steht noch in alten Anleitungen. Diese Seite wurde am 2026-12-27 erneut geprüft."
        },
        {
          "q": "Warum wurde mein 20,4-MB-Video abgelehnt?",
          "a": "Die Grenze wird an der Datei auf deinem Gerät geprüft, vor jeder Komprimierung, die Discord vornehmen könnte. Bleibe etwa 1 MB darunter, dann geht der Upload zuverlässig durch."
        },
        {
          "q": "Kann ich aus Apple Fotos heraus komprimieren?",
          "a": "Ja. Nutze ShrinkKits Teilen-Erweiterung direkt aus Fotos oder Dateien, setze dort die Zielgröße und teile das Ergebnis an Discord."
        }
      ]
    },
    'email-25mb-video-compression': {
      badge: 'E-Mail-Limit • 25 MB',
      shortTitle: 'E-Mail & Gmail 25 MB',
      title: 'Video für E-Mail auf 25 MB komprimieren',
      excerpt: 'Fast alle Anbieter deckeln Anhänge bei 25 MB. Verkleinere iPhone-Videos auf eine exakte MB-Größe – mit H.264, das überall läuft.',
      steps: [
        {
          title: 'Wähle deinen Clip in ShrinkKit',
          body: 'Wähle das Video aus deiner Mediathek oder der Dateien-App.',
        },
        {
          title: 'Tippe auf das Preset „E-Mail 25 MB“ (oder gib 18–20 MB ein)',
          body: 'Die E-Mail-Kodierung verursacht etwas MIME-Overhead. Mit 20–23 MB Zielgröße kommt der Anhang bei Gmail, Outlook und Apple Mail sicher an.',
        },
        {
          title: 'H.264 + SDR für universelle Wiedergabe am Desktop',
          body: 'So spielen Empfänger unter Windows, macOS und im Webmail den Anhang ohne Codec-Warnung ab.',
        },
        {
          title: 'Anhängen und senden',
          body: 'Tippe auf „Teilen“ und wähle direkt im Ergebnisbildschirm Mail oder Gmail.',
        },
      ],
      checklist: [
        'Denk daran: Base64-Kodierung (MIME) bläht Anhänge um ~33 % auf – Videos bei strengen Servern unter ~18–23 MB halten.',
        'Bei unbekannten Windows-/Android-Empfängern H.264 statt HEVC bevorzugen.',
      ],
      faqs: [
        {
          q: 'Warum ist ein 24-MB-Video in Gmail fehlgeschlagen?',
          a: 'Anhänge werden Base64-kodiert, was die Datenmenge vergrößert. Mit einem Ziel von 18–22 MB oder per Mail Drop vermeidest du Ablehnungen.',
        },
      ],
    },
    'whatsapp-imessage-video-compression': {
      "badge": "Messaging • WhatsApp",
      "shortTitle": "Für WhatsApp komprimieren",
      "title": "iPhone-Video für WhatsApp und iMessage komprimieren",
      "excerpt": "WhatsApp: Chat-Video max. 64 MB (schnell 100 MB), neu kodiert auf 720p/480p. In ShrinkKit vorkomprimieren oder als Dokument bis 2 GB senden.",
      "steps": [
            {
                  "title": "Zuerst WhatsApps echte Limits kennen",
                  "body": "WhatsApps Hilfe nennt 64 MB für Chat-Video auf allen Plattformen, oder 100 MB bis 720p bei schneller und 64 MB bei 480p bei langsamer Verbindung (geprüft am 2026-12-29). Die alte 16-MB-Zahl ist überholt. Status-Video dauert höchstens 90 Sekunden."
            },
            {
                  "title": "Auf etwa 60 MB, 720p H.264 SDR vorkomprimieren",
                  "body": "Setze in ShrinkKit ein eigenes Ziel knapp unter 64 MB, damit es auch bei langsamer Verbindung durchgeht, exportiere 720p H.264 und wandle HDR in SDR, damit es auf Android nicht ausbleicht. Prüfe Gesichter und Text in der 3-Sekunden-Split-Vorschau."
            },
            {
                  "title": "Oder als Dokument für volle Qualität senden",
                  "body": "Anhängen, dann Dokument, dann das Video wählen: WhatsApp sendet die Datei unverändert, bis 2 GB. Der Empfänger lädt sie vor dem Ansehen herunter – also Dokument für wichtige Originale, etwa 60 MB für den Alltag. Dieselbe Datei geht auch per iMessage im Mobilnetz schneller."
            }
      ],
      "checklist": [
            "Chat-Video: 64 MB Limit, 100 MB bei schneller Verbindung; HD heißt 720p.",
            "Dokumentweg: bis 2 GB, keine Neukodierung, erst herunterladen.",
            "SDR-Tonmapping verhindert ausgeblichenes Dolby Vision auf Android."
      ],
      "faqs": [
            {
                  "q": "Ist das WhatsApp-Limit 16 MB, 64 MB oder 100 MB?",
                  "a": "64 MB für Chat-Video auf allen Plattformen, bei schneller Verbindung 100 MB bei 720p, laut WhatsApp-Hilfe geprüft am 2026-12-29. 16 MB war das alte Limit."
            },
            {
                  "q": "Wie sende ich HD-Video in WhatsApp?",
                  "a": "Tippe vor dem Senden aufs Qualitätssymbol und wähle HD, oder stelle es unter Einstellungen, Speicher und Daten, Medien-Uploadqualität als Standard ein. HD heißt bei WhatsApp 720p, Standard 480p, und die Verbindung wirkt weiter mit."
            },
            {
                  "q": "Warum wirkt iPhone-Video in WhatsApp ausgeblichen?",
                  "a": "Manche Apps entfernen 10-Bit-HDR-Metadaten ohne Tonmapping. ShrinkKits HDR-zu-SDR-Wandlung hält Hauttöne und Lichter natürlich, und der Dokumentweg vermeidet Neukodierung ganz."
            }
      ]
},
    'preserve-hdr-dolby-vision-video': {
      badge: 'Farbe & HDR • 10-Bit',
      shortTitle: '10-Bit-HDR erhalten',
      title: 'HDR und Dolby Vision beim Komprimieren erhalten',
      excerpt: 'Damit deine komprimierten iPhone-Videos nicht grau, überbelichtet oder violett wirken: natives 10-Bit-HDR erhalten oder präzise von HDR nach SDR tonemappen.',
      steps: [
        {
          title: 'Öffne ein HDR-Video in ShrinkKit',
          body: 'ShrinkKit erkennt 10-Bit-Spuren in HLG, PQ und Dolby Vision automatisch und markiert sie mit einem HDR-Badge.',
        },
        {
          title: '„HDR behalten“ oder „In SDR umwandeln“ wählen',
          body: '„HDR behalten“ sichert den vollen 10-Bit-Dynamikumfang für Apple-Geräte und moderne TVs. „In SDR umwandeln“ wendet korrektes Tonemapping für universelles Teilen an.',
        },
        {
          title: 'Highlights in der 3-Sekunden-Vorschau prüfen',
          body: 'Vergleiche helle Himmel und Hauttöne Seite an Seite, bevor du den vollen Export startest.',
        },
      ],
      checklist: [
        'Niemals HDR-Material ohne Tonemapping mit einem 8-Bit-H.264-Encoder verarbeiten.',
        '„HDR behalten“ nutzen, wenn du Erinnerungen für iPhone, iPad, Mac und Apple TV archivierst.',
      ],
      faqs: [
        {
          q: 'Warum lassen andere Komprimierer HDR-Videos überbelichtet aussehen?',
          a: 'Sie dekodieren 10-Bit-HLG/PQ als normales 8-Bit-SDR ohne Farbraum-Konvertierung und sprengen die Highlights. ShrinkKit behandelt beide Wege ausdrücklich.',
        },
      ],
    },
    'hevc-vs-h264-iphone': {
      badge: 'Codecs • HEVC vs. H.264',
      shortTitle: 'HEVC vs. H.264 auf dem iPhone',
      title: 'HEVC (H.265) oder H.264 auf dem iPhone?',
      excerpt: 'HEVC liefert bei gleicher Bildqualität bis zu 40–50 % kleinere Dateien, während H.264 auf praktisch jedem älteren Bildschirm und Browser läuft.',
      steps: [
        {
          title: 'HEVC (H.265) für private Ablage & Apple-Ökosystem wählen',
          body: 'Ideal, um Platz auf iPhone und in iCloud zu sparen – inklusive 4K und 10-Bit-HDR.',
        },
        {
          title: 'H.264 für Discord, E-Mail und ältere PCs wählen',
          body: 'Am besten, wenn Empfänger ältere Browser, den Windows Media Player oder eingebettete Web-Player nutzen.',
        },
      ],
      checklist: [
        'HEVC für die Stapel-Bereinigung mit Space Saver nutzen.',
        'H.264 nutzen, wenn Kompatibilität wichtiger ist als die letzten 20 % Dateigröße.',
      ],
      faqs: [
        {
          q: 'Ist HEVC auf dem iPhone langsamer zu komprimieren?',
          a: 'Nein. Moderne iPhones haben dedizierte VideoToolbox-Hardware-Encoder für HEVC und H.264.',
        },
      ],
    },
    'keep-video-metadata-gps-albums': {
      badge: 'Metadaten • Alben',
      shortTitle: 'Datum, GPS & Alben behalten',
      title: 'Datum, GPS und Alben beim Komprimieren behalten',
      excerpt: 'Viele Komprimierer setzen das Datum zurück und verlieren GPS und Alben. ShrinkKit behält Datum, Standort, Favoriten und Alben automatisch.',
      steps: [
        {
          title: 'Prüfe, ob „Metadaten & Alben behalten“ aktiviert ist',
          body: 'ShrinkKit bewahrt standardmäßig Original-Zeitstempel, GPS-Koordinaten und Favoriten-Status.',
        },
        {
          title: 'Optional: „Standort beim Teilen entfernen“ aktivieren',
          body: 'Deine Mediathek-Kopie bleibt intakt, während GPS-Koordinaten nur bei geteilten Exporten entfernt werden.',
        },
        {
          title: 'Prüfe deinen komprimierten Clip in der Fotos-App',
          body: 'Dein verkleinertes Video bleibt im selben Jahr, auf derselben Reise und im selben Album.',
        },
      ],
      checklist: [
        '„Metadaten & Alben behalten“ für die private Mediathek-Bereinigung AN lassen.',
        '„Standort entfernen“ einschalten, wenn du Clips öffentlich online teilst.',
      ],
      faqs: [
        {
          q: 'Springt mein komprimiertes Video ans Ende von „Zuletzt“ mit dem heutigen Datum?',
          a: 'Nein. ShrinkKit schreibt das originale Erstellungsdatum in das PhotoKit-Asset zurück, damit es an seiner echten chronologischen Stelle bleibt.',
        },
      ],
    },
    'free-up-iphone-storage-without-icloud': {
      badge: 'iPhone-Speicher • Space Saver',
      shortTitle: 'Speicher frei ohne iCloud+',
      title: 'iPhone-Speicher freigeben – ohne iCloud+',
      excerpt: 'Statt den iCloud+-Tarif aufzustocken: 4K-Videos im Stapel verkleinern, Live Photos trimmen und doppelte Serien lokal löschen – für zig GB zurück.',
      steps: [
        {
          title: 'Öffne den Tab „Space Saver“ in ShrinkKit',
          body: 'Sieh sofort, wie viele GB du bei großen 4K-Videos, Live Photos und ähnlichen Serien zurückgewinnen kannst.',
        },
        {
          title: 'Verkleinere deine größten Videos im Stapel',
          body: 'Stelle mehrere riesige Clips in die Warteschlange und verfolge den Fortschritt live auf der Dynamic Island.',
        },
        {
          title: 'Ähnliche Fotos und aufgeblähte Live Photos bereinigen',
          body: 'Behalte das schärfste Best Shot jeder Serie und verschlanke Live Photos, die keine Bewegung brauchen.',
        },
      ],
      checklist: [
        'Leere „Zuletzt gelöscht“ in iOS, sobald du sicher bist, dass die neuen Kopien gut aussehen.',
        'Beginne mit Videos über 500 MB für die schnellsten GB-Gewinne.',
      ],
      faqs: [
        {
          q: 'Kann ShrinkKit Videos komprimieren, die in iCloud liegen („iPhone-Speicher optimieren“)?',
          a: 'Ja. ShrinkKit lädt das benötigte Asset bei Bedarf herunter, komprimiert es lokal und speichert die kleinere Version zurück in deine Mediathek.',
        },
      ],
    },
    'shrink-live-photos-iphone': {
      badge: 'Live Photos • Bereinigen',
      shortTitle: 'Live Photos verkleinern',
      title: 'Live Photos verkleinern und GB sparen',
      excerpt: 'Jedes Live Photo versteckt ein 3-Sekunden-MOV neben dem Standbild. Wandle entbehrliche Live Photos in scharfe Fotos um – deine Favoriten bleiben unberührt.',
      steps: [
        {
          title: 'Öffne den Live-Photo-Slimmer in Space Saver oder Werkzeuge',
          body: 'ShrinkKit scannt deine Live Photos und schätzt den insgesamt rückgewinnbaren Speicher.',
        },
        {
          title: 'Wähle Live Photos aus, die keine Bewegung brauchen',
          body: 'Belege, Dokumente, Landschaften und statische Motive brauchen selten einen 3-Sekunden-Clip.',
        },
        {
          title: 'In Fotos umwandeln und Originale in „Zuletzt gelöscht“ legen',
          body: 'Dein hochauflösendes Standbild, Datum, GPS und Album-Verknüpfungen bleiben unberührt.',
        },
      ],
      checklist: [
        'Live-Bewegung bei Haustieren, Kindern und Action-Momenten behalten.',
        'Statische Motive und Kamera-Screenshots für sofortige Ersparnis verschlanken.',
      ],
      faqs: [
        {
          q: 'Verringert das Verschlanken eines Live Photos die Auflösung des Standbilds?',
          a: 'Nein. Es entfernt nur den zugehörigen Bewegtbild-Stream und erhält das Standbild in voller Auflösung.',
        },
      ],
    },
    'clean-similar-duplicate-photos-iphone': {
      badge: 'Foto-Bereinigung • Vision',
      shortTitle: 'Ähnliche & doppelte Fotos löschen',
      title: 'Ähnliche Fotos auf dem iPhone aufräumen',
      excerpt: 'Serienbilder und Beinahe-Duplikate fressen still GB. ShrinkKit clustert ähnliche Fotos lokal mit Apple Vision und empfiehlt das Best Shot.',
      steps: [
        {
          title: 'Starte „Ähnliche & doppelte Fotos“ in ShrinkKit',
          body: 'Ein zweistufiges lokales Clustering findet exakte Duplikate und fast identische Serien zuverlässig.',
        },
        {
          title: 'Prüfe das automatisch gewählte Best Shot',
          body: 'ShrinkKit priorisiert Favoriten, offene Augen, Schärfe, Auflösung und Live Photos.',
        },
        {
          title: 'Ausgewählte Extras sicher bereinigen',
          body: 'Extras wandern in „Zuletzt gelöscht“ von iOS – 30 Tage lang wiederherstellbar.',
        },
      ],
      checklist: [
        'Jede Gruppe vor dem Tippen auf „Bereinigen“ kurz prüfen.',
        'Favoriten werden automatisch als Best Shot bevorzugt.',
      ],
      faqs: [
        {
          q: 'Wie wählt ShrinkKit das Best Shot aus?',
          a: 'Es bewertet zuerst Favoriten, dann Gesichts-/Augenqualität, Schärfe, Pixelauflösung und Live-Photo-Status.',
        },
      ],
    },
    'batch-compress-photos-heic-jpg': {
      badge: 'Foto-Kompression • HEIC/JPG',
      shortTitle: 'Fotos im Stapel komprimieren',
      title: 'Fotos im Stapel komprimieren (HEIC und JPG)',
      excerpt: 'Verkleinere 48-MP-ProRAW, DSLR-RAW oder schwere JPEG-Exporte im Stapel zu scharfen HEIC- oder JPG-Dateien – mit korrektem SDR-Tonemapping und vollem EXIF.',
      steps: [
        {
          title: 'Öffne „Fotos im Stapel komprimieren“ in den Werkzeugen',
          body: 'Wähle Dutzende schwere Fotos oder 48-MP-Aufnahmen auf einmal aus.',
        },
        {
          title: 'Zielqualität oder maximale Abmessung wählen',
          body: 'Wähle HEIC für maximale Effizienz oder JPG für universelles Teilen.',
        },
        {
          title: 'Exportieren oder Originale sicher ersetzen',
          body: 'Speichere in deine Mediathek – mit Datum und Alben intakt.',
        },
      ],
      checklist: [
        'HEIC beim Archivieren auf iPhone/Mac nutzen.',
        'JPG beim Hochladen in alte Webformulare nutzen.',
      ],
      faqs: [
        {
          q: 'Behandelt ShrinkKit HDR-Gain-Map-Fotos vom iPhone korrekt?',
          a: 'Ja. ShrinkKit wendet korrektes SDR-Tonemapping an, damit Highlights weder clippen noch abdunkeln.',
        },
      ],
    },
    'video-to-gif-extract-audio-iphone': {
      badge: 'Werkzeuge • GIF & Audio',
      shortTitle: 'Video zu GIF & Audio',
      title: 'Video in GIF umwandeln oder Audio extrahieren',
      excerpt: 'Verwandle kurze Clips in teilbare GIFs oder extrahiere saubere M4A/AAC-Audiospuren aus Vorlesungen und Musikclips – ohne Web-Konverter und Upload-Wartezeit.',
      steps: [
        {
          title: 'Öffne Werkzeuge → „Video zu GIF“ oder „Audio extrahieren“',
          body: 'Wähle ein beliebiges Video aus Fotos oder der Dateien-App.',
        },
        {
          title: 'Zuschnitt oder Ausgabe-Einstellungen anpassen',
          body: 'Stelle Bildrate und Breite für scharfe, leichte GIFs ein – oder extrahiere das Audio direkt.',
        },
        {
          title: 'Sofort speichern oder teilen',
          body: 'Exportiere direkt in Dateien, Nachrichten oder Discord.',
        },
      ],
      checklist: [
        'GIFs unter 10 Sekunden und bei 15–20 fps halten – für flüssige, kompakte Dateien.',
      ],
      faqs: [
        {
          q: 'Brauche ich Internet, um ein Video in GIF oder Audio umzuwandeln?',
          a: 'Nein. Alles läuft offline auf deinem iPhone.',
        },
      ],
    },
    'compress-without-full-photo-access': {
      badge: 'Privatsphäre • Null Berechtigung',
      shortTitle: 'Komprimieren ohne Vollzugriff',
      title: 'Videos komprimieren ohne vollen Foto-Zugriff',
      excerpt: 'Keinen Vollzugriff auf die Mediathek gewähren? ShrinkKit arbeitet komplett mit Apples privatem PhotosPicker und der Auswahl aus Dateien / iCloud Drive.',
      steps: [
        {
          title: 'Wähle „Videos auswählen (keine Berechtigung)“ oder „Aus Dateien importieren“',
          body: 'Wähle nur genau das Video aus, das du komprimieren willst – ShrinkKit sieht den Rest deiner Mediathek nie.',
        },
        {
          title: 'Komprimieren und teilen oder speichern',
          body: 'Exportiere direkt über das Teilen-Menü oder speichere nur das komprimierte Ergebnis zurück nach Fotos.',
        },
      ],
      checklist: [
        'PhotosPicker für maximale Privatsphäre bei einzelnen Clips nutzen.',
        'Vollzugriff nur erteilen, wenn Space Saver deine gesamte Mediathek nach großen Dateien durchsuchen soll.',
      ],
      faqs: [
        {
          q: 'Kann ich ShrinkKit nutzen, wenn ich bei der Fotos-Berechtigung auf „Nicht erlauben“ getippt habe?',
          a: 'Ja. PhotosPicker, Dateien-Import und die Teilen-Erweiterung funktionieren alle ohne vollen Mediathek-Zugriff.',
        },
      ],
    },
    'split-preview-anti-bloat-compression': {
      badge: 'Qualität • Vorschau & Schutz',
      shortTitle: '3s-Split-Vorschau & Schutzregeln',
      title: '3-Sekunden-Split-Vorschau: Anti-Aufbläh-Schutz',
      excerpt: 'Nie 5 Minuten kodieren, nur um Unschärfe oder eine größere Datei zu bekommen: 3 Sekunden Seite an Seite prüfen, optimale Clips werden übersprungen.',
      steps: [
        {
          title: 'Tippe bei einem Video auf „3s-Split-Vorschau“',
          body: 'ShrinkKit kodiert nur ein 3-Sekunden-Segment in Sekunden, damit du echte Kompressionsartefakte prüfen kannst.',
        },
        {
          title: 'Schiebe den Vorhang zwischen Original und Komprimiert',
          body: 'Prüfe Text, Gesichter und feine Texturen, bevor du dich festlegst.',
        },
        {
          title: 'Lass die Anti-Aufbläh-Regeln deine Warteschlange schützen',
          body: 'Wäre ein Ergebnis größer oder kaum kleiner als das Original, überspringt ShrinkKit es automatisch.',
        },
      ],
      checklist: [
        'Die Split-Vorschau bei komplexen Szenen wie Wasser, Konfetti oder Nachtaufnahmen nutzen.',
      ],
      faqs: [
        {
          q: 'Warum hat ShrinkKit ein Video als „Übersprungen (bereits optimal)“ markiert?',
          a: 'Dieses Video ist bereits stark komprimiert. Erneutes Kodieren würde Akku kosten oder die Datei vergrößern – die Schutzregel von ShrinkKit bewahrt dich davor.',
        },
      ],
    },
    'offline-vs-cloud-video-compression': {
      badge: 'Vergleich • Privatsphäre',
      shortTitle: 'Offline vs. Cloud-Komprimierer',
      title: 'Offline schlägt Cloud beim Video-Komprimieren',
      excerpt: 'Ein 2 GB großes 4K-Video auf eine Website hochzuladen ist langsam, frisst Datenvolumen und gibt Privates an fremde Server. Darum gewinnt On-Device.',
      steps: [
        {
          title: 'Tempo vergleichen: lokale VideoToolbox vs. Hochladen + Warten + Herunterladen',
          body: 'Die Hardware-Kodierung auf dem Gerät ist fertig, bevor eine Website deine 2-GB-Datei überhaupt hochgeladen hat.',
        },
        {
          title: 'Privatsphäre & Metadaten vergleichen',
          body: 'Cloud-Seiten entfernen deine Fotos-Alben und verlangen Vertrauen in unbekannte Aufbewahrungsregeln. ShrinkKit berührt nie einen Server.',
        },
      ],
      checklist: [
        'Keine privaten Familienvideos oder sensiblen Arbeitsclips auf werbefinanzierte Web-Komprimierer hochladen.',
      ],
      faqs: [
        {
          q: 'Funktioniert Offline-Kompression im Flugzeug oder ohne Empfang?',
          a: 'Ja – für alle lokal auf deinem iPhone gespeicherten Videos und Fotos.',
        },
      ],
    },
    "compress-video-instagram-reels-iphone": {
      badge: "Social-Limit • Instagram",
      shortTitle: "Instagram-Reels-Video",
      title: "iPhone-Video für Instagram Reels komprimieren",
      excerpt: "Instagram kodiert jedes Reel neu: Lade eine saubere 1080×1920-Datei in vernünftiger Größe statt des 4K-Originals hoch – erst auf dem iPhone komprimieren.",
      steps: [
        {
          title: "Zuerst schneiden und vertikal rahmen",
          body: "Schneide den Clip vor dem Komprimieren auf die endgültige Länge in 9:16. Instagram empfiehlt 1080×1920 für Reels (mindestens 720 Pixel breit); Kompression repariert weder falschen Bildausschnitt noch tote Sekunden am Anfang.",
        },
        {
          title: "Clip in ShrinkKit wählen und Zielgröße setzen",
          body: "Nimm ein Preset oder ein eigenes MB-Ziel. Für 1080×1920 sind etwa 1–1,5 MB pro Sekunde ein guter Richtwert — rund 60–90 MB für ein 60-Sekunden-Reel, weit kleiner als das 4K-Original und genug für die Neukodierung.",
        },
        {
          title: "Split-Vorschau prüfen; SDR, wenn HDR ausgewaschen wirkt",
          body: "Ziehe den Vorschau-Vorhang über Gesichter und eingeblendeten Text, bevor du dich festlegst. Bei HDR-Clips kannst du HDR erhalten oder in SDR exportieren, wenn Farben grau oder lila wirken.",
        },
        {
          title: "Kopie speichern, Standort entfernen, höchste Qualität hochladen",
          body: "Entferne die Standortdaten vor dem Teilen und behalte das Original, bis das Reel online ist. Aktiviere in Instagrams Medienqualität-Einstellungen den Upload in höchster Qualität und lade per WLAN hoch, damit die App bei schwacher Verbindung nicht herunterrechnet.",
        },
      ],
      checklist: [
        "Behalte die aufgenommene Bildrate (30 oder 60 fps); skaliere 720p nicht auf 1080×1920 hoch.",
        "Komprimiere nie eine von Instagram heruntergeladene Kopie erneut — doppelte Kompression macht Reels matschig.",
        "Behalte das Original, bis das Reel gepostet und auf einem zweiten Gerät geprüft ist.",
      ],
      faqs: [
        {
          q: "Warum sieht mein Reel nach dem Upload unscharf aus?",
          a: "Instagram kodiert jeden Upload neu. Unschärfe kommt meist von einer bereits einmal komprimierten Datei, einem Bild unter 720 Pixeln oder deaktiviertem Upload in höchster Qualität. Gib der App eine saubere 1080×1920-Quelle mit etwa 1–1,5 MB pro Sekunde.",
        },
        {
          q: "Warum vorher komprimieren, wenn Instagram ohnehin neu kodiert?",
          a: "Du steuerst den Kompromiss selbst: Eine richtig dimensionierte Datei lädt schneller hoch, scheitert seltener im Mobilfunknetz, und du prüfst Gesichter und Text in der Split-Vorschau, bevor etwas das Telefon verlässt.",
        },
        {
          q: "HDR oder SDR hochladen?",
          a: "Wirkt HDR in der Vorschau ausgewaschen, exportiere SDR. Halten die Farben, bewahrt HDR den weiteren Farbraum auf unterstützten Bildschirmen.",
        },
      ],
    },
    "compress-video-under-100mb-iphone": {
      badge: "Upload-Limit • 100 MB",
      shortTitle: "Video unter 100 MB",
      title: "Video auf dem iPhone unter 100 MB komprimieren",
      excerpt: "Ziele auf 92–95 MB statt exakt 100: Zielgröße in ShrinkKit einstellen, Auflösung nach Dauer wählen (1080p bis etwa 3 Minuten, danach 720p), Vorschau prüfen.",
      steps: [
        {
          title: "Zuerst die Dauer prüfen",
          body: "100 MB sind ein Bitraten-Budget, und die Dauer entscheidet alles: Bei 95 MB Zielgröße bekommt 1 Minute etwa 12,7 Mbps (reichlich für scharfes 1080p), 3 Minuten etwa 4,2 Mbps, 5 Minuten etwa 2,5 Mbps und 10 Minuten nur etwa 1,3 Mbps. Schneide zuerst tote Sekunden heraus – jede entfernte Sekunde erhöht die Qualität des Rests.",
        },
        {
          title: "In ShrinkKit 92–95 MB als Zielgröße einstellen",
          body: "Wähle das Video und trage als benutzerdefiniertes Ziel 92–95 MB statt exakt 100 ein. Portale zählen Megabyte unterschiedlich, und der Container legt noch etwas drauf; diese Reserve verhindert die Ablehnung bei 100,4 MB. ShrinkKit berechnet die Bitrate für dich – kein Taschenrechner nötig.",
        },
        {
          title: "Auflösung ans Budget anpassen",
          body: "Bis etwa 2–3 Minuten bleibt 1080p HEVC scharf. Bei 3–5 Minuten funktioniert 1080p für sprechende Personen oder Bildschirmaufnahmen, schnelle Bewegung sieht in 720p aber sauberer aus. Über 5 Minuten wähle 720p – sauberes 720p schlägt ein verpixeltes, bitratenarmes 1080p jedes Mal.",
        },
        {
          title: "In der geteilten Vorschau prüfen, dann die Kopie hochladen",
          body: "Ziehe den Vorschau-Trenner über Gesichter und Bildschirmtext, bevor du dich festlegst. Speichere die komprimierte Kopie, entferne Standortdaten für Portale oder Formulare und behalte das Original, bis der Upload bestätigt ist.",
        },
      ],
      checklist: [
        "Ziel 92–95 MB, nie exakt 100 MB – die Reserve fängt Zählunterschiede auf.",
        "Erst schneiden, dann komprimieren: Kürzere Clips bekommen mehr Bitrate pro Sekunde.",
        "Langer Clip mit schneller Bewegung heißt 720p; kein 1080p mit 1,3 Mbps erzwingen.",
      ],
      faqs: [
        {
          q: "Warum wurde meine Datei mit exakt 100 MB abgelehnt?",
          a: "Manche Portale zählen 1 MB als 1.000.000 Byte, andere als 1.048.576, und der Container kommt zum Videostream noch hinzu. Mit 92–95 MB Zielgröße bestehst du beide Zählweisen mit Reserve.",
        },
        {
          q: "Wie viel Video passt in guter Qualität in 100 MB?",
          a: "Etwa 2–3 Minuten in scharfem 1080p, rund 5 Minuten in gutem 720p (oder akzeptablem 1080p bei ruhigen Szenen) und 10 Minuten nur in 720p mit sichtbarer Weichheit bei Bewegung. Die Rechnung ist fest: 95 MB auf mehr Sekunden verteilt heißt weniger Bit pro Sekunde.",
        },
        {
          q: "Zuerst Auflösung oder Bildrate senken?",
          a: "Die Auflösung. 1080p auf 720p zu senken spart weit mehr Bitrate als 60 auf 30 fps, und Verpixelung fällt früher auf als die Bildrate. Behalte die aufgenommene Bildrate, außer bei Bildschirmaufnahmen.",
        },
      ],
    },
    "compress-iphone-screen-recording": {
      badge: "Bildschirmaufnahme • iPhone",
      shortTitle: "Bildschirmaufnahme",
      title: "Bildschirmaufnahme komprimieren, Text scharf",
      excerpt: "Bildschirmaufnahmen schrumpfen gut, weil sich fast nichts bewegt – kleiner UI-Text wird aber zuerst unscharf. 1080p behalten, Zielgröße in ShrinkKit setzen.",
      steps: [
        {
          title: "Pausen vor dem Komprimieren herausschneiden",
          body: "Bildschirmaufnahmen sammeln tote Zeit: App lädt, Denkpausen, die weggewischte Mitteilung. Schneide Anfang und Ende zuerst in Fotos zu. Jede geschnittene Minute braucht gar keine Bitrate, und ein kürzerer Clip bekommt bei gleicher Zielgröße mehr Bits pro Sekunde.",
        },
        {
          title: "Aufnahme in ShrinkKit wählen und Zielgröße setzen",
          body: "Wähle eine Vorgabe oder ein eigenes MB-Ziel. Als Budget bleibt ein 1080p-Bildschirm meist mit etwa 15–30 MB pro Minute lesbar (rund 2–4 Mbps), weil statische Bildschirme weit besser komprimieren als Kamera-Video. Ein 5-minütiges Tutorial passt so in etwa 75–150 MB bei 1080p oder 40–75 MB bei 720p.",
        },
        {
          title: "Text schützen: Auflösung zuerst, Vorschau am Kleingedruckten",
          body: "Anders als Kamera-Video steht und fällt eine Bildschirmaufnahme mit ihrem kleinsten Text – Menüs, Code, Chatblasen. Behalte 1080p, wenn Zuschauer mitlesen müssen, und gehe nur bei Anleitungen mit großen Buttons auf 720p. Ziehe den Teiler der Vorschau über den kleinsten Text; flimmert oder zerfällt er, erhöhe die Zielgröße statt die Auflösung zu senken.",
        },
        {
          title: "Kopie speichern und in voller Größe prüfen",
          body: "Exportiere die komprimierte Kopie, öffne sie und zoome vor dem Teilen in ein textreiches Bild. Entferne den Standort, wenn die Aufnahme in ein Support-Ticket oder einen öffentlichen Beitrag geht, und behalte das Original, bis der Empfänger bestätigt, dass er es lesen kann.",
        },
      ],
      checklist: [
        "Pausen zuerst schneiden – tote Sekunden kosten dieselbe Bitrate wie nützliche.",
        "Textreiche Aufnahme heißt 1080p; 720p nur, wenn nichts Kleines gelesen werden muss.",
        "Beurteile die Vorschau am kleinsten Text, nicht am Home-Bildschirm.",
      ],
      faqs: [
        {
          q: "Warum ist meine iPhone-Bildschirmaufnahme so groß?",
          a: "iOS zeichnet den ganzen Bildschirm mit großzügiger Bitrate auf, damit schnelles Scrollen flüssig bleibt, auch wenn sich fast kein Bild ändert. Genau diese Reserve holt die Komprimierung zurück: Statische Bildschirme brauchen weit weniger Bits pro Sekunde als Kamera-Video gleicher Länge.",
        },
        {
          q: "1080p oder 720p für eine Bildschirmaufnahme?",
          a: "1080p, sobald Zuschauer Menüs, Code oder Nachrichten lesen müssen – kleiner Text ist die Stelle, an der 720p zuerst zerfällt. 720p reicht für Anleitungen mit großen Buttons und Spielclips, bei denen nichts Kleines lesbar bleiben muss, und halbiert die Datei ungefähr.",
        },
        {
          q: "Wie klein wird eine 5-minütige Bildschirmaufnahme?",
          a: "Bei einem lesbaren 1080p-Budget von etwa 15–30 MB pro Minute rund 75–150 MB. Bei 720p etwa 40–75 MB. Fast statische Folien oder Einstellungsbildschirme landen am unteren Ende, schnelles Scrollen und Video-im-Video drücken ans obere.",
        },
      ],
    },
    "compress-video-for-x-twitter": {
      badge: "Social-Limit • X",
      shortTitle: "X 512 MB Video",
      title: "iPhone-Video für X unter 512 MB komprimieren",
      excerpt: "Kostenlose X-Konten erlauben 140 Sekunden und 512 MB Video. Auf 2:20 kürzen, in ShrinkKit ein Ziel in 1080p H.264 setzen, posten.",
      steps: [
        {
          title: "Zuerst auf höchstens 2:20 kürzen",
          body: "Bei einem kostenlosen X-Konto gelten zwei Grenzen zugleich: 140 Sekunden (2 Minuten 20 Sekunden) und 512 MB. Komprimieren verkleinert Bytes, nicht die Dauer – ein 3-Minuten-Clip wird abgelehnt, egal wie klein die Datei ist. Kürze ihn vorher in Fotos oder teile ihn in Abschnitte unter 2:20.",
        },
        {
          title: "In ShrinkKit eine Zielgröße unter 512 MB setzen",
          body: "Wähle den Clip in ShrinkKit und setze eine Zielgröße in MB – höchstens etwa 480 MB, damit Rundung dich nie über die Grenze bringt. So viel brauchst du selten: 140 Sekunden bei 150 MB sind immer noch etwa 8,6 Mbps, reichlich für 1080p, und der Upload geht viel schneller. Übeltäter ist meist 4K/60, von Apple auf rund 400 MB pro Minute geschätzt; ein voller 2:20-Clip landet bei etwa 930 MB.",
        },
        {
          title: "1080p H.264 SDR exportieren, geteilte Vorschau prüfen",
          body: "X kodiert jeden Upload für die Wiedergabe neu, 4K-Uploads füttern also vor allem eine Neukodierung, die diese Bits verwirft. Eine saubere 1080p-H.264-Datei in SDR gibt dem Encoder die bessere Quelle und vermeidet ausgewaschenes HDR. Ziehe den Teiler der Vorschau über Gesichter, Text und schnelle Bewegung; hält das stand, hält auch der Post.",
        },
        {
          title: "Standort entfernen, posten, Original behalten",
          body: "Ein X-Post ist öffentlich: Entferne die Standort-Metadaten vor dem Teilen, außer der Ort ist das Thema. Behalte den Originalclip, bis der Post online ist und korrekt abspielt, und entscheide dann, ob das 4K-Master seinen Speicher wert ist.",
        },
      ],
      checklist: [
        "Erst die Dauer (kostenlos ≤2:20), dann die Größe (≤512 MB, Ziel ~480 MB oder weniger).",
        "Nach der X-Neukodierung schlägt 1080p H.264 SDR einen 4K-HEVC-HDR-Upload.",
        "Ein Ziel von 120–200 MB lädt schneller hoch und lässt 1080p reichlich Bitrate.",
      ],
      faqs: [
        {
          q: "Warum hat X mein 2-Minuten-iPhone-Video abgelehnt?",
          a: "Die Dauer war in Ordnung, die Größe nicht. Bei 4K/60 zeichnet ein iPhone nach Apples eigener Schätzung rund 400 MB pro Minute auf, 2 Minuten sind also etwa 800 MB – weit über der 512-MB-Grenze kostenloser Konten. Auf eine Zielgröße unter der Grenze komprimieren, dann geht der Post durch.",
        },
        {
          q: "Bringt ein 4K-Upload bessere Qualität auf X?",
          a: "Selten. X kodiert jeden Upload für die Wiedergabe neu, der größte Teil der zusätzlichen 4K-Bitrate wird dabei verworfen. Eine gut gemachte 1080p-H.264-Datei gibt der Neukodierung eine saubere Quelle bei einem Bruchteil von Größe und Uploadzeit.",
        },
        {
          q: "Welche Zielgröße passt zu einem 60-Sekunden-Clip?",
          a: "Etwa 60–100 MB, das sind rund 8–13 Mbps bei 1080p: angenehme Qualität bei schnellem Upload. Die 512-MB-Grenze erlaubt weit mehr, aber sie auszufüllen bringt nach der X-Neukodierung nichts.",
        },
      ],
    },
    'compress-video-for-tiktok-iphone': {
      "badge": "Social Upload • TikTok",
      "shortTitle": "TikTok-Video ohne Unschärfe",
      "title": "iPhone-Video für TikTok ohne Unschärfe komprimieren",
      "excerpt": "TikTok kodiert jeden Upload neu. Exportiere in ShrinkKit 1080×1920 H.264 SDR mit etwa 8–10 Mbps und aktiviere HD-Uploads.",
      "steps": [
        {
          "title": "Vom Original aus, in 1080×1920",
          "body": "Nutze das Kamera-Original, keine aus einer anderen App heruntergeladene Kopie – diese Datei wurde schon einmal komprimiert, und TikTok komprimiert sie erneut. Hochkant 1080×1920 (9:16) füllt den Feed; 4K-Uploads geben der Neukodierung von TikTok meist nur mehr Pixel zum Wegwerfen."
        },
        {
          "title": "Zielgröße aus der Dauer ableiten",
          "body": "Ein praktischer Start sind etwa 8–10 Mbps bei 1080p/30fps, also rund 1–1,25 MB pro Sekunde: etwa 30–38 MB für 30 Sekunden, 60–75 MB für eine Minute. Setze das in ShrinkKit als eigene MB-Zielgröße und exportiere H.264 in SDR, damit du das HDR-Tonemapping machst statt die Plattform raten zu lassen."
        },
        {
          "title": "Geteilte Vorschau an Gesichtern, Text und Bewegung prüfen",
          "body": "Ziehe die 3-Sekunden-Vorschau über die schwierigsten Bilder: Gesichter, Text im Bild, schnelle Schwenks, Konfetti oder Wasser. Zerfallen sie in Blöcke, erhöhe die MB-Zielgröße – Auflösung zurückzuholen behebt ein Bitratenproblem selten."
        },
        {
          "title": "Hochqualitäts-Uploads aktivieren, dann posten",
          "body": "Öffne auf TikToks Post-Bildschirm Weitere Optionen und aktiviere Hochqualitäts-Uploads erlauben (manche Versionen nennen es Upload HD; der Name wandert mit Updates). Entferne den Standort, wenn der Ort nicht das Thema ist, und behalte das Original, bis der Post online ist und korrekt abspielt."
        }
      ],
      "checklist": [
        "Nach TikToks Neukodierung schlägt 1080×1920 H.264 SDR einen 4K-HDR-Upload.",
        "Plane bei 30fps etwa 1–1,25 MB pro Sekunde ein; schnelle Bewegung braucht mehr.",
        "Poste nie eine heruntergeladene Kopie erneut, solange das Original existiert."
      ],
      "faqs": [
        {
          "q": "Warum wirkt mein TikTok nach dem Posten unscharf?",
          "a": "TikTok kodiert jeden Upload in eigene Wiedergabeversionen neu, etwas Weichheit ist normal. Deutliche Unschärfe kommt meist von deaktivierten Hochqualitäts-Uploads, zu wenig Bitrate für die Bewegung oder einer Kopie, die eine andere Plattform schon komprimiert hat."
        },
        {
          "q": "Bringt ein 4K-Upload bessere Qualität auf TikTok?",
          "a": "Selten, und der Upload dauert weit länger. Die meisten sehen 1080p, und TikTok verkleinert die Datei mit eigenem Encoder. Eine saubere 1080×1920-H.264-Datei lässt dich diese Verkleinerung und die Bitrate selbst steuern."
        },
        {
          "q": "Sind 8–10 Mbps eine offizielle TikTok-Vorgabe?",
          "a": "Nein. TikTok veröffentlicht keine vollständige Spezifikation für normale Uploads; 8–10 Mbps bei 1080p/30fps ist ein praktischer Bereich, geprüft am 2026-12-27, keine offizielle Zahl. Beurteile deinen Clip in der Vorschau und erhöhe das Ziel, wenn Text oder Bewegung zerfällt."
        }
      ]
    },
    'compress-video-for-telegram-iphone': {
      "badge": "Messaging • Telegram",
      "shortTitle": "Telegram-Video ohne Blur",
      "title": "iPhone-Video per Telegram ohne Kompression senden",
      "excerpt": "Telegram kodiert Medien-Videos neu. In ShrinkKit komprimieren, als Datei senden: kommt unverändert an, bis 2 GB gratis, 4 GB mit Premium.",
      "steps": [
            {
                  "title": "Die zwei Sendewege bei Telegram kennen",
                  "body": "Als Medium aus der Galerie spielt das Video im Chat, aber Telegram kodiert es mit eigener Auflösung und Bitrate neu. Als Datei kommen die Bytes unverändert an, bis 2 GB pro Datei gratis oder 4 GB mit Premium (geprüft am 2026-12-29) – dafür lädt der Empfänger es vor dem Ansehen herunter."
            },
            {
                  "title": "Einmal komprimieren, auf deine Zielgröße",
                  "body": "Ein 4K-Original als Datei behält jedes Pixel und jedes Megabyte. Setze vorher in ShrinkKit ein eigenes MB-Ziel – etwa 100–200 MB für ein paar Minuten 1080p –, exportiere H.264 in SDR und prüfe Gesichter und Text in der 3-Sekunden-Split-Vorschau."
            },
            {
                  "title": "Als Datei anhängen, nicht als Medium",
                  "body": "Tippe im Chat auf Anhängen und wähle Datei (manche Versionen: Als Datei senden), dann den komprimierten Clip. Prüfe, ob die angezeigte Größe deinem Export entspricht; ist sie kleiner, war es der Medienweg."
            },
            {
                  "title": "Standort vor Gruppen- oder Kanalposts entfernen",
                  "body": "Eine unveränderte Datei behält auch ihre Metadaten. Aktiviere in ShrinkKit „Standort beim Teilen entfernen“, bevor du in eine öffentliche Gruppe oder einen Kanal postest, und behalte das Original, bis die Wiedergabe bestätigt ist."
            }
      ],
      "checklist": [
            "Medium = Wiedergabe im Chat, Telegram kodiert neu. Datei = unverändert, erst herunterladen.",
            "Gratis-Limit 2 GB pro Datei, Premium 4 GB. Begrenzt ist die Größe, nicht die Dauer.",
            "Erst auf dein MB-Ziel komprimieren, damit „unverändert“ nicht „riesig“ heißt."
      ],
      "faqs": [
            {
                  "q": "Warum wirkt mein Telegram-Video unscharf?",
                  "a": "Weil es als Medium gesendet und von Telegram neu kodiert wurde. Als Datei erhält der Empfänger genau das Gesendete, bis 2 GB gratis oder 4 GB mit Premium. Seite geprüft am 2026-12-29."
            },
            {
                  "q": "Bleiben HDR und 4K beim Dateiversand erhalten?",
                  "a": "Ja, die Datei wird unverändert übertragen, Auflösung und HDR bleiben. Zum breiten Teilen ist H.264 SDR trotzdem sicherer: läuft nach dem Download überall, während HDR auf älteren Bildschirmen ausgewaschen wirken kann."
            },
            {
                  "q": "Mein Video ist über 2 GB groß. Was tun?",
                  "a": "Mit eigenem MB-Ziel in ShrinkKit unter das Limit komprimieren, in Teile splitten oder das 4-GB-Limit von Premium nutzen. Bitrate senken erhält Text meist besser als Auflösung senken."
            }
      ]
},
  },
  fr: {
    'compress-4k-iphone-video': {
      badge: 'Compression vidéo • 4K',
      shortTitle: 'Compresser une vidéo 4K iPhone',
      title: 'Compresser une vidéo 4K sur iPhone sans perte',
      excerpt: 'Réduisez vos enregistrements 4K/60 i/s de l\'iPhone de 70 à 85 % grâce au HEVC de VideoToolbox, en gardant netteté, date d\'origine, GPS et albums.',
    },
    'discord-10mb-video-compression': {
      "badge": "Limite sociale • Discord",
      "shortTitle": "Vidéo Discord de 20 Mo",
      "title": "Compresser une vidéo pour Discord sous les 20 Mo",
      "excerpt": "La limite gratuite Discord est passée de 10 Mo à 20 Mo en août 2026. Fixez une cible de 19 Mo dans ShrinkKit et envoyez via Partager.",
      "steps": [
        {
          "title": "Connaissez d'abord votre vraie limite",
          "body": "Depuis août 2026, la limite gratuite est de 20 Mo par fichier, contre 10 Mo avant (vérifié le 2026-12-27). Nitro Basic permet 50 Mo et Nitro jusqu'à 1 Go ; un serveur Boost niveau 2 donne 50 Mo à tous et le niveau 3, 100 Mo, dans ce serveur seulement. Discord dit expérimenter les limites : si votre app affiche un autre chiffre, c'est elle qui a raison."
        },
        {
          "title": "Fixez dans ShrinkKit une cible d'environ 19 Mo",
          "body": "Ouvrez la vidéo dans ShrinkKit ou via le menu Partager iOS et fixez une cible Mo personnalisée juste sous votre limite, environ 19 Mo en compte gratuit. Un ancien préréglage 10 Mo passe toujours, mais il ne dépense que la moitié de votre budget et paraît plus doux sans raison."
        },
        {
          "title": "Exportez en H.264 SDR et retirez la localisation en public",
          "body": "Le H.264 SDR se lit proprement sur les anciens PC Windows et les navigateurs. Activez Retirer la localisation au partage avant de publier dans un lieu public."
        },
        {
          "title": "Envoyez le fichier déjà sous la limite",
          "body": "Depuis août 2026, Discord vérifie la taille avant compression, sur mobile aussi : le fichier sur votre téléphone doit donc déjà être sous la limite. Exportez depuis ShrinkKit et partagez directement vers Discord."
        }
      ],
      "checklist": [
        "Visez environ 19 Mo, pas exactement 20 Mo, pour que l'arrondi ne vous rejette pas.",
        "La limite est par fichier, pas par message : deux clips de 19 Mo peuvent partir ensemble.",
        "La marge d'un serveur Boost ne vaut que dans ce serveur."
      ],
      "faqs": [
        {
          "q": "La limite gratuite Discord est-elle 10, 20 ou 25 Mo ?",
          "a": "20 Mo depuis août 2026. Les 10 Mo étaient la limite gratuite jusque-là et les 25 Mo appartiennent à une période antérieure ; les deux traînent encore dans de vieux guides. Cette page a été revérifiée le 2026-12-27."
        },
        {
          "q": "Pourquoi ma vidéo de 20,4 Mo a-t-elle été rejetée ?",
          "a": "La limite s'applique au fichier tel qu'il est sur votre appareil, avant toute compression que Discord pourrait faire. Visez environ 1 Mo en dessous et l'envoi passe de façon fiable."
        },
        {
          "q": "Puis-je compresser depuis Photos d'Apple ?",
          "a": "Oui. Utilisez l'extension de partage ShrinkKit directement depuis Photos ou Fichiers, fixez-y la cible personnalisée et partagez le résultat vers Discord."
        }
      ]
    },
    'email-25mb-video-compression': {
      badge: 'Limite e-mail • 25 Mo',
      shortTitle: 'E-mail et Gmail 25 Mo',
      title: 'Compresser une vidéo pour l\'e-mail à 25 Mo',
      excerpt: 'La plupart des messageries limitent les pièces jointes à 25 Mo. Réduisez vos vidéos iPhone à une taille exacte en Mo, avec un H.264 qui passe partout.',
    },
    'whatsapp-imessage-video-compression': {
      "badge": "Messagerie • WhatsApp",
      "shortTitle": "Compresser pour WhatsApp",
      "title": "Compresser une vidéo iPhone pour WhatsApp et iMessage",
      "excerpt": "WhatsApp limite la discussion à 64 Mo (100 Mo rapide), réencode en 720p/480p. Précompressez dans ShrinkKit ou envoyez en document jusqu'à 2 Go.",
      "steps": [
            {
                  "title": "Connaître d'abord les vraies limites WhatsApp",
                  "body": "L'aide WhatsApp fixe la vidéo de discussion à 64 Mo sur toutes les plateformes, ou 100 Mo jusqu'à 720p en connexion rapide et 64 Mo en 480p en connexion lente (vérifié le 2026-12-29). L'ancien chiffre de 16 Mo est dépassé. La vidéo de statut dure au plus 90 secondes."
            },
            {
                  "title": "Précompresser à environ 60 Mo, 720p H.264 SDR",
                  "body": "Fixez dans ShrinkKit un objectif personnalisé juste sous 64 Mo pour passer même en connexion lente, exportez en 720p H.264 et convertissez le HDR en SDR pour éviter l'aspect délavé sur Android. Vérifiez visages et texte dans l'aperçu partagé de 3 secondes."
            },
            {
                  "title": "Ou envoyer en document pour la pleine qualité",
                  "body": "Joindre, puis Document, puis choisissez la vidéo : WhatsApp l'envoie intacte, jusqu'à 2 Go. Le destinataire la télécharge avant de la regarder : document pour les originaux importants, environ 60 Mo pour le quotidien. Le même fichier part aussi plus vite par iMessage en données mobiles."
            }
      ],
      "checklist": [
            "Vidéo de discussion : limite 64 Mo, 100 Mo en connexion rapide ; HD veut dire 720p.",
            "Voie document : jusqu'à 2 Go, aucun réencodage, téléchargement d'abord.",
            "Le mappage tonal SDR évite le Dolby Vision délavé sur Android."
      ],
      "faqs": [
            {
                  "q": "La limite WhatsApp est-elle 16 Mo, 64 Mo ou 100 Mo ?",
                  "a": "64 Mo pour la vidéo de discussion sur toutes les plateformes, jusqu'à 100 Mo en 720p en connexion rapide, selon l'aide WhatsApp vérifiée le 2026-12-29. 16 Mo était l'ancienne limite."
            },
            {
                  "q": "Comment envoyer une vidéo HD sur WhatsApp ?",
                  "a": "Touchez l'icône qualité avant l'envoi et choisissez HD, ou définissez-la par défaut dans Réglages, Stockage et données, Qualité d'envoi des médias. HD chez WhatsApp veut dire 720p, standard 480p, et la connexion joue encore."
            },
            {
                  "q": "Pourquoi la vidéo iPhone paraît-elle délavée sur WhatsApp ?",
                  "a": "Certaines apps retirent les métadonnées HDR 10 bits sans mappage tonal. La conversion HDR vers SDR de ShrinkKit garde peau et hautes lumières naturelles, et l'envoi en document évite tout réencodage."
            }
      ]
},
    'preserve-hdr-dolby-vision-video': {
      badge: 'Couleur et HDR • 10 bits',
      shortTitle: 'Préserver le HDR 10 bits',
      title: 'Préserver HDR et Dolby Vision en compressant',
      excerpt: 'Ne laissez plus vos vidéos compressées virer au gris ou au violet : préservation native du HDR 10 bits ou conversion tonale HDR vers SDR précise.',
    },
    'hevc-vs-h264-iphone': {
      badge: 'Codecs • HEVC vs H.264',
      shortTitle: 'HEVC ou H.264 sur iPhone',
      title: 'HEVC (H.265) ou H.264 sur iPhone : que choisir ?',
      excerpt: 'Le HEVC réduit les fichiers de 40 à 50 % à qualité égale ; le H.264, lui, se lit sur pratiquement tous les écrans et navigateurs, même anciens.',
    },
    'keep-video-metadata-gps-albums': {
      badge: 'Métadonnées • Albums',
      shortTitle: 'Garder date, GPS et albums',
      title: 'Garder date, GPS et albums en compressant',
      excerpt: 'La plupart des compresseurs réinitialisent la date et perdent GPS et albums. ShrinkKit conserve date, position, favoris et albums automatiquement.',
    },
    'free-up-iphone-storage-without-icloud': {
      badge: 'Stockage iPhone • Gain de place',
      shortTitle: 'Libérer de l\'espace sans iCloud+',
      title: 'Libérer de l\'espace iPhone sans iCloud+',
      excerpt: 'Plutôt que de payer iCloud+ : compressez vos vidéos 4K par lots, allégez les Live Photos et nettoyez les rafales en local. Des dizaines de Go récupérés.',
    },
    'shrink-live-photos-iphone': {
      badge: 'Live Photos • Nettoyage',
      shortTitle: 'Alléger les Live Photos',
      title: 'Alléger vos Live Photos et gagner des gigas',
      excerpt: 'Chaque Live Photo cache une vidéo MOV de 3 secondes à côté de l\'image fixe. Convertissez les superflues en photos fixes nettes, favorites intactes.',
    },
    'clean-similar-duplicate-photos-iphone': {
      badge: 'Nettoyage photo • Vision',
      shortTitle: 'Nettoyer photos similaires et doublons',
      title: 'Nettoyer les photos similaires sur iPhone',
      excerpt: 'Rafales et quasi-doublons dévorent vos gigas en silence. ShrinkKit les regroupe sur l\'appareil avec Apple Vision et recommande la meilleure prise.',
    },
    'batch-compress-photos-heic-jpg': {
      badge: 'Compression photo • HEIC/JPG',
      shortTitle: 'Compresser les photos par lots',
      title: 'Compresser des photos par lots (HEIC et JPG)',
      excerpt: 'Réduisez vos ProRAW 48 Mpx, RAW de reflex ou gros JPEG en fichiers HEIC ou JPG nets, par lots — avec conversion tonale SDR correcte et EXIF complet.',
    },
    'video-to-gif-extract-audio-iphone': {
      badge: 'Outils • GIF et audio',
      shortTitle: 'Vidéo en GIF et audio',
      title: 'Transformer une vidéo en GIF ou en audio',
      excerpt: 'Transformez de courts clips en GIF à partager ou extrayez des pistes audio M4A/AAC propres de cours et de musique — sans convertisseur web ni attente d\'envoi.',
    },
    'compress-without-full-photo-access': {
      badge: 'Confidentialité • Zéro autorisation',
      shortTitle: 'Compresser sans accès complet',
      title: 'Compresser sans accès complet à Photos',
      excerpt: 'Sans donner l\'accès complet à votre photothèque : ShrinkKit fonctionne avec le sélecteur privé PhotosPicker d\'Apple et celui de Fichiers / iCloud Drive.',
    },
    'split-preview-anti-bloat-compression': {
      badge: 'Qualité • Aperçu et garde-fous',
      shortTitle: 'Aperçu partagé 3 s et garde-fous',
      title: 'Aperçu partagé de 3 secondes anti-gonflement',
      excerpt: 'Ne perdez plus 5 minutes à encoder pour un résultat flou ou plus gros : prévisualisez 3 secondes côte à côte, les clips déjà optimaux sont sautés.',
    },
    'offline-vs-cloud-video-compression': {
      badge: 'Comparatif • Confidentialité',
      shortTitle: 'Hors ligne ou cloud',
      title: 'Pourquoi la compression hors ligne bat le cloud',
      excerpt: 'Envoyer une vidéo 4K de 2 Go à un compresseur web est lent, mange vos données et confie vos images privées à un tiers. L\'appareil fait mieux.',
    },
    "compress-video-instagram-reels-iphone": {
      badge: "Limite sociale • Instagram",
      shortTitle: "Vidéo Reels Instagram",
      title: "Vidéo iPhone pour Reels Instagram sans flou",
      excerpt: "Instagram réencode chaque Reel : téléversez un fichier propre en 1080×1920 à taille raisonnable plutôt que l’original 4K. Compressez d’abord sur iPhone.",
      steps: [
        {
          title: "Coupez et cadrez en vertical d’abord",
          body: "Montez le clip à sa durée finale en 9:16 avant de compresser. Instagram recommande 1080×1920 pour les Reels (au moins 720 pixels de large) ; la compression ne corrige ni un mauvais cadrage ni des secondes mortes au début.",
        },
        {
          title: "Choisissez le clip dans ShrinkKit et fixez une taille cible",
          body: "Prenez un préréglage ou une cible personnalisée en Mo. Pour du 1080×1920, comptez environ 1 à 1,5 Mo par seconde, soit 60 à 90 Mo pour un Reel de 60 secondes : bien moins que l’original 4K, et assez pour le réencodage.",
        },
        {
          title: "Vérifiez l’aperçu divisé ; SDR si le HDR paraît délavé",
          body: "Faites glisser le rideau d’aperçu sur les visages et le texte à l’écran avant de valider. Sur les clips HDR, conservez le HDR ou exportez en SDR pour la compatibilité si les couleurs virent au gris ou au violet.",
        },
        {
          title: "Enregistrez une copie, retirez la localisation, qualité maximale",
          body: "Retirez la localisation avant de partager et gardez l’original jusqu’à la publication. Dans les réglages de qualité des médias d’Instagram, activez le téléversement en qualité maximale et passez par le Wi-Fi pour éviter une baisse de qualité sur une connexion faible.",
        },
      ],
      checklist: [
        "Gardez la cadence filmée (30 ou 60 i/s) ; n’agrandissez pas un clip 720p en 1080×1920.",
        "Ne recompressez jamais une copie retéléchargée d’Instagram : la double compression rend les Reels pâteux.",
        "Gardez l’original jusqu’à la publication du Reel et sa vérification sur un second appareil.",
      ],
      faqs: [
        {
          q: "Pourquoi mon Reel est-il flou après le téléversement ?",
          a: "Instagram réencode chaque téléversement. Le flou vient le plus souvent d’un fichier déjà compressé une fois, d’une image sous 720 pixels ou du téléversement en qualité maximale désactivé. Donnez-lui une source propre en 1080×1920 à environ 1 à 1,5 Mo par seconde.",
        },
        {
          q: "Si Instagram recompresse de toute façon, pourquoi compresser avant ?",
          a: "Vous maîtrisez le compromis : un fichier bien dimensionné se téléverse plus vite, échoue moins en données mobiles, et vous vérifiez visages et texte dans l’aperçu divisé avant que quoi que ce soit quitte le téléphone.",
        },
        {
          q: "HDR ou SDR à téléverser ?",
          a: "Si le HDR paraît délavé dans l’aperçu, exportez en SDR. Si les couleurs tiennent, conserver le HDR garde la gamme étendue sur les écrans compatibles.",
        },
      ],
    },
    "compress-video-under-100mb-iphone": {
      badge: "Limite d'envoi • 100 MB",
      shortTitle: "Vidéo sous 100 MB",
      title: "Compresser une vidéo sous 100 MB sur iPhone",
      excerpt: "Visez 92–95 MB, pas 100 pile : définissez cette taille dans ShrinkKit, choisissez la résolution selon la durée (1080p jusqu'à 3 minutes, 720p ensuite).",
      steps: [
        {
          title: "Regardez d'abord la durée",
          body: "100 MB, c'est un budget de débit, et la durée décide de tout : avec une cible de 95 MB, 1 minute reçoit environ 12,7 Mbps (amplement assez pour du 1080p net), 3 minutes environ 4,2 Mbps, 5 minutes environ 2,5 Mbps et 10 minutes seulement 1,3 Mbps environ. Coupez d'abord les secondes mortes : chaque seconde retirée améliore la qualité du reste.",
        },
        {
          title: "Définissez une cible de 92–95 MB dans ShrinkKit",
          body: "Choisissez la vidéo et saisissez une cible personnalisée de 92–95 MB au lieu de 100 pile. Les portails comptent les mégaoctets différemment et le conteneur ajoute un peu ; cette marge évite le refus à 100,4 MB. ShrinkKit calcule le débit pour vous, sans calculatrice.",
        },
        {
          title: "Adaptez la résolution au budget",
          body: "Jusqu'à environ 2–3 minutes, le 1080p HEVC reste net. Entre 3 et 5 minutes, le 1080p convient aux plans parlés ou aux captures d'écran, mais les mouvements rapides sont plus propres en 720p. Au-delà de 5 minutes, choisissez le 720p : un 720p propre bat toujours un 1080p pixelisé et affamé en débit.",
        },
        {
          title: "Vérifiez dans l'aperçu partagé, puis envoyez la copie",
          body: "Faites glisser le séparateur de l'aperçu sur les visages et le texte à l'écran avant de valider. Enregistrez la copie compressée, retirez la localisation si le fichier va sur un portail ou un formulaire, et gardez l'original jusqu'à confirmation de l'envoi.",
        },
      ],
      checklist: [
        "Cible de 92–95 MB, jamais 100 pile : la marge absorbe les différences de comptage.",
        "D'abord couper, ensuite compresser : les clips courts reçoivent plus de débit par seconde.",
        "Clip long et mouvements rapides = 720p ; ne forcez pas le 1080p avec 1,3 Mbps.",
      ],
      faqs: [
        {
          q: "Pourquoi mon fichier de exactement 100 MB a-t-il été refusé ?",
          a: "Certains portails comptent 1 MB comme 1 000 000 d'octets, d'autres comme 1 048 576, et le conteneur ajoute son poids au flux vidéo. Viser 92–95 MB passe les deux modes de comptage avec de la marge.",
        },
        {
          q: "Quelle durée de vidéo tient bien dans 100 MB ?",
          a: "Environ 2–3 minutes en 1080p net, autour de 5 minutes en bon 720p (ou 1080p acceptable pour les scènes calmes) et 10 minutes uniquement en 720p avec un adoucissement visible en mouvement. Le calcul est fixe : répartir 95 MB sur plus de secondes laisse moins de bits par seconde.",
        },
        {
          q: "Faut-il d'abord baisser la résolution ou les images par seconde ?",
          a: "La résolution. Passer de 1080p à 720p libère bien plus de débit que passer de 60 à 30 i/s, et la pixellisation se remarque avant la cadence. Gardez la cadence d'origine, sauf pour les captures d'écran.",
        },
      ],
    },
    "compress-iphone-screen-recording": {
      badge: "Enregistrement d’écran • iPhone",
      shortTitle: "Enregistrement d’écran",
      title: "Enregistrement d'écran iPhone sans texte flou",
      excerpt: "Les enregistrements d'écran rétrécissent bien car presque rien ne bouge, mais le petit texte devient flou d'abord. Gardez le 1080p, taille cible dans ShrinkKit.",
      steps: [
        {
          title: "Coupez les pauses avant de compresser",
          body: "Les enregistrements accumulent du temps mort : l’app qui charge, les pauses de réflexion, la notification balayée. Recoupez d’abord le début et la fin dans Photos. Chaque minute coupée est une minute qui n’a besoin d’aucun débit, et un clip plus court reçoit aussi plus de bits par seconde à taille cible égale.",
        },
        {
          title: "Choisissez l’enregistrement dans ShrinkKit et fixez une taille cible",
          body: "Choisissez un préréglage ou une cible personnalisée en Mo. En budget, un écran en 1080p reste en général lisible avec environ 15–30 Mo par minute (environ 2–4 Mbps), car les écrans statiques se compressent bien mieux que la vidéo de caméra. Un tutoriel de 5 minutes tient ainsi dans environ 75–150 Mo en 1080p, ou 40–75 Mo en 720p.",
        },
        {
          title: "Protégez le texte : résolution d’abord, aperçu sur les petits caractères",
          body: "Contrairement à la vidéo de caméra, un enregistrement d’écran vit ou meurt par son plus petit texte : menus, code, bulles de discussion. Gardez le 1080p si le spectateur doit lire, et ne descendez en 720p que pour les guides à gros boutons. Faites glisser le séparateur de l’aperçu sur le plus petit texte ; s’il tremble ou se casse, augmentez la taille cible au lieu de baisser la résolution.",
        },
        {
          title: "Enregistrez une copie et vérifiez-la en pleine taille",
          body: "Exportez la copie compressée, ouvrez-la et zoomez sur une image dense en texte avant de la partager. Retirez la localisation si l’enregistrement part dans un ticket d’assistance ou une publication publique, et gardez l’original jusqu’à ce que le destinataire confirme qu’il peut le lire.",
        },
      ],
      checklist: [
        "Coupez les pauses d’abord : les secondes mortes coûtent le même débit que les utiles.",
        "Enregistrement riche en texte égale 1080p ; 720p seulement si rien de petit ne doit être lu.",
        "Jugez l’aperçu sur le plus petit texte, pas sur l’écran d’accueil.",
      ],
      faqs: [
        {
          q: "Pourquoi mon enregistrement d’écran iPhone est-il si gros ?",
          a: "iOS enregistre tout l’écran avec un débit généreux pour que le défilement rapide reste fluide, même si presque aucune image ne change. C’est exactement cette marge que la compression récupère : les écrans statiques demandent bien moins de bits par seconde qu’une vidéo de caméra de même durée.",
        },
        {
          q: "1080p ou 720p pour un enregistrement d’écran ?",
          a: "1080p dès que le spectateur doit lire des menus, du code ou des messages : le petit texte est là où le 720p casse en premier. Le 720p suffit pour les guides à gros boutons et les clips de jeu où rien de petit ne doit rester lisible, et il divise le fichier environ par deux.",
        },
        {
          q: "Jusqu’où peut descendre un enregistrement de 5 minutes ?",
          a: "Avec un budget lisible en 1080p d’environ 15–30 Mo par minute, environ 75–150 Mo. En 720p, environ 40–75 Mo. Les diapositives ou écrans de réglages presque statiques sont en bas de la fourchette ; le défilement rapide et la vidéo dans la vidéo poussent vers le haut.",
        },
      ],
    },
    "compress-video-for-x-twitter": {
      badge: "Limite sociale • X",
      shortTitle: "Vidéo X 512 Mo",
      title: "Compresser une vidéo iPhone pour X sous 512 Mo",
      excerpt: "X gratuit limite la vidéo à 140 secondes et 512 Mo. Coupez à 2:20, fixez une cible 1080p H.264 dans ShrinkKit et publiez sans refus.",
      steps: [
        {
          title: "Coupez d'abord à 2:20 maximum",
          body: "Sur un compte X gratuit, deux limites s'appliquent à la fois : 140 secondes (2 minutes 20) et 512 Mo. Compresser réduit les octets, pas la durée : un clip de 3 minutes est refusé quelle que soit la taille du fichier. Coupez-le d'abord dans Photos ou divisez-le en parties de moins de 2:20.",
        },
        {
          title: "Fixez dans ShrinkKit une taille cible sous 512 Mo",
          body: "Choisissez le clip dans ShrinkKit et fixez une cible en Mo — environ 480 Mo au maximum, pour que l'arrondi ne vous fasse jamais dépasser la limite. Rarement besoin d'autant : 140 secondes en 150 Mo donnent encore environ 8,6 Mbps, largement assez pour du 1080p, avec un envoi bien plus rapide. Le coupable habituel est le 4K/60, estimé par Apple à environ 400 Mo par minute : un clip complet de 2:20 approche 930 Mo.",
        },
        {
          title: "Exportez en 1080p H.264 SDR et vérifiez l'aperçu partagé",
          body: "X réencode chaque vidéo envoyée pour la lecture : envoyer du 4K nourrit surtout un réencodage qui jette ces bits. Un fichier 1080p H.264 SDR propre donne une meilleure source à cet encodeur et évite le HDR délavé. Faites glisser le séparateur de l'aperçu sur les visages, le texte et les mouvements rapides ; si cela tient, la publication tiendra.",
        },
        {
          title: "Retirez la localisation, publiez, gardez l'original",
          body: "Une publication X est publique : retirez les métadonnées de localisation avant de partager, sauf si le lieu est le sujet. Gardez le clip original jusqu'à ce que la publication soit en ligne et lise correctement, puis décidez si le master 4K mérite sa place.",
        },
      ],
      checklist: [
        "La durée d'abord (≤2:20 en gratuit), la taille ensuite (≤512 Mo, cible ~480 Mo ou moins).",
        "Après le réencodage de X, le 1080p H.264 SDR bat un envoi 4K HEVC HDR.",
        "Une cible de 120–200 Mo s'envoie plus vite et laisse au 1080p un débit ample.",
      ],
      faqs: [
        {
          q: "Pourquoi X a-t-il refusé ma vidéo iPhone de 2 minutes ?",
          a: "La durée convenait, pas la taille. En 4K/60, un iPhone enregistre environ 400 Mo par minute selon l'estimation d'Apple : 2 minutes font donc environ 800 Mo, bien au-delà de la limite de 512 Mo des comptes gratuits. Compressez sous la limite et la publication passe.",
        },
        {
          q: "Envoyer en 4K améliore-t-il la qualité sur X ?",
          a: "Rarement. X réencode chaque envoi pour la lecture, et l'essentiel du débit 4K supplémentaire est jeté à cette étape. Un bon fichier 1080p H.264 donne une source propre au réencodage pour une fraction de la taille et du temps d'envoi.",
        },
        {
          q: "Quelle taille cible pour un clip de 60 secondes ?",
          a: "Environ 60–100 Mo, soit à peu près 8–13 Mbps en 1080p : qualité confortable et envoi rapide. La limite de 512 Mo permet bien plus, mais la remplir n'apporte rien une fois que X a réencodé la vidéo.",
        },
      ],
    },
    'compress-video-for-tiktok-iphone': {
      "badge": "Envoi social • TikTok",
      "shortTitle": "Vidéo TikTok sans flou",
      "title": "Compresser une vidéo iPhone pour TikTok sans flou",
      "excerpt": "TikTok réencode chaque envoi. Exportez dans ShrinkKit en 1080×1920 H.264 SDR, environ 8–10 Mbps, et activez les envois HD.",
      "steps": [
        {
          "title": "Partez de l'original, en 1080×1920",
          "body": "Utilisez l'original de l'appareil photo, pas une copie téléchargée d'une autre app : ce fichier a déjà été compressé une fois et TikTok le compressera encore. Le vertical 1080×1920 (9:16) remplit le fil ; envoyer du 4K donne surtout au réencodage de TikTok plus de pixels à jeter."
        },
        {
          "title": "Fixez la taille cible selon la durée",
          "body": "Un point de départ pratique : environ 8–10 Mbps en 1080p/30 i/s, soit à peu près 1–1,25 Mo par seconde, environ 30–38 Mo pour 30 secondes et 60–75 Mo pour une minute. Mettez ce chiffre en cible Mo personnalisée dans ShrinkKit et exportez en H.264 SDR, pour faire vous-même la conversion tonale HDR au lieu de laisser la plateforme deviner."
        },
        {
          "title": "Jugez l'aperçu partagé sur visages, texte et mouvement",
          "body": "Faites glisser l'aperçu partagé de 3 secondes sur les images les plus difficiles : visages, texte à l'écran, panoramiques rapides, confettis ou eau. Si elles se brisent en blocs, augmentez la cible en Mo ; remettre de la résolution règle rarement un problème de débit."
        },
        {
          "title": "Activez les envois haute qualité, puis publiez",
          "body": "Sur l'écran de publication TikTok, ouvrez Plus d'options et activez Autoriser les envois haute qualité (certaines versions disent Upload HD ; le nom change selon les mises à jour). Retirez la localisation si le lieu n'est pas le sujet et gardez l'original jusqu'à ce que la publication soit en ligne et lise correctement."
        }
      ],
      "checklist": [
        "Après le réencodage TikTok, le 1080×1920 H.264 SDR bat un envoi 4K HDR.",
        "Comptez environ 1–1,25 Mo par seconde à 30 i/s ; le mouvement rapide peut demander plus.",
        "Ne republiez jamais une copie téléchargée si l'original existe encore."
      ],
      "faqs": [
        {
          "q": "Pourquoi mon TikTok est-il flou après publication ?",
          "a": "TikTok réencode chaque envoi dans ses propres versions de lecture, un léger adoucissement est donc normal. Le flou net vient le plus souvent des envois haute qualité désactivés, d'un débit trop faible pour le mouvement ou d'une copie déjà compressée par une autre plateforme."
        },
        {
          "q": "Envoyer en 4K améliore-t-il la qualité sur TikTok ?",
          "a": "Rarement, et l'envoi est bien plus lent. La plupart des spectateurs regardent en 1080p et TikTok réduit le fichier avec son propre encodeur. Un fichier 1080×1920 H.264 propre vous laisse contrôler cette réduction et le débit."
        },
        {
          "q": "8–10 Mbps est-il une exigence officielle de TikTok ?",
          "a": "Non. TikTok ne publie pas de spécification complète pour les envois ordinaires : 8–10 Mbps en 1080p/30 i/s est une fourchette pratique, vérifiée le 2026-12-27, pas un chiffre officiel. Jugez votre clip dans l'aperçu et augmentez la cible si le texte ou le mouvement se brise."
        }
      ]
    },
    'compress-video-for-telegram-iphone': {
      "badge": "Messagerie • Telegram",
      "shortTitle": "Vidéo Telegram sans flou",
      "title": "Envoyer une vidéo iPhone sur Telegram sans compression",
      "excerpt": "Telegram réencode les vidéos en média. Compressez dans ShrinkKit, envoyez en fichier : intacte à l'arrivée, jusqu'à 2 Go gratuit, 4 Go Premium.",
      "steps": [
            {
                  "title": "Connaître les deux envois Telegram",
                  "body": "En média depuis la galerie, la vidéo se lit dans la discussion mais Telegram la réencode à la résolution et au débit de son choix. En fichier, les octets arrivent intacts, jusqu'à 2 Go par fichier en gratuit ou 4 Go avec Premium (vérifié le 2026-12-29) ; en échange, le destinataire la télécharge avant de la regarder."
            },
            {
                  "title": "Compresser une fois, à la taille choisie",
                  "body": "Un original 4K envoyé en fichier garde chaque pixel et chaque mégaoctet. Fixez d'abord un objectif Mo personnalisé dans ShrinkKit — par exemple environ 100–200 Mo pour quelques minutes de 1080p —, exportez en H.264 SDR et vérifiez visages et texte dans l'aperçu partagé de 3 secondes."
            },
            {
                  "title": "Joindre en fichier, pas en média",
                  "body": "Dans la discussion, touchez Joindre et choisissez Fichier (certaines versions : Envoyer en fichier), puis le clip compressé. Vérifiez que la taille affichée correspond à votre export ; si elle a diminué, vous avez pris la voie média."
            },
            {
                  "title": "Retirer la localisation avant groupe ou canal",
                  "body": "Un fichier intact garde aussi ses métadonnées. Activez Retirer la localisation au partage dans ShrinkKit avant de publier dans un groupe ou canal public, et gardez l'original jusqu'à confirmation de lecture."
            }
      ],
      "checklist": [
            "Média = lecture dans la discussion, Telegram réencode. Fichier = intact, téléchargement d'abord.",
            "Limite gratuite : 2 Go par fichier ; Premium : 4 Go. C'est la taille qui est limitée, pas la durée.",
            "Compressez d'abord à votre objectif Mo pour qu'« intact » ne veuille pas dire « énorme »."
      ],
      "faqs": [
            {
                  "q": "Pourquoi ma vidéo Telegram est-elle floue ?",
                  "a": "Parce qu'elle a été envoyée en média et Telegram l'a réencodée. En fichier, le destinataire reçoit exactement ce que vous avez envoyé, jusqu'à 2 Go en gratuit ou 4 Go avec Premium. Page vérifiée le 2026-12-29."
            },
            {
                  "q": "L'envoi en fichier garde-t-il HDR et 4K ?",
                  "a": "Oui, le fichier est transmis intact, résolution et HDR sont conservés. Pour un large partage, le H.264 SDR reste plus sûr : il se lit partout après téléchargement, alors que le HDR peut paraître délavé sur les anciens écrans."
            },
            {
                  "q": "Ma vidéo dépasse 2 Go. Que faire ?",
                  "a": "Compressez-la sous la limite avec un objectif Mo personnalisé dans ShrinkKit, divisez-la en parties ou utilisez la limite de 4 Go de Premium. Baisser le débit préserve mieux le texte que baisser la résolution."
            }
      ]
},
  },
  'pt-br': {
    'compress-4k-iphone-video': {
      badge: 'Compressão de vídeo • 4K',
      shortTitle: 'Comprimir vídeo 4K do iPhone',
      title: 'Comprimir vídeo 4K sem perder qualidade',
      excerpt: 'Reduza suas gravações 4K/60fps do iPhone em 70–85% com o HEVC do VideoToolbox, mantendo nitidez, data original, GPS e álbuns.',
      steps: [
        {
          title: 'Escolha seu vídeo 4K mais pesado no ShrinkKit',
          body: 'Abra o ShrinkKit e ordene por Maiores primeiro. Os clipes 4K/60fps e HDR aparecem no topo, com o tamanho exato do arquivo.',
        },
        {
          title: 'Escolha Compressão inteligente ou uma resolução personalizada',
          body: 'A compressão inteligente equilibra bitrate e resolução (por exemplo, 4K ou 1080p em HEVC) para economizar ao máximo sem blocos visíveis.',
        },
        {
          title: 'Confira a prévia dividida de 3 segundos',
          body: 'Arraste a cortina ao vivo sobre um trecho de 3 segundos para verificar nitidez e cor antes de codificar o vídeo inteiro.',
        },
        {
          title: 'Salve e mande o original para Apagados',
          body: 'O ShrinkKit verifica a integridade de áudio e vídeo, migra data, GPS e álbuns, e permite apagar o original com segurança em um toque.',
        },
      ],
      checklist: [
        'Use HEVC (H.265) para a maior eficiência de compressão no iPhone.',
        'Ative "Manter metadados e álbuns" para sua linha do tempo continuar em ordem cronológica.',
        'Confira a prévia de 3 segundos em cenas com movimento rápido ou folhagem.',
      ],
      faqs: [
        {
          q: 'Quanto economizo em um vídeo 4K de 1 GB do iPhone?',
          a: 'A maioria dos vídeos 4K/60fps cai de ~1,0 GB para 150–280 MB e continua nítida na tela do celular e na TV.',
        },
        {
          q: 'O ShrinkKit apaga meu vídeo original automaticamente?',
          a: 'Não. Você sempre confere o resultado comprimido primeiro e depois toca em "Apagar originais" para mover a cópia antiga para Apagados do iOS (recuperável por 30 dias).',
        },
      ],
    },
    'discord-10mb-video-compression': {
      "badge": "Limite social • Discord",
      "shortTitle": "Vídeo de 20 MB para Discord",
      "title": "Comprimir vídeo para Discord (até 20 MB)",
      "excerpt": "O limite gratuito do Discord subiu de 10 MB para 20 MB em agosto de 2026. Defina alvo de 19 MB no ShrinkKit e envie pelo Compartilhar.",
      "steps": [
        {
          "title": "Conheça primeiro seu limite real",
          "body": "Desde agosto de 2026 o limite gratuito é 20 MB por arquivo, antes 10 MB (conferido em 2026-12-27). Nitro Basic permite 50 MB e Nitro até 1 GB; servidor Boost nível 2 dá 50 MB a todos e nível 3, 100 MB, só naquele servidor. O Discord diz que experimenta limites: se seu app mostra outro número, vale o app."
        },
        {
          "title": "Defina no ShrinkKit um alvo de cerca de 19 MB",
          "body": "Abra o vídeo no ShrinkKit ou pelo menu Compartilhar do iOS e defina um alvo personalizado em MB logo abaixo do seu limite: cerca de 19 MB em conta gratuita. Um ajuste antigo de 10 MB ainda passa, mas gasta só metade do seu orçamento e fica mais suave sem motivo."
        },
        {
          "title": "Exporte H.264 SDR e remova localização em público",
          "body": "H.264 em SDR reproduz limpo em PCs Windows antigos e navegadores. Ative Remover localização ao compartilhar antes de publicar em qualquer lugar público."
        },
        {
          "title": "Envie o arquivo já abaixo do limite",
          "body": "Desde agosto de 2026 o Discord confere o tamanho antes de comprimir, também no celular, então o arquivo no seu telefone já precisa estar abaixo do limite. Exporte do ShrinkKit e compartilhe direto para o Discord."
        }
      ],
      "checklist": [
        "Mire cerca de 19 MB, não exatamente 20 MB, para o arredondamento não rejeitar você.",
        "O limite é por arquivo, não por mensagem: dois clipes de 19 MB podem ir juntos.",
        "A folga de servidor Boost só vale dentro daquele servidor."
      ],
      "faqs": [
        {
          "q": "O limite gratuito do Discord é 10, 20 ou 25 MB?",
          "a": "20 MB desde agosto de 2026. Os 10 MB foram o limite gratuito até então e os 25 MB pertencem a um período anterior; ambos ainda circulam em guias velhos. Esta página foi reconferida em 2026-12-27."
        },
        {
          "q": "Por que meu vídeo de 20,4 MB foi rejeitado?",
          "a": "O limite é aplicado ao arquivo como ele está no seu aparelho, antes de qualquer compressão que o Discord pudesse fazer. Mire cerca de 1 MB abaixo e o envio passa com segurança."
        },
        {
          "q": "Posso comprimir de dentro do Fotos da Apple?",
          "a": "Sim. Use a extensão de compartilhamento do ShrinkKit direto do Fotos ou Arquivos, defina ali o alvo personalizado e compartilhe o resultado para o Discord."
        }
      ]
    },
    'email-25mb-video-compression': {
      badge: 'Limite de e-mail • 25 MB',
      shortTitle: 'E-mail e Gmail 25 MB',
      title: 'Comprimir vídeo para e-mail e Gmail até 25 MB',
      excerpt: 'A maioria dos provedores limita anexos a 25 MB (20 MB em alguns servidores corporativos). Reduza vídeos do iPhone a um tamanho exato em MB com H.264 universal.',
      steps: [
        {
          title: 'Selecione seu clipe no ShrinkKit',
          body: 'Escolha o vídeo da sua biblioteca ou do app Arquivos.',
        },
        {
          title: 'Toque no ajuste "E-mail 25 MB" (ou digite 18–20 MB)',
          body: 'A codificação do e-mail adiciona sobrecarga MIME, então mirar em 20–23 MB garante a entrega no Gmail, Outlook e Apple Mail.',
        },
        {
          title: 'Use H.264 + SDR para tocar em qualquer computador',
          body: 'Assim, quem receber no Windows, macOS ou webmail assiste ao anexo sem avisos de codec.',
        },
        {
          title: 'Anexe e envie',
          body: 'Toque em Compartilhar e escolha Mail ou Gmail direto na tela de resultado.',
        },
      ],
      checklist: [
        'Lembre: a codificação base64 do MIME adiciona ~33% de sobrecarga — mantenha os vídeos em ~18–23 MB em servidores rígidos.',
        'Prefira H.264 em vez de HEVC ao enviar para contatos com Windows/Android desconhecidos.',
      ],
      faqs: [
        {
          q: 'Por que um vídeo de 24 MB falhou no Gmail?',
          a: 'Os anexos são codificados em base64, o que aumenta o tamanho. Usar uma meta de 18–22 MB ou o Mail Drop evita rejeições.',
        },
      ],
    },
    'whatsapp-imessage-video-compression': {
      "badge": "Mensagens • WhatsApp",
      "shortTitle": "Comprimir para WhatsApp",
      "title": "Comprimir vídeo do iPhone para WhatsApp e iMessage",
      "excerpt": "WhatsApp limita a conversa a 64 MB (100 MB rápido) e recodifica para 720p/480p. Pré-comprima no ShrinkKit ou envie como documento até 2 GB.",
      "steps": [
            {
                  "title": "Conheça primeiro os limites reais do WhatsApp",
                  "body": "A ajuda do WhatsApp coloca o vídeo de conversa em 64 MB em todas as plataformas, ou 100 MB até 720p em conexão rápida e 64 MB em 480p em conexão lenta (verificado em 2026-12-29). O número antigo de 16 MB ficou para trás. Vídeo de status dura no máximo 90 segundos."
            },
            {
                  "title": "Pré-comprima para cerca de 60 MB, 720p H.264 SDR",
                  "body": "Defina no ShrinkKit uma meta personalizada logo abaixo de 64 MB para passar mesmo em conexão lenta, exporte 720p H.264 e converta HDR para SDR para não lavar no Android. Confira rostos e texto na prévia dividida de 3 segundos."
            },
            {
                  "title": "Ou envie como documento para qualidade total",
                  "body": "Anexar, depois Documento, e escolha o vídeo: o WhatsApp envia intacto, até 2 GB. Quem recebe baixa antes de assistir, então use documento para originais importantes e cerca de 60 MB para o dia a dia. O mesmo arquivo também vai mais rápido pelo iMessage nos dados móveis."
            }
      ],
      "checklist": [
            "Vídeo de conversa: limite 64 MB, 100 MB em conexão rápida; HD significa 720p.",
            "Rota documento: até 2 GB, sem recodificar, baixa primeiro.",
            "O mapeamento de tons SDR evita Dolby Vision lavado no Android."
      ],
      "faqs": [
            {
                  "q": "O limite do WhatsApp é 16 MB, 64 MB ou 100 MB?",
                  "a": "64 MB para vídeo de conversa em todas as plataformas, subindo a 100 MB em 720p em conexões rápidas, segundo a ajuda do WhatsApp verificada em 2026-12-29. 16 MB era o limite antigo."
            },
            {
                  "q": "Como envio vídeo HD no WhatsApp?",
                  "a": "Toque no ícone de qualidade antes de enviar e escolha HD, ou deixe como padrão em Configurações, Armazenamento e dados, Qualidade de envio de mídia. HD no WhatsApp é 720p; padrão, 480p, e a conexão ainda influencia."
            },
            {
                  "q": "Por que o vídeo do iPhone fica lavado no WhatsApp?",
                  "a": "Alguns apps removem metadados HDR de 10 bits sem mapeamento de tons. A conversão HDR para SDR do ShrinkKit mantém pele e luzes naturais, e enviar como documento evita recodificar."
            }
      ]
},
    'preserve-hdr-dolby-vision-video': {
      badge: 'Cor e HDR • 10 bits',
      shortTitle: 'Preservar HDR de 10 bits',
      title: 'Manter HDR e Dolby Vision ao comprimir',
      excerpt: 'Não deixe seus vídeos do iPhone ficarem cinzentos, estourados ou roxos: preserve o HDR nativo de 10 bits ou aplique um mapeamento HDR para SDR preciso.',
      steps: [
        {
          title: 'Abra um vídeo HDR no ShrinkKit',
          body: 'O ShrinkKit detecta automaticamente faixas HLG, PQ e Dolby Vision de 10 bits e as marca com um selo HDR.',
        },
        {
          title: 'Escolha "Manter HDR" ou "Converter para SDR"',
          body: 'Manter HDR preserva toda a faixa dinâmica de 10 bits para aparelhos Apple e TVs modernas. Converter para SDR aplica o mapeamento de tons certo para compartilhar em qualquer lugar.',
        },
        {
          title: 'Verifique os brilhos na prévia dividida de 3 segundos',
          body: 'Compare céus claros e tons de pele lado a lado antes da exportação completa.',
        },
      ],
      checklist: [
        'Nunca use um codificador H.264 de 8 bits em material HDR sem mapeamento de tons.',
        'Use "Manter HDR" ao arquivar memórias para iPhone, iPad, Mac e Apple TV.',
      ],
      faqs: [
        {
          q: 'Por que outros compressores deixam vídeos HDR estourados?',
          a: 'Eles decodificam HLG/PQ de 10 bits como SDR comum de 8 bits, sem conversão de espaço de cor, e estouram os brilhos. O ShrinkKit trata os dois caminhos explicitamente.',
        },
      ],
    },
    'hevc-vs-h264-iphone': {
      badge: 'Codecs • HEVC vs H.264',
      shortTitle: 'HEVC vs H.264 no iPhone',
      title: 'HEVC (H.265) ou H.264 no iPhone: qual escolher?',
      excerpt: 'O HEVC entrega arquivos 40–50% menores com a mesma qualidade; o H.264 garante reprodução em praticamente qualquer tela e navegador.',
      steps: [
        {
          title: 'Escolha HEVC (H.265) para acervo pessoal e ecossistema Apple',
          body: 'Ideal para liberar espaço no iPhone e no iCloud mantendo 4K e HDR de 10 bits.',
        },
        {
          title: 'Escolha H.264 para Discord, e-mail e PCs antigos',
          body: 'Melhor quando quem recebe usa navegadores antigos, Windows Media Player ou players web embutidos.',
        },
      ],
      checklist: [
        'Use HEVC na limpeza em lote do Economizador de espaço.',
        'Use H.264 quando a compatibilidade importar mais que os últimos 20% de tamanho.',
      ],
      faqs: [
        {
          q: 'O HEVC demora mais para comprimir no iPhone?',
          a: 'Não. Os iPhones modernos têm codificadores de hardware VideoToolbox dedicados para HEVC e H.264.',
        },
      ],
    },
    'keep-video-metadata-gps-albums': {
      badge: 'Metadados • Álbuns',
      shortTitle: 'Manter data, GPS e álbuns',
      title: 'Manter data, GPS e álbuns ao comprimir',
      excerpt: 'A maioria dos compressores zera a data de captura e perde GPS e álbuns. O ShrinkKit mantém automaticamente data de criação, localização, favoritos e álbuns.',
      steps: [
        {
          title: 'Confirme que "Manter metadados e álbuns" está ativado',
          body: 'O ShrinkKit preserva por padrão os horários originais, as coordenadas GPS e o status de favorito.',
        },
        {
          title: 'Opcional: ative "Remover localização ao compartilhar"',
          body: 'Mantenha sua cópia da biblioteca intacta removendo as coordenadas GPS só nos arquivos compartilhados.',
        },
        {
          title: 'Confira seu clipe comprimido no Fotos',
          body: 'Seu vídeo reduzido continua no mesmo ano, na mesma viagem e no mesmo álbum.',
        },
      ],
      checklist: [
        'Deixe "Manter metadados e álbuns" ativado para limpar sua biblioteca pessoal.',
        'Ative "Remover localização" ao compartilhar clipes publicamente na internet.',
      ],
      faqs: [
        {
          q: 'Meu vídeo comprimido vai pular para o fim de Recentes com a data de hoje?',
          a: 'Não. O ShrinkKit regrava a data de criação original no item do PhotoKit, que permanece no seu lugar cronológico real.',
        },
      ],
    },
    'free-up-iphone-storage-without-icloud': {
      badge: 'Armazenamento • Economizador',
      shortTitle: 'Liberar espaço sem iCloud+',
      title: 'Liberar espaço no iPhone sem pagar iCloud+',
      excerpt: 'Pare de aumentar seu plano do iCloud+. Comprima vídeos 4K em lote, apare Fotos Live e limpe sequências duplicadas localmente para recuperar dezenas de GB.',
      steps: [
        {
          title: 'Abra a aba Economizador de espaço no ShrinkKit',
          body: 'Veja na hora o detalhamento de GB recuperáveis entre vídeos 4K grandes, Fotos Live e sequências semelhantes.',
        },
        {
          title: 'Comprima seus maiores vídeos em lote',
          body: 'Enfileire vários clipes gigantes e acompanhe o progresso ao vivo na Dynamic Island.',
        },
        {
          title: 'Limpe fotos semelhantes e Fotos Live inchadas',
          body: 'Mantenha a melhor foto de cada sequência e enxugue as Fotos Live que não precisam de movimento.',
        },
      ],
      checklist: [
        'Esvazie Apagados do iOS depois de confirmar que as novas cópias ficaram boas.',
        'Comece pelos vídeos acima de 500 MB para ganhar GB mais rápido.',
      ],
      faqs: [
        {
          q: 'O ShrinkKit comprime vídeos guardados no iCloud ("Otimizar armazenamento")?',
          a: 'Sim. O ShrinkKit baixa o item necessário sob demanda, comprime localmente e salva a versão menor de volta na sua biblioteca.',
        },
      ],
    },
    'shrink-live-photos-iphone': {
      badge: 'Fotos Live • Limpeza',
      shortTitle: 'Enxugar Fotos Live',
      title: 'Enxugar Fotos Live no iPhone e economizar GB',
      excerpt: 'Toda Foto Live esconde um vídeo MOV de 3 segundos junto da imagem. Converta as dispensáveis em fotos estáticas nítidas, mantendo suas favoritas intactas.',
      steps: [
        {
          title: 'Abra o Enxugador de Fotos Live no Economizador ou em Ferramentas',
          body: 'O ShrinkKit escaneia suas Fotos Live e estima o espaço total recuperável.',
        },
        {
          title: 'Selecione as Fotos Live que não precisam de movimento',
          body: 'Recibos, documentos, paisagens e fotos estáticas raramente precisam de um clipe de 3 segundos.',
        },
        {
          title: 'Converta em fotos estáticas e mande os originais para Apagados',
          body: 'O quadro estático em alta resolução, a data, o GPS e os álbuns permanecem intactos.',
        },
      ],
      checklist: [
        'Mantenha o movimento Live para pets, crianças e momentos de ação.',
        'Enxugue fotos estáticas e capturas feitas com a câmera para economizar na hora.',
      ],
      faqs: [
        {
          q: 'Enxugar uma Foto Live reduz a resolução da foto estática?',
          a: 'Não. Remove apenas o fluxo de vídeo de movimento associado, preservando a imagem estática em resolução total.',
        },
      ],
    },
    'clean-similar-duplicate-photos-iphone': {
      badge: 'Limpeza de fotos • Vision',
      shortTitle: 'Limpar fotos semelhantes e duplicadas',
      title: 'Limpar fotos semelhantes e duplicadas no iPhone',
      excerpt: 'Sequências e quase-duplicadas comem GB em silêncio. O ShrinkKit agrupa fotos semelhantes no aparelho usando o Apple Vision e recomenda a melhor foto.',
      steps: [
        {
          title: 'Abra Fotos semelhantes e duplicadas no ShrinkKit',
          body: 'Um agrupamento local em dois estágios encontra duplicadas exatas e sequências quase idênticas com precisão.',
        },
        {
          title: 'Confira a melhor foto escolhida automaticamente',
          body: 'O ShrinkKit prioriza favoritos, olhos abertos, nitidez, resolução e Fotos Live.',
        },
        {
          title: 'Limpe os extras selecionados com segurança',
          body: 'Os extras vão para Apagados do iOS, então você pode recuperá-los por 30 dias se precisar.',
        },
      ],
      checklist: [
        'Confira cada grupo antes de tocar em Limpar.',
        'Favoritos são automaticamente favorecidos como melhor foto.',
      ],
      faqs: [
        {
          q: 'Como o ShrinkKit escolhe a melhor foto?',
          a: 'Ele pontua favoritos primeiro, depois qualidade de rosto e olhos, nitidez, resolução em pixels e status de Foto Live.',
        },
      ],
    },
    'batch-compress-photos-heic-jpg': {
      badge: 'Compressão de fotos • HEIC/JPG',
      shortTitle: 'Comprimir fotos em lote',
      title: 'Comprimir fotos do iPhone em lote (HEIC e JPG)',
      excerpt: 'Reduza ProRAW de 48 MP, RAW de DSLR ou JPEGs pesados a arquivos HEIC ou JPG nítidos, em lote — com mapeamento SDR correto e EXIF completo.',
      steps: [
        {
          title: 'Abra Compressão de fotos em lote em Ferramentas',
          body: 'Selecione dezenas de fotos pesadas ou registros de 48 MP de uma vez.',
        },
        {
          title: 'Escolha qualidade-alvo ou dimensão máxima',
          body: 'Escolha HEIC para eficiência máxima ou JPG para compartilhar em qualquer lugar.',
        },
        {
          title: 'Exporte ou substitua os originais com segurança',
          body: 'Salve na sua biblioteca com datas e álbuns intactos.',
        },
      ],
      checklist: [
        'Use HEIC ao arquivar no iPhone/Mac.',
        'Use JPG ao enviar para formulários web antigos.',
      ],
      faqs: [
        {
          q: 'O ShrinkKit trata corretamente as fotos HDR Gain Map do iPhone?',
          a: 'Sim. Ele aplica o mapeamento de tons SDR correto para os brilhos não cortarem nem escurecerem.',
        },
      ],
    },
    'video-to-gif-extract-audio-iphone': {
      badge: 'Ferramentas • GIF e áudio',
      shortTitle: 'Vídeo para GIF e áudio',
      title: 'Converter vídeo em GIF ou extrair o áudio',
      excerpt: 'Transforme clipes curtos em GIFs compartilháveis ou extraia faixas de áudio M4A/AAC limpas de aulas e músicas — sem conversor web, sem espera de upload.',
      steps: [
        {
          title: 'Abra Ferramentas → Vídeo para GIF ou Extrair áudio',
          body: 'Escolha qualquer vídeo do Fotos ou do app Arquivos.',
        },
        {
          title: 'Ajuste o corte ou as configurações de saída',
          body: 'Defina taxa de quadros e largura para GIFs nítidos e leves, ou extraia o áudio direto.',
        },
        {
          title: 'Salve ou compartilhe na hora',
          body: 'Exporte direto para Arquivos, Mensagens ou Discord.',
        },
      ],
      checklist: [
        'Mantenha os GIFs abaixo de 10 segundos e 15–20 fps para arquivos fluidos e compactos.',
      ],
      faqs: [
        {
          q: 'Preciso de internet para converter vídeo em GIF ou áudio?',
          a: 'Não. Tudo roda offline no seu iPhone.',
        },
      ],
    },
    'compress-without-full-photo-access': {
      badge: 'Privacidade • Zero permissão',
      shortTitle: 'Comprimir sem acesso total',
      title: 'Comprimir vídeos sem acesso total ao Fotos',
      excerpt: 'Prefere não liberar acesso total às suas fotos? O ShrinkKit funciona com o PhotosPicker privado da Apple e com o seletor do Arquivos / iCloud Drive.',
      steps: [
        {
          title: 'Escolha "Escolher vídeos (sem permissão)" ou "Importar do Arquivos"',
          body: 'Selecione só o vídeo exato que quer comprimir — o ShrinkKit nunca vê o resto da sua biblioteca.',
        },
        {
          title: 'Comprima e compartilhe ou salve',
          body: 'Exporte direto pelo menu Compartilhar ou salve só o resultado comprimido de volta no Fotos.',
        },
      ],
      checklist: [
        'Use o PhotosPicker para privacidade máxima em clipes individuais.',
        'Libere o acesso total só se quiser que o Economizador escaneie toda a biblioteca em busca de arquivos grandes.',
      ],
      faqs: [
        {
          q: 'Posso usar o ShrinkKit se toquei em "Não permitir" na permissão do Fotos?',
          a: 'Sim. PhotosPicker, importação do Arquivos e a extensão de compartilhamento funcionam sem permissão total à biblioteca.',
        },
      ],
    },
    'split-preview-anti-bloat-compression': {
      badge: 'Qualidade • Prévia e travas',
      shortTitle: 'Prévia dividida de 3 s e travas',
      title: 'Prévia dividida de 3 s: travas anti-inchaço',
      excerpt: 'Nunca perca 5 minutos codificando para descobrir vídeo borrado ou um arquivo maior. Prévia de 3 segundos lado a lado; travas pulam clipes já otimizados.',
      steps: [
        {
          title: 'Toque em "Prévia dividida de 3 s" em qualquer vídeo',
          body: 'O ShrinkKit codifica só um trecho de 3 segundos, em segundos, para você inspecionar os artefatos reais da compressão.',
        },
        {
          title: 'Deslize a cortina entre Original e Comprimido',
          body: 'Confira textos, rostos e texturas finas antes de decidir.',
        },
        {
          title: 'Deixe as travas anti-inchaço protegerem sua fila',
          body: 'Se um resultado ficasse maior ou quase igual à fonte, o ShrinkKit pula automaticamente.',
        },
      ],
      checklist: [
        'Use a prévia dividida ao comprimir cenas complexas como água, confete ou cenas noturnas.',
      ],
      faqs: [
        {
          q: 'Por que o ShrinkKit marcou um vídeo como "Pulado (já otimizado)"?',
          a: 'Esse vídeo já está bem comprimido. Recodificá-lo gastaria bateria ou aumentaria o arquivo, então a trava do ShrinkKit protege você.',
        },
      ],
    },
    'offline-vs-cloud-video-compression': {
      badge: 'Comparativo • Privacidade',
      shortTitle: 'Offline vs compressores na nuvem',
      title: 'Por que comprimir offline vence a nuvem',
      excerpt: 'Enviar um vídeo 4K de 2 GB a um compressor web é lento, gasta dados móveis e entrega imagens privadas a terceiros. Veja por que o aparelho vence.',
      steps: [
        {
          title: 'Compare a velocidade: VideoToolbox local vs upload + fila + download',
          body: 'A codificação por hardware no aparelho termina antes de um site terminar de enviar seu arquivo de 2 GB.',
        },
        {
          title: 'Compare privacidade e metadados',
          body: 'Sites na nuvem removem seus álbuns do Fotos e exigem confiar em políticas de retenção desconhecidas. O ShrinkKit nunca toca em um servidor.',
        },
      ],
      checklist: [
        'Evite enviar vídeos de família ou clipes de trabalho sensíveis para compressores web cheios de anúncios.',
      ],
      faqs: [
        {
          q: 'A compressão offline funciona em avião ou sem sinal?',
          a: 'Sim, para todos os vídeos e fotos armazenados localmente no seu iPhone.',
        },
      ],
    },
    "compress-video-instagram-reels-iphone": {
      badge: "Limite social • Instagram",
      shortTitle: "Vídeo para Reels do Instagram",
      title: "Vídeo para Reels do Instagram sem borrar",
      excerpt: "O Instagram recodifica cada Reel: envie um arquivo limpo em 1080×1920 com tamanho sensato em vez do original 4K. Comprima antes no iPhone e envie.",
      steps: [
        {
          title: "Corte e enquadre na vertical primeiro",
          body: "Edite o clipe no comprimento final em 9:16 antes de comprimir. O Instagram recomenda 1080×1920 para Reels (pelo menos 720 pixels de largura); a compressão não corrige enquadramento errado nem segundos mortos no início.",
        },
        {
          title: "Escolha o clipe no ShrinkKit e defina um tamanho-alvo",
          body: "Use um predefinido ou um alvo personalizado em MB. Para 1080×1920, uma boa referência é 1–1,5 MB por segundo — cerca de 60–90 MB para um Reel de 60 segundos, bem menos que o original 4K e suficiente para a recodificação.",
        },
        {
          title: "Confira a prévia dividida; SDR se o HDR ficar lavado",
          body: "Arraste a cortina da prévia sobre rostos e textos na tela antes de confirmar. Em clipes HDR, preserve o HDR ou exporte em SDR para compatibilidade se as cores ficarem cinzentas ou roxas.",
        },
        {
          title: "Salve uma cópia, remova a localização e envie na qualidade máxima",
          body: "Remova a localização antes de compartilhar e guarde o original até o Reel ir ao ar. Nos ajustes de qualidade de mídia do Instagram, ative o envio na qualidade máxima e envie pelo Wi-Fi para o app não reduzir a qualidade numa conexão fraca.",
        },
      ],
      checklist: [
        "Mantenha o fps gravado (30 ou 60); não amplie um clipe 720p para 1080×1920.",
        "Nunca recomprima uma cópia baixada de volta do Instagram — a compressão dupla é o que deixa os Reels pastosos.",
        "Guarde o original até publicar o Reel e conferir em outro aparelho.",
      ],
      faqs: [
        {
          q: "Por que meu Reel fica borrado depois do envio?",
          a: "O Instagram recodifica cada envio. O borrão costuma vir de um arquivo já comprimido uma vez, imagem abaixo de 720 pixels ou envio na qualidade máxima desligado. Entregue uma fonte limpa em 1080×1920 com cerca de 1–1,5 MB por segundo.",
        },
        {
          q: "Se o Instagram recomprime de qualquer jeito, por que comprimir antes?",
          a: "Você controla o equilíbrio: um arquivo bem dimensionado envia mais rápido, falha menos nos dados móveis e você confere rostos e textos na prévia dividida antes de sair do telefone.",
        },
        {
          q: "Envio em HDR ou SDR?",
          a: "Se o HDR ficar lavado na prévia, exporte em SDR. Se as cores se mantiverem, preservar o HDR mantém a gama ampla em telas compatíveis.",
        },
      ],
    },
    "compress-video-under-100mb-iphone": {
      badge: "Limite de envio • 100 MB",
      shortTitle: "Vídeo abaixo de 100 MB",
      title: "Comprimir vídeo para menos de 100 MB no iPhone",
      excerpt: "Mire em 92–95 MB, não em 100 exatos: defina esse tamanho no ShrinkKit e escolha a resolução pela duração (1080p até cerca de 3 minutos, 720p depois).",
      steps: [
        {
          title: "Veja primeiro a duração",
          body: "100 MB é um orçamento de bitrate, e a duração decide tudo: com alvo de 95 MB, 1 minuto recebe cerca de 12,7 Mbps (de sobra para 1080p nítido), 3 minutos cerca de 4,2 Mbps, 5 minutos cerca de 2,5 Mbps e 10 minutos apenas cerca de 1,3 Mbps. Corte primeiro os segundos mortos — cada segundo removido melhora a qualidade do restante.",
        },
        {
          title: "Defina um alvo de 92–95 MB no ShrinkKit",
          body: "Escolha o vídeo e insira um alvo personalizado de 92–95 MB em vez de 100 exatos. Cada portal conta megabytes de um jeito e o contêiner adiciona um pouco mais; essa margem evita a recusa por 100,4 MB. O ShrinkKit calcula o bitrate para você, sem calculadora manual.",
        },
        {
          title: "Ajuste a resolução ao orçamento",
          body: "Até cerca de 2–3 minutos, o 1080p HEVC continua nítido. Entre 3 e 5 minutos, 1080p funciona para vídeos falados ou gravações de tela, mas movimento rápido fica mais limpo em 720p. Passou de 5 minutos, escolha 720p: um 720p limpo sempre vence um 1080p pixelizado e sem bitrate.",
        },
        {
          title: "Confira na prévia dividida e envie a cópia",
          body: "Arraste o divisor da prévia sobre rostos e texto na tela antes de confirmar. Salve a cópia comprimida, remova a localização se o arquivo for para um portal ou formulário e guarde o original até o envio ser confirmado.",
        },
      ],
      checklist: [
        "Alvo de 92–95 MB, nunca 100 exatos — a margem absorve as diferenças de contagem.",
        "Primeiro corte, depois comprima: clipes curtos recebem mais bitrate por segundo.",
        "Clipe longo com movimento rápido pede 720p; não force 1080p com 1,3 Mbps.",
      ],
      faqs: [
        {
          q: "Por que meu arquivo de exatamente 100 MB foi recusado?",
          a: "Alguns portais contam 1 MB como 1.000.000 de bytes e outros como 1.048.576, e o contêiner soma seu peso ao fluxo de vídeo. Mirar em 92–95 MB passa nas duas formas de contar com folga.",
        },
        {
          q: "Quanto vídeo cabe bem em 100 MB?",
          a: "Cerca de 2–3 minutos em 1080p nítido, em torno de 5 minutos em bom 720p (ou 1080p aceitável em cenas calmas) e 10 minutos só em 720p, com suavidade visível no movimento. A conta é fixa: espalhar 95 MB por mais segundos deixa menos bits por segundo.",
        },
        {
          q: "Reduzo primeiro a resolução ou o fps?",
          a: "A resolução. Cair de 1080p para 720p libera muito mais bitrate do que baixar de 60 para 30 fps, e a pixelização aparece antes da taxa de quadros. Mantenha o fps original, exceto em gravações de tela.",
        },
      ],
    },
    "compress-iphone-screen-recording": {
      badge: "Gravação de tela • iPhone",
      shortTitle: "Gravação de tela",
      title: "Comprima a gravação de tela sem texto borrado",
      excerpt: "Gravações de tela encolhem bem porque quase nada se move, mas o texto pequeno borra primeiro. Mantenha 1080p e defina um tamanho-alvo no ShrinkKit.",
      steps: [
        {
          title: "Corte as pausas antes de comprimir",
          body: "Gravações acumulam tempo morto: o app carregando, pausas para pensar, a notificação descartada. Corte primeiro o início e o fim no Fotos. Cada minuto cortado é um minuto que não precisa de bitrate algum, e um clipe mais curto também recebe mais bits por segundo no mesmo tamanho-alvo.",
        },
        {
          title: "Escolha a gravação no ShrinkKit e defina um tamanho-alvo",
          body: "Escolha um ajuste ou um alvo personalizado em MB. Como orçamento, uma tela em 1080p costuma continuar legível com cerca de 15–30 MB por minuto (aprox. 2–4 Mbps), porque telas estáticas comprimem muito melhor que vídeo de câmera. Um tutorial de 5 minutos cabe assim em cerca de 75–150 MB em 1080p, ou 40–75 MB em 720p.",
        },
        {
          title: "Proteja o texto: resolução primeiro, prévia na letra miúda",
          body: "Diferente do vídeo de câmera, uma gravação de tela vive ou morre pelo menor texto: menus, código, balões de conversa. Mantenha 1080p se o espectador precisa ler, e desça para 720p só em guias de botões grandes. Arraste o divisor da prévia sobre o menor texto; se ele tremer ou quebrar, aumente o tamanho-alvo em vez de baixar a resolução.",
        },
        {
          title: "Salve uma cópia e confira em tamanho cheio",
          body: "Exporte a cópia comprimida, abra e amplie um quadro com muito texto antes de compartilhar. Remova a localização se a gravação for para um chamado de suporte ou uma publicação pública, e guarde o original até o destinatário confirmar que consegue ler.",
        },
      ],
      checklist: [
        "Corte as pausas primeiro: segundos mortos custam o mesmo bitrate que os úteis.",
        "Gravação com muito texto é 1080p; 720p só quando nada pequeno precisa ser lido.",
        "Julgue a prévia pelo menor texto, não pela tela inicial.",
      ],
      faqs: [
        {
          q: "Por que minha gravação de tela do iPhone é tão grande?",
          a: "O iOS grava a tela inteira com bitrate generoso para a rolagem rápida continuar fluida, mesmo que quase nenhum quadro mude. É exatamente essa margem que a compressão recupera: telas estáticas precisam de bem menos bits por segundo que vídeo de câmera da mesma duração.",
        },
        {
          q: "1080p ou 720p para gravação de tela?",
          a: "1080p sempre que o espectador precisar ler menus, código ou mensagens: o texto pequeno é onde o 720p quebra primeiro. O 720p basta para guias de botões grandes e clipes de jogo em que nada pequeno precisa continuar legível, e corta o arquivo aproximadamente pela metade.",
        },
        {
          q: "Quanto pode encolher uma gravação de 5 minutos?",
          a: "Com um orçamento legível em 1080p de cerca de 15–30 MB por minuto, cerca de 75–150 MB. Em 720p, cerca de 40–75 MB. Slides ou telas de ajustes quase estáticos ficam na ponta baixa; rolagem rápida e vídeo dentro de vídeo empurram para a alta.",
        },
      ],
    },
    "compress-video-for-x-twitter": {
      badge: "Limite social • X",
      shortTitle: "Vídeo X 512 MB",
      title: "Comprima vídeo do iPhone para o X abaixo de 512 MB",
      excerpt: "O X gratuito limita vídeo a 140 segundos e 512 MB. Corte para 2:20, defina no ShrinkKit uma meta 1080p H.264 e poste sem recusa.",
      steps: [
        {
          title: "Corte primeiro para no máximo 2:20",
          body: "Numa conta gratuita do X valem dois limites ao mesmo tempo: 140 segundos (2 minutos e 20 segundos) e 512 MB. Comprimir reduz os bytes, não a duração, então um clipe de 3 minutos é recusado por menor que seja o arquivo. Corte antes no Fotos ou divida em partes abaixo de 2:20.",
        },
        {
          title: "Defina no ShrinkKit um tamanho-alvo abaixo de 512 MB",
          body: "Escolha o clipe no ShrinkKit e defina uma meta em MB — cerca de 480 MB no máximo, para o arredondamento nunca passar do limite. Raramente você precisa de tanto: 140 segundos em 150 MB ainda dão cerca de 8,6 Mbps, de sobra para 1080p, e o envio é bem mais rápido. O culpado comum é o 4K/60, que a Apple estima em cerca de 400 MB por minuto: um clipe cheio de 2:20 chega perto de 930 MB.",
        },
        {
          title: "Exporte em 1080p H.264 SDR e confira a prévia dividida",
          body: "O X recodifica todo vídeo enviado para reprodução, então enviar 4K alimenta sobretudo uma recodificação que descarta esses bits. Um arquivo 1080p H.264 SDR limpo dá uma fonte melhor a esse codificador e evita HDR lavado. Arraste o divisor da prévia sobre rostos, texto e movimento rápido; se isso aguenta, o post também aguenta.",
        },
        {
          title: "Remova a localização, poste e guarde o original",
          body: "Um post no X é público: remova os metadados de localização antes de compartilhar, a menos que o lugar seja o assunto. Guarde o clipe original até o post estar no ar e reproduzindo bem; depois decida se o master 4K merece o espaço.",
        },
      ],
      checklist: [
        "Primeiro a duração (≤2:20 no gratuito), depois o tamanho (≤512 MB, meta ~480 MB ou menos).",
        "Depois da recodificação do X, 1080p H.264 SDR vence enviar 4K HEVC HDR.",
        "Meta de 120–200 MB envia mais rápido e ainda deixa bitrate de sobra para 1080p.",
      ],
      faqs: [
        {
          q: "Por que o X recusou meu vídeo de iPhone de 2 minutos?",
          a: "A duração estava certa; o tamanho, não. Em 4K/60 um iPhone grava cerca de 400 MB por minuto pela estimativa da Apple, então 2 minutos são cerca de 800 MB, bem acima do limite de 512 MB das contas gratuitas. Comprima para uma meta abaixo do limite e o post vai.",
        },
        {
          q: "Enviar em 4K melhora a qualidade no X?",
          a: "Raramente. O X recodifica cada envio para reprodução, e a maior parte do bitrate 4K extra é descartada nessa etapa. Um bom arquivo 1080p H.264 dá uma fonte limpa à recodificação com uma fração do tamanho e do tempo de envio.",
        },
        {
          q: "Que tamanho-alvo serve para um clipe de 60 segundos?",
          a: "Cerca de 60–100 MB, ou seja, uns 8–13 Mbps em 1080p: qualidade confortável e envio rápido. O limite de 512 MB permite bem mais, mas preenchê-lo não traz nada depois que o X recodifica o vídeo.",
        },
      ],
    },
    'compress-video-for-tiktok-iphone': {
      "badge": "Envio social • TikTok",
      "shortTitle": "Vídeo TikTok sem borrão",
      "title": "Comprimir vídeo do iPhone para TikTok sem borrão",
      "excerpt": "O TikTok recodifica cada envio. Exporte no ShrinkKit em 1080×1920 H.264 SDR, cerca de 8–10 Mbps, e ative os envios em HD.",
      "steps": [
        {
          "title": "Comece do original, em 1080×1920",
          "body": "Use o original da câmera, não uma cópia baixada de outro app: esse arquivo já foi comprimido uma vez e o TikTok vai comprimir de novo. O vertical 1080×1920 (9:16) preenche o feed; enviar 4K costuma só dar à recodificação do TikTok mais pixels para jogar fora."
        },
        {
          "title": "Defina o tamanho-alvo pela duração",
          "body": "Um ponto de partida prático é cerca de 8–10 Mbps em 1080p/30fps, ou seja, ao redor de 1–1,25 MB por segundo: uns 30–38 MB para 30 segundos e 60–75 MB para um minuto. Coloque isso como alvo personalizado em MB no ShrinkKit e exporte H.264 em SDR, para você fazer o mapeamento tonal HDR em vez de deixar a plataforma adivinhar."
        },
        {
          "title": "Julgue a prévia dividida em rostos, texto e movimento",
          "body": "Arraste a prévia dividida de 3 segundos sobre os quadros mais difíceis: rostos, texto na tela, panorâmicas rápidas, confete ou água. Se quebrarem em blocos, aumente o alvo em MB; devolver resolução raramente resolve problema de bitrate."
        },
        {
          "title": "Ative envios em alta qualidade e publique",
          "body": "Na tela de publicação do TikTok, abra Mais opções e ative Permitir envios em alta qualidade (algumas versões chamam de Upload HD; o nome muda entre atualizações). Remova a localização se o lugar não for o tema e guarde o original até a publicação estar no ar e reproduzindo direito."
        }
      ],
      "checklist": [
        "Depois da recodificação do TikTok, 1080×1920 H.264 SDR ganha de enviar 4K HDR.",
        "Orce cerca de 1–1,25 MB por segundo a 30fps; movimento rápido pode pedir mais.",
        "Nunca republice uma cópia baixada se o original ainda existe."
      ],
      "faqs": [
        {
          "q": "Por que meu TikTok fica borrado depois de publicar?",
          "a": "O TikTok recodifica cada envio nas próprias versões de reprodução, então um leve amolecimento é normal. Borrão claro costuma vir de envios em alta qualidade desligados, bitrate baixo para o movimento ou uma cópia que outra plataforma já comprimiu."
        },
        {
          "q": "Enviar em 4K melhora a qualidade no TikTok?",
          "a": "Raramente, e o envio é bem mais lento. A maioria assiste em 1080p e o TikTok reduz o arquivo com o próprio codificador. Um arquivo 1080×1920 H.264 limpo deixa você controlar essa redução e o bitrate."
        },
        {
          "q": "8–10 Mbps é exigência oficial do TikTok?",
          "a": "Não. O TikTok não publica uma especificação completa de envio comum, então 8–10 Mbps em 1080p/30fps é uma faixa prática, conferida em 2026-12-27, não um número oficial. Julgue seu clipe na prévia e aumente o alvo se texto ou movimento quebrar."
        }
      ]
    },
    'compress-video-for-telegram-iphone': {
      "badge": "Mensagens • Telegram",
      "shortTitle": "Vídeo no Telegram sem blur",
      "title": "Enviar vídeo do iPhone no Telegram sem compressão",
      "excerpt": "O Telegram recodifica vídeos enviados como mídia. Comprima uma vez no ShrinkKit e envie como arquivo: chega intacto, até 2 GB grátis e 4 GB com Premium.",
      "steps": [
            {
                  "title": "Conheça os dois envios do Telegram",
                  "body": "Como mídia da galeria, o vídeo toca no chat, mas o Telegram recodifica na resolução e taxa que ele escolhe. Como arquivo, os bytes chegam intactos, até 2 GB por arquivo no grátis ou 4 GB com Premium (verificado em 2026-12-29); em troca, quem recebe baixa antes de assistir."
            },
            {
                  "title": "Comprima uma vez, no tamanho que você escolher",
                  "body": "Um original 4K enviado como arquivo mantém cada pixel e cada megabyte. Defina antes uma meta personalizada em MB no ShrinkKit — por exemplo cerca de 100–200 MB para alguns minutos de 1080p —, exporte H.264 em SDR e confira rostos e texto na prévia dividida de 3 segundos."
            },
            {
                  "title": "Anexe como arquivo, não como mídia",
                  "body": "No chat, toque em Anexar e escolha Arquivo (algumas versões: Enviar como arquivo), depois o clipe comprimido. Confira se o tamanho exibido bate com sua exportação; se diminuiu, você pegou a rota de mídia."
            },
            {
                  "title": "Remova a localização antes de grupo ou canal",
                  "body": "Um arquivo intacto também mantém os metadados. Ative Remover localização ao compartilhar no ShrinkKit antes de postar em grupo ou canal público e guarde o original até confirmarem que toca."
            }
      ],
      "checklist": [
            "Mídia = toca no chat, Telegram recodifica. Arquivo = intacto, baixa primeiro.",
            "Limite grátis: 2 GB por arquivo; Premium: 4 GB. O limite é tamanho, não duração.",
            "Comprima antes para sua meta em MB para «intacto» não significar «enorme»."
      ],
      "faqs": [
            {
                  "q": "Por que meu vídeo do Telegram fica borrado?",
                  "a": "Porque foi enviado como mídia e o Telegram recodificou. Como arquivo, quem recebe tem exatamente o que você enviou, até 2 GB grátis ou 4 GB com Premium. Página verificada em 2026-12-29."
            },
            {
                  "q": "Enviar como arquivo mantém HDR e 4K?",
                  "a": "Sim, o arquivo é transmitido intacto, então resolução e HDR ficam. Para compartilhar amplamente, H.264 SDR ainda é mais seguro: toca em tudo após baixar, enquanto HDR pode parecer lavado em telas antigas."
            },
            {
                  "q": "Meu vídeo passa de 2 GB. E agora?",
                  "a": "Comprima abaixo do limite com meta personalizada em MB no ShrinkKit, divida em partes ou use o limite de 4 GB do Premium. Baixar a taxa costuma preservar o texto melhor que baixar a resolução."
            }
      ]
},
  },
};

export function getGuidesForLocale(locale: LocaleCode): GuideItem[] {
  const locMap = OVERRIDES[locale];
  if (!locMap) return EN_GUIDES;
  return EN_GUIDES.map((g) => {
    const ov = locMap[g.slug as GuideSlug];
    if (!ov) return g;
    return {
      ...g,
      ...ov,
      steps: ov.steps ?? g.steps,
      checklist: ov.checklist ?? g.checklist,
      faqs: ov.faqs ?? g.faqs,
    };
  });
}

export function getGuideBySlug(locale: LocaleCode, slug: string): GuideItem | undefined {
  return getGuidesForLocale(locale).find((g) => g.slug === slug);
}

export function getRelatedGuides(locale: LocaleCode, currentSlug: string, count = 3): GuideItem[] {
  const all = getGuidesForLocale(locale);
  const current = all.find((g) => g.slug === currentSlug);
  const sameCat = current
    ? all.filter((g) => g.slug !== currentSlug && g.category === current.category)
    : [];
  const others = all.filter((g) => g.slug !== currentSlug && g.category !== current?.category);
  return [...sameCat, ...others].slice(0, count);
}
