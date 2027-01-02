export type ToolkitCategory = 'PDF' | 'Convert' | 'Resize';
export type ToolkitTab = 'All' | ToolkitCategory;

export interface ToolkitItem {
  id: string;
  title: string;
  summary: string;
  specNote: string;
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

export interface PhoneScreenItem {
  id: 'camera' | 'enhance' | 'hub' | 'library' | 'ocr';
  shortLabel: string;
  title: string;
  caption: string;
  specLine: string;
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
  minAndroidSpec: 'Android 7.0+ (API 24+)',
} as const;

export const HERO_TRUST_ITEMS = [
  '100% On-Device Processing',
  'No Account Required',
  'Zero Broad Storage Permissions',
  '15+ Offline PDF Tools',
] as const;

export const PHONE_SCREENS: PhoneScreenItem[] = [
  {
    id: 'camera',
    shortLabel: 'Camera',
    title: 'Live Auto-Edge Camera',
    caption: 'Real-time quad edge lock, perspective straightening, ID front/back framing, and batch multi-page capture.',
    specLine: 'Auto-Capture · Perspective Dewarp · ID & Book Modes',
  },
  {
    id: 'enhance',
    shortLabel: 'Enhance',
    title: 'Enhance & Signature Studio',
    caption: 'Remove desk shadows with Magic Color or Crisp B&W, highlight clauses, and place real extracted ink signatures.',
    specLine: 'Magic Color · Tone Sliders · Ink Signature Extraction',
  },
  {
    id: 'hub',
    shortLabel: 'PDF Hub',
    title: '15+ Offline PDF Tools Hub',
    caption: 'Merge, split, exact-KB compress, password-protect, convert Word (.docx), and resize documents without cloud queues.',
    specLine: 'Local Engine · Target KB Solver · Zero Upload Limits',
  },
  {
    id: 'library',
    shortLabel: 'Library',
    title: 'Private Files Library',
    caption: 'Organize scans into local folders with instant offline title & OCR search inside your private Android app sandbox.',
    specLine: 'Local Folders · Instant Search · Password-Locked PDFs',
  },
  {
    id: 'ocr',
    shortLabel: 'OLED OCR',
    title: 'OLED Dark Mode OCR & Reader',
    caption: 'Extract editable text with zero internet and read long PDFs comfortably in True #000000 OLED Night, Sepia, or Day themes.',
    specLine: 'Offline Text Recognition · True OLED #000000 · Fillable Forms',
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
    summary: 'Combine multiple scanned documents and imported PDFs into one ordered file locally on your phone.',
    specNote: 'Multi-file order · Zero file-count upload caps',
    categories: ['PDF'],
    keywords: ['combine', 'join', 'binder', 'multi-page'],
    iconName: 'merge',
  },
  {
    id: 'split-pages',
    title: 'Split Pages',
    summary: 'Extract custom page ranges or split multi-page PDFs into separate standalone documents in seconds.',
    specNote: 'Custom ranges · Single-page burst mode',
    categories: ['PDF'],
    keywords: ['extract', 'range', 'separate', 'divide'],
    iconName: 'split',
  },
  {
    id: 'compress-pdf',
    title: 'Compress PDF (Exact KB Solver)',
    summary: 'Shrink large PDFs to an exact target KB or MB ceiling for strict government, university, and job portals.',
    specNote: 'Iterative target-KB solver · Live size preview',
    categories: ['PDF', 'Resize'],
    keywords: ['kb', 'mb', 'shrink', 'reduce size', 'portal', 'optimize'],
    iconName: 'compress',
  },
  {
    id: 'organize-pages',
    title: 'Organize Pages',
    summary: 'Visually drag to reorder pages, rotate 90° steps, duplicate sheets, or remove unwanted pages from any PDF.',
    specNote: 'Thumbnail grid · Rotate & reorder',
    categories: ['PDF'],
    keywords: ['reorder', 'rotate', 'delete page', 'rearrange'],
    iconName: 'organize',
  },
  {
    id: 'protect-pdf',
    title: 'Password Protect PDF',
    summary: 'Encrypt confidential contracts, IDs, and tax statements with standard PDF password protection before sharing.',
    specNote: 'Local encryption · Password never transmitted',
    categories: ['PDF'],
    keywords: ['encrypt', 'security', 'lock', 'password', 'aes'],
    iconName: 'lock',
  },
  {
    id: 'unlock-pdf',
    title: 'Unlock PDF',
    summary: 'Remove repeated password prompts from protected PDFs you own after verifying the password locally.',
    specNote: 'On-device decryption · Instant clean save',
    categories: ['PDF'],
    keywords: ['decrypt', 'remove password', 'open'],
    iconName: 'unlock',
  },
  {
    id: 'watermark-studio',
    title: 'Watermark Studio',
    summary: 'Apply custom diagonal or tiled text watermarks ("CONFIDENTIAL", "COPY") with adjustable opacity and color.',
    specNote: 'Custom text · Opacity, angle & tiling',
    categories: ['PDF'],
    keywords: ['stamp', 'confidential', 'draft', 'overlay'],
    iconName: 'watermark',
  },
  {
    id: 'page-numbers',
    title: 'Page Numbers',
    summary: 'Insert clean header or footer numbering across reports and legal filings with customizable position and format.',
    specNote: 'Page X of Y · Header & footer alignment',
    categories: ['PDF'],
    keywords: ['pagination', 'footer', 'header', 'index'],
    iconName: 'numbers',
  },
  {
    id: 'fillable-forms-markup',
    title: 'Fillable PDF Forms & Markup',
    summary: 'Fill interactive PDF form fields, highlight text, add ink annotations, or whiteout sensitive lines offline.',
    specNote: 'AcroForm support · Highlight & whiteout',
    categories: ['PDF'],
    keywords: ['form', 'annotate', 'highlight', 'whiteout', 'sign'],
    iconName: 'forms',
  },
  {
    id: 'create-pdf',
    title: 'Create PDF Studio',
    summary: 'Author clean multi-page PDF documents from scratch, structured notes, or clipboard text without external editors.',
    specNote: 'A4 & Letter layouts · Clean typography',
    categories: ['Convert'],
    keywords: ['new pdf', 'notes', 'text to pdf', 'write'],
    iconName: 'create',
  },
  {
    id: 'docx-to-pdf',
    title: 'Word (.docx) to PDF',
    summary: 'Convert Microsoft Word (.docx) and plain text documents into crisp, share-ready PDFs completely on-device.',
    specNote: 'Direct .docx rendering · Offline conversion',
    categories: ['Convert'],
    keywords: ['word', 'docx', 'document', 'office', 'text'],
    iconName: 'docx',
  },
  {
    id: 'images-to-pdf',
    title: 'Images to PDF',
    summary: 'Select photos via Android Photo Picker and compile them into framed A4, Letter, or original-aspect PDFs.',
    specNote: 'Zero-permission Photo Picker · Margin control',
    categories: ['Convert'],
    keywords: ['jpg to pdf', 'png to pdf', 'gallery', 'photos'],
    iconName: 'img2pdf',
  },
  {
    id: 'pdf-to-images',
    title: 'PDF to Images & Long Image',
    summary: 'Export PDF pages as high-resolution PNG/JPEG images or stitch pages into one continuous vertical long image.',
    specNote: 'High-DPI export · Seamless vertical stitch',
    categories: ['Convert'],
    keywords: ['pdf to jpg', 'pdf to png', 'long image', 'stitch'],
    iconName: 'pdf2img',
  },
  {
    id: 'zip-archive',
    title: 'ZIP Archive Studio',
    summary: 'Bundle multiple PDFs, scanned batches, and resized images into a single clean .zip file for email or portal upload.',
    specNote: 'Multi-document packaging · One-tap share',
    categories: ['Convert'],
    keywords: ['zip', 'archive', 'bundle', 'package'],
    iconName: 'zip',
  },
  {
    id: 'photo-doc-resizer',
    title: 'Photo & Document Resizer',
    summary: 'Resize passport photos, exam uploads, and scanned pages to exact pixel, mm/cm, DPI, and target KB specifications.',
    specNote: 'Exact px / cm / 150–600 DPI & target KB',
    categories: ['Resize'],
    keywords: ['passport', 'exam', 'dpi', 'pixels', 'kb', 'dimensions'],
    iconName: 'resizer',
  },
  {
    id: 'signature-resizer',
    title: 'Signature Resizer & Cleaner',
    summary: 'Extract ink signatures from paper and export to exact portal pixel dimensions and strict 10–50 KB limits.',
    specNote: 'Paper background cleanup · Exact px & KB',
    categories: ['Resize'],
    keywords: ['signature', 'ink', 'portal', '140x60', '20kb'],
    iconName: 'sigresize',
  },
];

export const PRIVACY_COMPARISON_ROWS = [
  {
    dimension: 'Document & OCR Processing',
    smartScanner: '100% local on your Android CPU/NPU — zero cloud servers',
    typicalCloudApp: 'Uploaded to remote servers for OCR or PDF conversion',
  },
  {
    dimension: 'Account & Login Requirement',
    smartScanner: 'None — open and scan immediately with zero sign-up',
    typicalCloudApp: 'Mandatory account registration or email wall',
  },
  {
    dimension: 'Storage Permission Scope',
    smartScanner: 'Official Android Photo Picker — zero broad all-files access',
    typicalCloudApp: 'Requests broad gallery or full storage read permissions',
  },
  {
    dimension: 'Signatures & PDF Passwords',
    smartScanner: 'Kept strictly in private device sandbox & local memory',
    typicalCloudApp: 'Synced or cached in third-party cloud workspaces',
  },
] as const;

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: 'cloud-uploads',
    question: 'Are my scanned documents, ID cards, or PDFs ever uploaded to a server?',
    answer:
      'Never. Radius Smart Apps does not operate document storage or cloud OCR servers. Every scan, ID card layout, extracted OCR text block, ink signature, and password-protected PDF is processed and stored 100% locally on your Android device. Files only leave your phone when you explicitly export or tap Android Share.',
  },
  {
    id: 'photo-picker',
    question: 'Why does Smart Scanner not ask for broad "All Files" or gallery permissions?',
    answer:
      'Smart Scanner uses Android’s official system Photo Picker and Document Picker. Instead of granting an app access to your entire photo library, Android only passes the specific image, PDF, or Word (.docx) file you explicitly select for that task.',
  },
  {
    id: 'offline-ocr-tools',
    question: 'Do OCR text recognition and the 15+ PDF tools work completely offline?',
    answer:
      'Yes. Edge detection, Magic Color enhancement, on-device OCR text extraction, Signature Studio, PDF merging, splitting, exact-KB compression, password locking, Word (.docx) to PDF conversion, and photo/signature resizing all run locally without an internet connection.',
  },
  {
    id: 'exact-kb-resizer',
    question: 'How does exact KB compression and resizing work for passport or exam portals?',
    answer:
      'Both Compress PDF and the Photo/Document/Signature Resizer include an on-device target-KB solver alongside exact pixel, millimeter/centimeter, and DPI presets. You can specify a strict ceiling (such as 20 KB for a signature, 50 KB for a passport photo, or 300 KB for a multi-page PDF) and preview clarity before saving.',
  },
  {
    id: 'ads-and-consent',
    question: 'How is Smart Scanner free, and how can I manage advertising privacy choices?',
    answer:
      'Smart Scanner is free to use and supported by Google AdMob banner and occasional interstitial ads. Where applicable (including the EEA, UK, Switzerland, and U.S. states), Google’s User Messaging Platform (UMP) lets you choose your consent preferences. You can review or change your choice anytime inside Smart Scanner via Settings → Privacy and ads → Manage ad privacy choices.',
  },
  {
    id: 'backups-and-deletion',
    question: 'Where are my files stored, and how do I back them up or delete them?',
    answer:
      'Your workspace folders and scans live in Android’s private app storage (com.radius.smartscanner.cxxlwa), isolated from other apps. You can export PDFs, images, or ZIP archives to any folder or backup service you choose, and deleting a scan—or uninstalling the app—permanently removes local app data from your device.',
  },
];
