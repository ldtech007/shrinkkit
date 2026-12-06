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
] as const;

export type GuideSlug = (typeof GUIDE_SLUGS)[number];

const EN_GUIDES: GuideItem[] = [
  {
    slug: 'compress-4k-iphone-video',
    category: 'compression',
    badge: 'Video Compression • 4K',
    shortTitle: 'Compress 4K iPhone Video',
    title: 'How to Compress 4K iPhone Video Without Losing Quality',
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
    slug: 'discord-10mb-video-compression',
    category: 'sharing',
    badge: 'Social Limit • Discord',
    shortTitle: 'Discord 10 MB Video',
    title: 'How to Compress a Video for Discord (Under 10 MB) on iPhone',
    excerpt:
      'Hit Discord’s 10 MB free upload limit on the first try. No trial-and-error sliders — pick the 10 MB preset and send straight from the Share Sheet.',
    readTime: '2 min read',
    specPill: 'Target ≤ 10 MB',
    specs: [
      { label: 'Target Cap', value: '10 MB (Free Tier)' },
      { label: 'Preset', value: 'Discord 10 MB' },
      { label: 'Share Flow', value: 'iOS Share Sheet' },
      { label: 'Codec', value: 'H.264 / HEVC' },
    ],
    steps: [
      {
        title: 'Open the video in ShrinkKit or via Share Sheet',
        body: 'Tap Share on any video in Apple Photos and choose ShrinkKit, or select it inside the app.',
      },
      {
        title: 'Tap the "Discord 10 MB" target size preset',
        body: 'ShrinkKit calculates the optimal bitrate and resolution budget so the final file lands safely under 10 MB.',
      },
      {
        title: 'Optional: Strip GPS for public servers',
        body: 'Toggle Strip Location for Sharing if you are posting to a public Discord channel.',
      },
      {
        title: 'Export and upload directly to Discord',
        body: 'Share the compressed file straight to Discord without Nitro.',
      },
    ],
    checklist: [
      'Leave a tiny margin below 10 MB (ShrinkKit targets ~9.5 MB automatically).',
      'Use H.264 + SDR if friends view clips on older Windows or web browsers.',
      'Toggle Strip Location on before posting in public servers.',
    ],
    faqs: [
      {
        q: 'Why does Discord reject my 10.1 MB video?',
        a: 'Discord enforces a strict binary size limit for non-Nitro accounts. ShrinkKit’s 10 MB preset aims slightly under the cap so uploads succeed reliably.',
      },
      {
        q: 'Can I compress from inside Apple Photos without opening ShrinkKit first?',
        a: 'Yes. Use ShrinkKit’s Share Sheet Extension directly from Photos or Files.',
      },
    ],
  },
  {
    slug: 'email-25mb-video-compression',
    category: 'sharing',
    badge: 'Email Limit • 25 MB',
    shortTitle: 'Email & Gmail 25 MB',
    title: 'Compress Video for Email & Gmail (Under 25 MB) on iPhone',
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
    slug: 'whatsapp-imessage-video-compression',
    category: 'sharing',
    badge: 'Messaging • WhatsApp',
    shortTitle: 'WhatsApp & iMessage',
    title: 'Compress Videos for WhatsApp & iMessage Without Blurry Re-Encoding',
    excerpt:
      'Messaging apps aggressively crush oversized videos. Pre-compressing cleanly in ShrinkKit preserves sharper motion and faster sends on cellular data.',
    readTime: '3 min read',
    specPill: '1080p / Custom MB',
    specs: [
      { label: 'Resolution', value: '1080p / 720p' },
      { label: 'Target Size', value: 'Custom MB or Smart' },
      { label: 'HDR Handling', value: 'SDR Tone-Mapping' },
      { label: 'Speed', value: 'Hardware Accelerated' },
    ],
    steps: [
      {
        title: 'Pick your video before opening WhatsApp',
        body: 'Pre-compressing avoids WhatsApp’s harsh automatic downscaling.',
      },
      {
        title: 'Choose Smart Compress or a 15–30 MB custom target',
        body: 'Keep 1080p resolution with clean VideoToolbox bitrates.',
      },
      {
        title: 'Convert HDR to SDR if sharing cross-platform',
        body: 'Prevents washed-out colors on older Android phones.',
      },
    ],
    checklist: [
      'Use SDR tone-mapping when sending iPhone Dolby Vision clips to Android chats.',
      'Keep clips under 16–30 MB for fast uploads on 4G/5G.',
    ],
    faqs: [
      {
        q: 'Why do iPhone videos look washed out when sent over WhatsApp?',
        a: 'Some messaging apps strip 10-bit HDR metadata without tone-mapping. ShrinkKit’s HDR-to-SDR composition keeps skin tones and highlights natural.',
      },
    ],
  },
  {
    slug: 'preserve-hdr-dolby-vision-video',
    category: 'formats',
    badge: 'Color & HDR • 10-bit',
    shortTitle: 'Preserve 10-bit HDR',
    title: 'How to Preserve HDR & Dolby Vision When Compressing iPhone Videos',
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
    title: 'HEVC (H.265) vs H.264 on iPhone: Which Codec Should You Pick?',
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
    title: 'How to Keep Original Date, GPS & Albums After Compressing Videos',
    excerpt:
      'Most video compressors reset your shooting date to "Today" and drop GPS & album links. ShrinkKit migrates creationDate, location, Favorites, and albums automatically.',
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
    title: 'How to Free Up iPhone Storage Without Paying for iCloud+',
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
    title: 'How to Shrink Live Photos on iPhone to Save Gigabytes',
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
    title: 'Find & Clean Similar or Duplicate Photos on iPhone Offline',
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
    title: 'Batch Compress iPhone Photos (HEIC & JPG) Locally',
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
    title: 'Convert iPhone Video to GIF or Extract Audio Offline',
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
    title: 'Compress Videos from Files & PhotosPicker Without Full Photo Access',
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
    title: '3-Second Split Preview & Anti-Bloat Guardrails Explained',
    excerpt:
      'Never waste 5 minutes encoding only to find blurry footage or a larger file. Preview 3 seconds side-by-side and let anti-bloat guardrails skip already-optimal clips.',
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
    title: 'Why Offline On-Device Video Compression Beats Cloud Compressors',
    excerpt:
      'Uploading a 2 GB 4K video to a free web compressor takes forever, burns cellular data, and hands your private footage to a third-party server. Here’s why on-device wins.',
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
];

const OVERRIDES: Partial<Record<LocaleCode, Partial<Record<GuideSlug, LocalizedGuideOverride>>>> = {
  'zh-cn': {
    'compress-4k-iphone-video': {
      badge: '视频压缩 • 4K',
      shortTitle: '无损感压缩 4K 视频',
      title: '如何在 iPhone 上高效压缩 4K 视频且保持清晰画质',
      excerpt: '利用 Apple VideoToolbox HEVC 将 4K/60fps 视频体积缩小 70%–85%，完整保留拍摄时间、GPS 与相簿。',
    },
    'discord-10mb-video-compression': {
      badge: '社交限制 • Discord',
      shortTitle: 'Discord 10MB 压缩',
      title: 'iPhone 视频如何一键压缩到 10MB 以内发给 Discord',
      excerpt: '告别反复试错调码率，直接选用 Discord 10MB 预设并通过系统分享菜单直出。',
    },
    'email-25mb-video-compression': {
      badge: '邮件附件 • 25MB',
      shortTitle: '邮件附件 25MB 压缩',
      title: '将 iPhone 视频压缩至 25MB 以内轻松发送邮件与 Gmail',
      excerpt: '精准控制输出体积并采用通用 H.264 编码，确保电脑和网页邮箱都能流畅播放。',
    },
    'whatsapp-imessage-video-compression': {
      badge: '即时通讯 • WhatsApp',
      shortTitle: 'WhatsApp 与 iMessage 压缩',
      title: '避免社交软件二次糊化：WhatsApp 与 iMessage 视频压缩指南',
      excerpt: '提前在本地高质量压缩并转换 SDR，大幅提升发送速度与清晰度。',
    },
    'preserve-hdr-dolby-vision-video': {
      badge: '色彩与 HDR • 10-bit',
      shortTitle: '保留 10-bit HDR 与杜比视界',
      title: '压缩 iPhone 视频时如何保留 HDR 杜比视界不发灰、不过曝',
      excerpt: '支持原生保留 10-bit HDR 或专业 Tone-Mapping 转 SDR，彻底解决压完发灰发紫痛点。',
    },
    'hevc-vs-h264-iphone': {
      badge: '编码对比 • HEVC vs H.264',
      shortTitle: 'HEVC 与 H.264 怎么选',
      title: 'iPhone 视频压缩选 HEVC (H.265) 还是 H.264？',
      excerpt: '省空间归档选 HEVC，跨平台发邮件或老设备兼容选 H.264，一篇看懂差异。',
    },
    'keep-video-metadata-gps-albums': {
      badge: '元数据 • 相簿保留',
      shortTitle: '保留拍摄时间、GPS 与相簿',
      title: '压缩视频后如何保留原拍摄时间、GPS 定位与相簿归属',
      excerpt: '自动迁移 creationDate、位置信息、收藏状态与原相簿，也支持分享时单独抹除 GPS。',
    },
    'free-up-iphone-storage-without-icloud': {
      badge: '空间诊断 • Space Saver',
      shortTitle: '不买 iCloud+ 释放几十 GB',
      title: '不用升级 iCloud+ 也能释放几十 GB iPhone 存储空间',
      excerpt: '批量瘦身 4K 大视频、精简实况照片、清理相似连拍，一次找回大量可用容量。',
    },
    'shrink-live-photos-iphone': {
      badge: '实况瘦身 • Live Photo',
      shortTitle: '批量瘦身 Live Photo',
      title: '批量瘦身 iPhone 实况照片（Live Photo）释放数 GB 空间',
      excerpt: '移除非必要实况照片中的动态视频流，保留高画质静态图与全部拍摄元数据。',
    },
    'clean-similar-duplicate-photos-iphone': {
      badge: '照片清理 • 本地 Vision',
      shortTitle: '清理相似与重复照片',
      title: '离线查找并清理 iPhone 相似连拍与重复照片',
      excerpt: '基于 Apple Vision 本地聚类并智能推荐 Best Shot，安全移入系统最近删除。',
    },
    'batch-compress-photos-heic-jpg': {
      badge: '图片压缩 • HEIC/JPG',
      shortTitle: '批量压缩 HEIC / JPG 照片',
      title: '本地批量压缩 iPhone 照片（HEIC、JPG 与 48MP）',
      excerpt: '支持批量缩小高像素照片与 HDR Gain Map 照片，保留 EXIF 与相簿。',
    },
    'video-to-gif-extract-audio-iphone': {
      badge: '轻量工具 • GIF 与音频',
      shortTitle: '视频转 GIF 与提取音频',
      title: 'iPhone 离线将视频转为 GIF 动图或提取音频',
      excerpt: '无需网页转换器，断网也能快速导出高清 GIF 或 M4A 音频。',
    },
    'compress-without-full-photo-access': {
      badge: '隐私模式 • 零相册权限',
      shortTitle: '无需完整相册权限即可压缩',
      title: '不给完整相册权限，也能用 PhotosPicker 与文件 App 压缩视频',
      excerpt: '完全尊重隐私，支持零权限单选视频或直接导入“文件”App 中的视频。',
    },
    'split-preview-anti-bloat-compression': {
      badge: '画质保障 • 对比与护栏',
      shortTitle: '3 秒卷帘对比与防反向护栏',
      title: '3 秒样片卷帘对比与防反向压缩护栏原理解析',
      excerpt: '压缩前先看 3 秒实时对比，已最优文件自动跳过不浪费电量。',
    },
    'offline-vs-cloud-video-compression': {
      badge: '对比评测 • 本地 vs 云端',
      shortTitle: '本地压缩 vs 在线云端压缩',
      title: '为什么 iPhone 本地离线视频压缩全面胜过在线网页压缩',
      excerpt: '零上传等待、不耗流量、不泄露隐私，且不丢失相簿与时间线。',
    },
  },
  'zh-tw': {
    'compress-4k-iphone-video': {
      badge: '影片壓縮 • 4K',
      shortTitle: '高畫質壓縮 4K 影片',
      title: '如何在 iPhone 上壓縮 4K 影片同時維持清晰畫質',
      excerpt: '透過 Apple VideoToolbox HEVC 將 4K/60fps 影片縮小 70%–85%，完整保留拍攝時間、GPS 與相簿。',
    },
    'discord-10mb-video-compression': {
      badge: '社群限制 • Discord',
      shortTitle: 'Discord 10MB 壓縮',
      title: 'iPhone 影片如何一鍵壓縮到 10MB 以內傳送至 Discord',
    },
    'email-25mb-video-compression': {
      badge: '郵件附件 • 25MB',
      shortTitle: 'Email / Gmail 25MB 壓縮',
      title: '將 iPhone 影片壓縮至 25MB 以內輕鬆寄送 Email 與 Gmail',
    },
    'preserve-hdr-dolby-vision-video': {
      badge: '色彩與 HDR • 10-bit',
      shortTitle: '保留 10-bit HDR 與杜比視界',
      title: '壓縮 iPhone 影片時如何保留 HDR 杜比視界不發灰、不過曝',
    },
    'free-up-iphone-storage-without-icloud': {
      badge: '空間診斷 • Space Saver',
      shortTitle: '不買 iCloud+ 釋放數十 GB',
      title: '不用升級 iCloud+ 也能釋放數十 GB iPhone 儲存空間',
    },
  },
  ja: {
    'compress-4k-iphone-video': {
      badge: '動画圧縮 • 4K',
      shortTitle: '4K動画を綺麗に圧縮',
      title: 'iPhoneの4K動画を画質を保ったまま圧縮する方法',
    },
    'discord-10mb-video-compression': {
      badge: 'SNS制限 • Discord',
      shortTitle: 'Discord 10MB 圧縮',
      title: 'iPhone動画をDiscordの10MB制限以下に圧縮する方法',
    },
    'email-25mb-video-compression': {
      badge: 'メール添付 • 25MB',
      shortTitle: 'メール 25MB 圧縮',
      title: 'Gmailやメール添付向けにiPhone動画を25MB以下へ圧縮',
    },
    'preserve-hdr-dolby-vision-video': {
      badge: 'HDR・色再現 • 10-bit',
      shortTitle: '10-bit HDRを保持',
      title: 'iPhoneのHDR・Dolby Vision動画を白飛びさせず圧縮する方法',
    },
    'free-up-iphone-storage-without-icloud': {
      badge: '容量節約 • Space Saver',
      shortTitle: 'iCloud+なしで容量確保',
      title: 'iCloud+を増量せずにiPhoneの空き容量を数十GB増やす方法',
    },
  },
  ko: {
    'compress-4k-iphone-video': {
      badge: '동영상 압축 • 4K',
      shortTitle: '4K 동영상 고화질 압축',
      title: '아이폰 4K 동영상을 화질 손실 없이 압축하는 방법',
    },
    'discord-10mb-video-compression': {
      badge: '업로드 제한 • Discord',
      shortTitle: 'Discord 10MB 압축',
      title: '아이폰 동영상을 Discord 10MB 이하로 맞추는 방법',
    },
    'email-25mb-video-compression': {
      badge: '이메일 첨부 • 25MB',
      shortTitle: '이메일 25MB 압축',
      title: 'Gmail·이메일 첨부용으로 아이폰 동영상 25MB 이하 압축하기',
    },
    'preserve-hdr-dolby-vision-video': {
      badge: 'HDR 색상 • 10-bit',
      shortTitle: '10-bit HDR 유지',
      title: '아이폰 HDR 및 Dolby Vision 동영상 색감 유지하며 압축하기',
    },
    'free-up-iphone-storage-without-icloud': {
      badge: '저장 공간 • Space Saver',
      shortTitle: 'iCloud+ 없이 용량 확보',
      title: 'iCloud+ 추가 결제 없이 아이폰 저장 공간 수십 GB 확보하기',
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
