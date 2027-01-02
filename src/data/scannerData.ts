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
  step: string;
  shortLabel: string;
  title: string;
  caption: string;
  imageSrc: string;
  imageAlt: string;
  group: 'capture' | 'edit' | 'manage';
}

export interface OledScreenItem {
  id: string;
  title: string;
  caption: string;
  imageSrc: string;
  imageAlt: string;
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
  'No Account Needed',
  'Zero Broad Permissions',
  '15+ Offline PDF Tools',
] as const;

export const WORKFLOW_SCREENSHOTS: AppScreenshotItem[] = [
  {
    id: 'scan',
    step: '01',
    shortLabel: 'Scan',
    title: 'Smart Document Scanner',
    caption: 'Live auto-edge lock for Documents, ID Cards, Books & OCR.',
    imageSrc: '/assets/aistudio/1_5fd32c29.jpg',
    imageAlt: 'Smart Scanner live camera viewfinder with automatic green document edge detection',
    group: 'capture',
  },
  {
    id: 'crop',
    step: '02',
    shortLabel: 'Crop',
    title: 'Auto-Crop & Align',
    caption: 'Precision quad corner handles and instant perspective correction.',
    imageSrc: '/assets/aistudio/2_00b9e253.jpg',
    imageAlt: 'Smart Scanner Auto-Crop and Align screen with four corner perspective handles',
    group: 'capture',
  },
  {
    id: 'enhance',
    step: '03',
    shortLabel: 'Enhance',
    title: 'Enhance & Filters',
    caption: 'Vivid Light, Contrast B&W, Soft Tone & fine intensity presets.',
    imageSrc: '/assets/aistudio/3_1cc36cad.jpg',
    imageAlt: 'Smart Scanner Enhance and Filters studio showing Vivid Light and Contrast B&W presets',
    group: 'edit',
  },
  {
    id: 'sign',
    step: '04',
    shortLabel: 'Sign',
    title: 'Sign Documents',
    caption: 'Draw, type, or scan real ink signatures and markup pages.',
    imageSrc: '/assets/aistudio/4_d1a0a6aa.jpg',
    imageAlt: 'Smart Scanner Signature Studio with Draw, Type, and Scan tabs',
    group: 'edit',
  },
  {
    id: 'ocr',
    step: '05',
    shortLabel: 'OCR',
    title: 'Extract Text (OCR)',
    caption: 'Offline text extraction with Smart Actions, copy & .TXT export.',
    imageSrc: '/assets/aistudio/6_62ac98e2.jpg',
    imageAlt: 'Smart Scanner offline OCR sheet showing extracted text, word count, and Smart Actions',
    group: 'edit',
  },
  {
    id: 'tools',
    step: '06',
    shortLabel: 'Tools',
    title: 'All-in-One PDF Tools',
    caption: 'Merge, Split, Compress, Organize, Watermark, Lock & Convert.',
    imageSrc: '/assets/aistudio/7_df0fa467.jpg',
    imageAlt: 'Smart Scanner All-in-One PDF Tools hub in Light Mode',
    group: 'manage',
  },
  {
    id: 'folders',
    step: '07',
    shortLabel: 'Folders',
    title: 'Secure File Manager',
    caption: 'Organize Invoices, IDs, Receipts & Work inside local storage.',
    imageSrc: '/assets/aistudio/5_00ad7f2e.jpg',
    imageAlt: 'Smart Scanner Secure File Manager showing color-coded local folders',
    group: 'manage',
  },
  {
    id: 'export',
    step: '08',
    shortLabel: 'Export',
    title: 'Easy Share & Export',
    caption: 'Export PDF, Image, or ZIP with compression and password lock.',
    imageSrc: '/assets/aistudio/8_110037a2.jpg',
    imageAlt: 'Smart Scanner export sheet with PDF/Image toggle, compression, password protection, and ZIP packaging',
    group: 'manage',
  },
];

export const HERO_SHOWCASE_SCREENS: AppScreenshotItem[] = [
  WORKFLOW_SCREENSHOTS[0], // Scan
  WORKFLOW_SCREENSHOTS[1], // Crop
  WORKFLOW_SCREENSHOTS[2], // Enhance
  WORKFLOW_SCREENSHOTS[3], // Sign
  WORKFLOW_SCREENSHOTS[4], // OCR
  WORKFLOW_SCREENSHOTS[7], // Export
];

export const OLED_SHOWCASE_SCREENS: OledScreenItem[] = [
  {
    id: 'oled-folders',
    title: 'Private Folders',
    caption: 'Color-coded local workspace on pure #000000 AMOLED.',
    imageSrc: '/assets/aistudio/Screenshot_20270102_213425_Smart_Scanner_2462625a.jpg',
    imageAlt: 'Smart Scanner Folders screen in True OLED Dark Mode',
  },
  {
    id: 'oled-pdf-studio',
    title: 'Import, Resize & PDF Studio',
    caption: 'Photo, PDF & Word import alongside offline PDF tools.',
    imageSrc: '/assets/aistudio/Screenshot_20270102_213432_Smart_Scanner_a1209636.jpg',
    imageAlt: 'Smart Scanner Tools hub top view in True OLED Dark Mode showing Import, Create PDF, Resize, and PDF Studio',
  },
  {
    id: 'oled-security-scan',
    title: 'Security & Smart Scan',
    caption: 'Protect, Unlock, Signature, ZIP, QR & dedicated scan modes.',
    imageSrc: '/assets/aistudio/Screenshot_20270102_213440_Smart_Scanner_c471b4e6.jpg',
    imageAlt: 'Smart Scanner Tools hub showing Security & Export and Smart Scan modes in True OLED Dark Mode',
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
    summary: 'Combine multiple PDFs and scans in custom order.',
    categories: ['PDF'],
    keywords: ['combine', 'join', 'binder', 'multi-page'],
    iconName: 'merge',
  },
  {
    id: 'split-pages',
    title: 'Split Pages',
    summary: 'Extract custom ranges or burst pages into separate files.',
    categories: ['PDF'],
    keywords: ['extract', 'range', 'separate', 'divide'],
    iconName: 'split',
  },
  {
    id: 'compress-pdf',
    title: 'Compress PDF (Exact KB)',
    summary: 'Shrink PDFs to strict target KB or MB portal limits.',
    categories: ['PDF', 'Resize'],
    keywords: ['kb', 'mb', 'shrink', 'reduce size', 'portal', 'optimize'],
    iconName: 'compress',
  },
  {
    id: 'organize-pages',
    title: 'Organize Pages',
    summary: 'Drag to reorder, rotate 90°, or delete pages visually.',
    categories: ['PDF'],
    keywords: ['reorder', 'rotate', 'delete page', 'rearrange'],
    iconName: 'organize',
  },
  {
    id: 'protect-pdf',
    title: 'Protect PDF',
    summary: 'Encrypt confidential PDFs with a local password.',
    categories: ['PDF'],
    keywords: ['encrypt', 'security', 'lock', 'password', 'aes'],
    iconName: 'lock',
  },
  {
    id: 'unlock-pdf',
    title: 'Unlock PDF',
    summary: 'Remove password prompts from PDFs you own.',
    categories: ['PDF'],
    keywords: ['decrypt', 'remove password', 'open'],
    iconName: 'unlock',
  },
  {
    id: 'watermark-studio',
    title: 'Watermark',
    summary: 'Stamp diagonal or tiled text overlays with custom opacity.',
    categories: ['PDF'],
    keywords: ['stamp', 'confidential', 'draft', 'overlay'],
    iconName: 'watermark',
  },
  {
    id: 'page-numbers',
    title: 'Page Numbers',
    summary: 'Add clean header or footer numbering across documents.',
    categories: ['PDF'],
    keywords: ['pagination', 'footer', 'header', 'index'],
    iconName: 'numbers',
  },
  {
    id: 'fillable-forms-markup',
    title: 'Forms & Markup',
    summary: 'Fill PDF fields, highlight text, annotate, or whiteout.',
    categories: ['PDF'],
    keywords: ['form', 'annotate', 'highlight', 'whiteout', 'sign'],
    iconName: 'forms',
  },
  {
    id: 'create-pdf',
    title: 'Create PDF',
    summary: 'Author clean A4 or Letter PDFs from notes and text.',
    categories: ['Convert'],
    keywords: ['new pdf', 'notes', 'text to pdf', 'write'],
    iconName: 'create',
  },
  {
    id: 'docx-to-pdf',
    title: 'Word (.docx) to PDF',
    summary: 'Convert Word documents into crisp PDFs offline.',
    categories: ['Convert'],
    keywords: ['word', 'docx', 'document', 'office', 'text'],
    iconName: 'docx',
  },
  {
    id: 'images-to-pdf',
    title: 'Images to PDF',
    summary: 'Compile selected photos into framed multi-page PDFs.',
    categories: ['Convert'],
    keywords: ['jpg to pdf', 'png to pdf', 'gallery', 'photos'],
    iconName: 'img2pdf',
  },
  {
    id: 'pdf-to-images',
    title: 'PDF to Image',
    summary: 'Export pages as crisp PNG/JPG or one continuous long image.',
    categories: ['Convert'],
    keywords: ['pdf to jpg', 'pdf to png', 'long image', 'stitch'],
    iconName: 'pdf2img',
  },
  {
    id: 'zip-archive',
    title: 'ZIP Archive',
    summary: 'Bundle multiple PDFs and scans into one .zip package.',
    categories: ['Convert'],
    keywords: ['zip', 'archive', 'bundle', 'package'],
    iconName: 'zip',
  },
  {
    id: 'photo-doc-resizer',
    title: 'Photo & Doc Resizer',
    summary: 'Resize to exact px, cm/mm, 150–600 DPI, and target KB.',
    categories: ['Resize'],
    keywords: ['passport', 'exam', 'dpi', 'pixels', 'kb', 'dimensions'],
    iconName: 'resizer',
  },
  {
    id: 'signature-resizer',
    title: 'Signature Resizer',
    summary: 'Clean paper ink and export to exact portal px & 10–50 KB.',
    categories: ['Resize'],
    keywords: ['signature', 'ink', 'portal', '140x60', '20kb'],
    iconName: 'sigresize',
  },
];

export const PRIVACY_COMPARISON_ROWS = [
  {
    dimension: 'Scanning & OCR',
    smartScanner: '100% local on Android hardware',
    typicalCloudApp: 'Uploaded to remote cloud servers',
  },
  {
    dimension: 'Account Required',
    smartScanner: 'None — instant access',
    typicalCloudApp: 'Mandatory login or email wall',
  },
  {
    dimension: 'Storage Access',
    smartScanner: 'System Photo Picker (selected files only)',
    typicalCloudApp: 'Broad gallery or all-files read access',
  },
  {
    dimension: 'Signatures & Locks',
    smartScanner: 'Private local app sandbox only',
    typicalCloudApp: 'Synced to third-party cloud storage',
  },
] as const;

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: 'cloud-uploads',
    question: 'Are my scans or PDFs ever uploaded to a server?',
    answer:
      'Never. Every scan, OCR extraction, signature, and encrypted PDF runs 100% locally on your Android phone and leaves only when you tap Share or Export.',
  },
  {
    id: 'photo-picker',
    question: 'Why are no broad gallery or storage permissions needed?',
    answer:
      'Smart Scanner uses Android’s official Photo Picker and Document Picker, opening only the specific file you select.',
  },
  {
    id: 'offline-ocr-tools',
    question: 'Do OCR and all 15+ PDF tools work offline?',
    answer:
      'Yes. Scanning, filters, OCR, signatures, Word-to-PDF, exact-KB compression, password locking, and resizing work without internet.',
  },
  {
    id: 'exact-kb-resizer',
    question: 'How does exact-KB compression and resizing work?',
    answer:
      'Set a target KB ceiling alongside exact pixel, mm/cm, or DPI dimensions for passport, signature, and government portal uploads.',
  },
  {
    id: 'ads-and-consent',
    question: 'How is the app free, and how do I manage ad privacy?',
    answer:
      'Smart Scanner is free and supported by Google AdMob. Manage consent anytime in Settings → Privacy and ads → Manage ad privacy choices.',
  },
  {
    id: 'backups-and-deletion',
    question: 'Where are files stored, and how do I delete them?',
    answer:
      'Files stay in isolated app storage (com.radius.smartscanner.cxxlwa). Export anytime, or delete scans and uninstall to erase local data permanently.',
  },
];
