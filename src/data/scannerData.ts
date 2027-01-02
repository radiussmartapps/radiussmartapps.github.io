export type ToolkitCategory = 'PDF' | 'Convert' | 'Resize';
export type ToolkitTab = 'All' | ToolkitCategory;

export interface ToolkitItem {
  id: string;
  title: string;
  summary: string;
  categories: ToolkitCategory[];
  keywords: string[];
  iconName:
    | 'merge'
    | 'split'
    | 'compress'
    | 'organize'
    | 'lock'
    | 'unlock'
    | 'watermark'
    | 'numbers'
    | 'forms'
    | 'create'
    | 'docx'
    | 'img2pdf'
    | 'pdf2img'
    | 'zip'
    | 'resizer'
    | 'sigresize';
}

export interface AppScreenshotItem {
  id: string;
  shortLabel: string;
  title: string;
  imageSrc: string;
  imageAlt: string;
  isRawOled?: boolean;
}

export interface FeatureSpotlightItem {
  id: string;
  tabLabel: string;
  heading: string;
  description: string;
  highlights: string[];
  screens: [AppScreenshotItem, AppScreenshotItem];
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export const BRAND_CONFIG = {
  studioName: 'Radius Smart Apps',
  appName: 'Smart Scanner',
  appSubtitle: 'Private On-Device Document & PDF Studio',
  packageId: 'com.radius.smartscanner.cxxlwa',
  supportEmail: 'radius.smartapps@gmail.com',
  canonicalUrl: 'https://radiussmartapps.github.io/',
  googlePlayUrl: 'https://play.google.com/store/apps/details?id=com.radius.smartscanner.cxxlwa',
  googleSiteVerification: 'KxzDOUfYUar16qusn5zCIey9WKOO_1RsEY5d0r8Xs9M',
  admobAppAdsLine: 'google.com, pub-5937245532272825, DIRECT, f08c47fec0942fa0',
  minAndroidSpec: 'Android 7.0+',
  appIconSrc: '/assets/aistudio/media_dc9c637832c83d2049a8b8faa95a356f_dc9c6378.png',
} as const;

export const HERO_TRUST_ITEMS = [
  '100% On-Device',
  'No Account',
  'Zero Broad Permissions',
  '15+ PDF Tools',
] as const;

export const HERO_SHOWCASE_SCREENS: AppScreenshotItem[] = [
  {
    id: 'scan',
    shortLabel: 'Scan',
    title: 'Smart Document Scanner',
    imageSrc: '/assets/aistudio/1_5fd32c29.jpg',
    imageAlt: 'Smart Scanner live camera viewfinder with automatic edge detection',
  },
  {
    id: 'enhance',
    shortLabel: 'Filters',
    title: 'Enhance & Filters',
    imageSrc: '/assets/aistudio/3_1cc36cad.jpg',
    imageAlt: 'Smart Scanner Enhance and Filters studio',
  },
  {
    id: 'sign',
    shortLabel: 'Sign',
    title: 'Sign Documents',
    imageSrc: '/assets/aistudio/4_d1a0a6aa.jpg',
    imageAlt: 'Smart Scanner Signature Studio',
  },
  {
    id: 'ocr',
    shortLabel: 'OCR',
    title: 'Extract Text (OCR)',
    imageSrc: '/assets/aistudio/6_62ac98e2.jpg',
    imageAlt: 'Smart Scanner offline OCR text extraction',
  },
];

export const FEATURE_SPOTLIGHTS: FeatureSpotlightItem[] = [
  {
    id: 'capture',
    tabLabel: 'Scan & Crop',
    heading: 'Instant edge lock & perspective alignment.',
    description:
      'Capture single pages, two-sided ID cards, open books, and multi-page batches with automatic quad corner straightening.',
    highlights: [
      'Document, ID Card, Book & QR scan modes',
      'Sub-pixel 4-corner perspective alignment',
      'Hands-free auto shutter & batch capture',
    ],
    screens: [
      {
        id: 'spot-scan',
        shortLabel: 'Scan',
        title: 'Smart Document Scanner',
        imageSrc: '/assets/aistudio/1_5fd32c29.jpg',
        imageAlt: 'Smart Scanner camera viewfinder locking onto a document',
      },
      {
        id: 'spot-crop',
        shortLabel: 'Crop',
        title: 'Auto-Crop & Align',
        imageSrc: '/assets/aistudio/2_00b9e253.jpg',
        imageAlt: 'Smart Scanner 4-corner auto-crop and perspective tool',
      },
    ],
  },
  {
    id: 'enhance-sign',
    tabLabel: 'Enhance & Sign',
    heading: 'Studio filters & real ink signatures.',
    description:
      'Clean up shadows in one tap and sign contracts directly on your phone without printing.',
    highlights: [
      'Vivid Light, Contrast B&W & Soft Tone filters',
      'Draw, type, or scan signatures from paper',
      'Highlight, annotate & whiteout sensitive lines',
    ],
    screens: [
      {
        id: 'spot-enhance',
        shortLabel: 'Enhance',
        title: 'Enhance & Filters',
        imageSrc: '/assets/aistudio/3_1cc36cad.jpg',
        imageAlt: 'Smart Scanner Vivid Light and Contrast B&W filter presets',
      },
      {
        id: 'spot-sign',
        shortLabel: 'Sign',
        title: 'Sign Documents',
        imageSrc: '/assets/aistudio/4_d1a0a6aa.jpg',
        imageAlt: 'Smart Scanner Signature Studio with Draw, Type, and Scan modes',
      },
    ],
  },
  {
    id: 'ocr-export',
    tabLabel: 'OCR & Export',
    heading: 'Offline text extraction & flexible export.',
    description:
      'Turn scans into editable text with zero internet, then share as compressed or password-locked PDFs.',
    highlights: [
      'Instant offline OCR with email & link detection',
      'One-tap PDF, Image, .TXT, or ZIP export',
      'Built-in compression & password encryption',
    ],
    screens: [
      {
        id: 'spot-ocr',
        shortLabel: 'OCR',
        title: 'Extract Text (OCR)',
        imageSrc: '/assets/aistudio/6_62ac98e2.jpg',
        imageAlt: 'Smart Scanner offline OCR sheet with extracted text and Smart Actions',
      },
      {
        id: 'spot-export',
        shortLabel: 'Export',
        title: 'Easy Share & Export',
        imageSrc: '/assets/aistudio/8_110037a2.jpg',
        imageAlt: 'Smart Scanner export sheet with PDF compression, password lock, and ZIP toggle',
      },
    ],
  },
  {
    id: 'oled-workspace',
    tabLabel: 'Folders & OLED',
    heading: 'Organized folders in Light & True #000000 OLED.',
    description:
      'Keep Invoices, IDs, and Receipts neatly organized locally with native Material 3 Light and pure-black AMOLED themes.',
    highlights: [
      'Color-coded local folders inside private storage',
      'True #000000 OLED Dark Mode for zero eye strain',
      'Unified hub for all 15+ offline PDF & resize tools',
    ],
    screens: [
      {
        id: 'spot-oled-folders',
        shortLabel: 'OLED Folders',
        title: 'True OLED Folders',
        imageSrc: '/assets/aistudio/Screenshot_20270102_213425_Smart_Scanner_2462625a.jpg',
        imageAlt: 'Smart Scanner Folders screen in True OLED Dark Mode',
        isRawOled: true,
      },
      {
        id: 'spot-oled-tools',
        shortLabel: 'OLED Tools',
        title: 'True OLED PDF Studio',
        imageSrc: '/assets/aistudio/Screenshot_20270102_213432_Smart_Scanner_a1209636.jpg',
        imageAlt: 'Smart Scanner Tools hub in True OLED Dark Mode',
        isRawOled: true,
      },
    ],
  },
];

export const TOOLKIT_TABS: { id: ToolkitTab; label: string }[] = [
  { id: 'All', label: 'All' },
  { id: 'PDF', label: 'PDF' },
  { id: 'Convert', label: 'Convert' },
  { id: 'Resize', label: 'Resize' },
];

export const TOOLKIT_ITEMS: ToolkitItem[] = [
  {
    id: 'merge-pdf',
    title: 'Merge PDF',
    summary: 'Combine multiple PDFs in order',
    categories: ['PDF'],
    keywords: ['combine', 'join', 'binder', 'multi-page'],
    iconName: 'merge',
  },
  {
    id: 'split-pages',
    title: 'Split Pages',
    summary: 'Extract custom page ranges',
    categories: ['PDF'],
    keywords: ['extract', 'range', 'separate', 'divide'],
    iconName: 'split',
  },
  {
    id: 'compress-pdf',
    title: 'Compress PDF',
    summary: 'Exact target-KB size solver',
    categories: ['PDF', 'Resize'],
    keywords: ['kb', 'mb', 'shrink', 'reduce size', 'portal', 'optimize'],
    iconName: 'compress',
  },
  {
    id: 'organize-pages',
    title: 'Organize Pages',
    summary: 'Reorder, rotate & delete pages',
    categories: ['PDF'],
    keywords: ['reorder', 'rotate', 'delete page', 'rearrange'],
    iconName: 'organize',
  },
  {
    id: 'protect-pdf',
    title: 'Protect PDF',
    summary: 'Local password encryption',
    categories: ['PDF'],
    keywords: ['encrypt', 'security', 'lock', 'password', 'aes'],
    iconName: 'lock',
  },
  {
    id: 'unlock-pdf',
    title: 'Unlock PDF',
    summary: 'Remove password prompts',
    categories: ['PDF'],
    keywords: ['decrypt', 'remove password', 'open'],
    iconName: 'unlock',
  },
  {
    id: 'watermark-studio',
    title: 'Watermark',
    summary: 'Custom text stamps & opacity',
    categories: ['PDF'],
    keywords: ['stamp', 'confidential', 'draft', 'overlay'],
    iconName: 'watermark',
  },
  {
    id: 'page-numbers',
    title: 'Page Numbers',
    summary: 'Clean header or footer numbering',
    categories: ['PDF'],
    keywords: ['pagination', 'footer', 'header', 'index'],
    iconName: 'numbers',
  },
  {
    id: 'fillable-forms-markup',
    title: 'Forms & Markup',
    summary: 'Fill fields, highlight & annotate',
    categories: ['PDF'],
    keywords: ['form', 'annotate', 'highlight', 'whiteout', 'sign'],
    iconName: 'forms',
  },
  {
    id: 'create-pdf',
    title: 'Create PDF',
    summary: 'Author clean PDFs from text',
    categories: ['Convert'],
    keywords: ['new pdf', 'notes', 'text to pdf', 'write'],
    iconName: 'create',
  },
  {
    id: 'docx-to-pdf',
    title: 'Word to PDF',
    summary: 'Offline .docx conversion',
    categories: ['Convert'],
    keywords: ['word', 'docx', 'document', 'office', 'text'],
    iconName: 'docx',
  },
  {
    id: 'images-to-pdf',
    title: 'Images to PDF',
    summary: 'Compile photos into A4 PDFs',
    categories: ['Convert'],
    keywords: ['jpg to pdf', 'png to pdf', 'gallery', 'photos'],
    iconName: 'img2pdf',
  },
  {
    id: 'pdf-to-images',
    title: 'PDF to Image',
    summary: 'High-DPI PNG/JPG & long stitch',
    categories: ['Convert'],
    keywords: ['pdf to jpg', 'pdf to png', 'long image', 'stitch'],
    iconName: 'pdf2img',
  },
  {
    id: 'zip-archive',
    title: 'ZIP Archive',
    summary: 'Bundle files into one .zip',
    categories: ['Convert'],
    keywords: ['zip', 'archive', 'bundle', 'package'],
    iconName: 'zip',
  },
  {
    id: 'photo-doc-resizer',
    title: 'Photo Resizer',
    summary: 'Exact px, cm, DPI & target KB',
    categories: ['Resize'],
    keywords: ['passport', 'exam', 'dpi', 'pixels', 'kb', 'dimensions'],
    iconName: 'resizer',
  },
  {
    id: 'signature-resizer',
    title: 'Signature Resizer',
    summary: 'Clean ink & 10–50 KB portal export',
    categories: ['Resize'],
    keywords: ['signature', 'ink', 'portal', '140x60', '20kb'],
    iconName: 'sigresize',
  },
];

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: 'cloud-uploads',
    question: 'Are my scans or PDFs ever uploaded to a server?',
    answer:
      'Never. Every scan, OCR extraction, signature, and encrypted PDF stays 100% on your Android phone until you tap Share or Export.',
  },
  {
    id: 'photo-picker',
    question: 'Does Smart Scanner require broad storage permissions?',
    answer:
      'No. It uses Android’s system Photo Picker and Document Picker, opening only the exact file you choose.',
  },
  {
    id: 'offline-ocr-tools',
    question: 'Do OCR and the PDF tools work without internet?',
    answer:
      'Yes. Scanning, filters, OCR, signatures, Word conversion, exact-KB compression, and password locking all run completely offline.',
  },
  {
    id: 'ads-and-consent',
    question: 'How is the app free, and how do I manage ad privacy?',
    answer:
      'Smart Scanner is free and supported by Google AdMob. You can update consent anytime in Settings → Privacy and ads.',
  },
];
