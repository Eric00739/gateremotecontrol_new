import { illustratedBlogPhotos } from './generated-visuals';

export type BlogInlineLink = {
  text: string;
  href: string;
};

export type BlogPostContentBlock =
  | { type: 'heading'; text: string; id?: string }
  | { type: 'paragraph'; text: string; links?: BlogInlineLink[] }
  | { type: 'list'; items: string[] }
  | { type: 'callout'; title?: string; text: string }
  | { type: 'quote'; text: string }
  | { type: 'image'; src: string; alt: string; caption?: string; srcSet?: string };

export type BlogPostMeta = {
  title: string;
  seoTitle?: string;
  category: string;
  excerpt: string;
  slug: string;
  author?: string;
  publishedAt?: string;
  updatedAt?: string;
  featured?: boolean;
  readTime?: string;
  image?: string;
  imageAlt?: string;
  thumbnail?: string;
  imageSrcSet?: string;
  imageCaption?: string;
  relatedSlugs?: string[];
};

export const blogCategories = [
  { key: 'all', label: 'All' },
  { key: 'rf-engineering', label: 'RF Engineering' },
  { key: 'compatibility', label: 'Compatibility' },
  { key: 'rolling-code', label: 'Rolling Code' },
  { key: 'oem-odm', label: 'OEM/ODM' },
  { key: 'buyer-checklist', label: 'Buyer Checklist' },
  { key: 'troubleshooting', label: 'Troubleshooting' },
];

/** Topic hubs with descriptions and article counts for display */
export const topicHubs = [
  {
    key: 'compatibility',
    label: 'Compatibility Guides',
    description: 'Identify remote models, frequencies, chips, and compatible replacement solutions.',
    icon: 'puzzle',
    articleCount: 0,
  },
  {
    key: 'rolling-code',
    label: 'Rolling Code & Fixed Code',
    description: 'Understand different coding systems and how they affect remote compatibility.',
    icon: 'shield',
    articleCount: 0,
  },
  {
    key: 'brand',
    label: 'Brand Compatibility',
    description: 'Compatibility references for FAAC, BFT, Nice, CAME, LiftMaster, DoorHan and more.',
    icon: 'layers',
    articleCount: 0,
  },
  {
    key: 'oem-odm',
    label: 'OEM / ODM Development',
    description: 'Custom remote control development, housing, PCB, frequency and protocol solutions.',
    icon: 'cpu',
    articleCount: 0,
  },
  {
    key: 'buyer-checklist',
    label: 'Buyer Checklist',
    description: 'What buyers should send before RF matching, sample testing, or custom development.',
    icon: 'clipboard',
    articleCount: 0,
  },
  {
    key: 'troubleshooting',
    label: 'Troubleshooting',
    description: 'Common remote matching problems and practical solutions.',
    icon: 'wrench',
    articleCount: 0,
  },
];

/** Brands for the Brand Compatibility Index */
export const compatibilityBrands = [
  { label: 'FAAC', href: '/compatibility/faac', description: 'XT, SLH, TNA, 868 MHz systems and more' },
  { label: 'BFT', href: '/compatibility/bft', description: 'MITTO, CLONIX, Deimos, and B-Lo series' },
  { label: 'Nice', href: '/compatibility/nice', description: 'FLO, SMILO, ONE, and Era series' },
  { label: 'CAME', href: '/compatibility/came', description: 'TOP, TWIN, and 433 MHz gate systems' },
  { label: 'LiftMaster', href: '/compatibility/liftmaster', description: 'Security+ and Security+ 2.0 series' },
  { label: 'DoorHan', href: '/compatibility/doorhan', description: 'Transmitter series and rolling code systems' },
  { label: 'Alutech', href: '/compatibility/alutech', description: 'AT-4N, TR-1000, and 433 MHz series' },
  { label: 'Beninca', href: '/compatibility/beninca', description: 'BULL, DASH, and 433 MHz gate systems' },
  { label: 'Genius', href: '/compatibility/genius', description: 'BRAVO, SPARK, and 433 MHz systems' },
  { label: 'Marantec', href: '/compatibility/marantec', description: 'DigiCode, Comfort, and 40 MHz series' },
];

/** Popular / evergreen guide slugs */
export const popularGuides = [
  'circuits-dont-act-good-enough-transmitter-modules',
  'rf-remote-control-concurrency-anti-collision',
  'why-universal-remote-cannot-copy',
];

export const blogPosts: BlogPostMeta[] = [
  {
    title: 'RF Remote Control Modules Explained: ASK vs FSK and Receiver Types',
    seoTitle: 'RF Remote Modules: ASK vs FSK & Receiver Types',
    category: 'rf-engineering',
    excerpt: 'Compare ASK/OOK vs FSK and superheterodyne vs super-regenerative receivers to choose the right RF remote control module for range, noise, and cost.',
    slug: 'rf-remote-control-module-types',
    author: 'Eric Huang',
    publishedAt: '2026-11-29',
    readTime: '12 min read',
    image: '/images/blog/rf-remote-control-module-types/rf-module-types-overview.webp',
    thumbnail: '/images/blog/rf-remote-control-module-types/rf-module-types-overview-320.webp',
    imageSrcSet: '/images/blog/rf-remote-control-module-types/rf-module-types-overview-320.webp 320w, /images/blog/rf-remote-control-module-types/rf-module-types-overview-640.webp 640w, /images/blog/rf-remote-control-module-types/rf-module-types-overview.webp 1024w',
    imageAlt: 'Visual overview comparing ASK/OOK vs FSK modulation waveforms, super-regenerative vs superheterodyne receiver architectures, and a 433.92 MHz RF receiver module',
    imageCaption: 'Overview of RF remote control module modulation schemes, receiver architectures, and a 433.92 MHz superheterodyne receiver module.',
    relatedSlugs: [
      'rf-receiver-module-selection-parameters',
      'rf-receiver-sensitivity-range-spec',
      'how-to-choose-oem-remote-control-supplier',
    ],
  },
  {
    title: 'How to Choose an OEM Remote Control Supplier: A 12-Point Audit Checklist',
    seoTitle: 'How to Choose an OEM Remote Control Supplier',
    category: 'oem-odm',
    excerpt: 'Use this 12-point audit checklist to evaluate an OEM remote control supplier on RF compatibility, QC, customization, compliance, pricing, and delivery.',
    slug: 'how-to-choose-oem-remote-control-supplier',
    author: 'Eric Huang',
    publishedAt: '2026-11-29',
    readTime: '12 min read',
    image: '/images/blog/how-to-choose-oem-remote-control-supplier/oem-supplier-audit-checklist.webp',
    thumbnail: '/images/blog/how-to-choose-oem-remote-control-supplier/oem-supplier-audit-checklist-320.webp',
    imageSrcSet: '/images/blog/how-to-choose-oem-remote-control-supplier/oem-supplier-audit-checklist-320.webp 320w, /images/blog/how-to-choose-oem-remote-control-supplier/oem-supplier-audit-checklist-640.webp 640w, /images/blog/how-to-choose-oem-remote-control-supplier/oem-supplier-audit-checklist.webp 1024w',
    imageAlt: 'Infographic summarizing the 12-point OEM remote control supplier audit checklist covering RF specialization, compatibility, customization, components, QC, RF testing, samples, lead time, MOQ, compliance, packaging, and after-sales support',
    imageCaption: 'Quick-reference summary of the 12 audit checkpoints to verify before shortlisting an OEM RF remote control supplier.',
    relatedSlugs: [
      'oem-odm-hardware-future',
      'same-shell-hidden-downgrade-remote-manufacturing-quality',
      'rf-remote-wholesale-price-cost-drivers',
    ],
  },
  {
    title: 'Fixed Code vs Rolling Code: How to Identify Your Gate Remote in 2 Minutes',
    seoTitle: 'Fixed vs Rolling Code: Identify Your Gate Remote',
    category: 'rolling-code',
    excerpt: 'Identify fixed code, EV1527 learning code, or rolling code gate remotes in 2 minutes using model labels, DIP switches, IC markings, and receiver specs.',
    slug: 'fixed-code-vs-rolling-code-identify-gate-remote',
    author: 'Eric Huang',
    publishedAt: '2026-11-29',
    readTime: '7 min read',
    image: '/images/blog/fixed-code-vs-rolling-code-identify-gate-remote/fixed-vs-rolling-code-comparison.webp',
    thumbnail: '/images/blog/fixed-code-vs-rolling-code-identify-gate-remote/fixed-vs-rolling-code-comparison-320.webp',
    imageSrcSet: '/images/blog/fixed-code-vs-rolling-code-identify-gate-remote/fixed-vs-rolling-code-comparison-320.webp 320w, /images/blog/fixed-code-vs-rolling-code-identify-gate-remote/fixed-vs-rolling-code-comparison-640.webp 640w, /images/blog/fixed-code-vs-rolling-code-identify-gate-remote/fixed-vs-rolling-code-comparison.webp 1024w',
    imageAlt: 'Side-by-side conceptual comparison of fixed code sending the same static code every press versus rolling code sending a different encrypted code each press',
    imageCaption: 'Conceptual comparison: fixed-code remotes transmit the same static code on every press, whereas rolling-code systems advance an encrypted hopping portion each time.',
    relatedSlugs: [
      'why-rolling-code-remotes-resist-copying',
      'garage-door-remote-cloning-security-guide',
      'why-universal-remote-cannot-copy',
    ],
  },
  {
    title: 'Why Rolling-Code Remotes Resist Simple Copying',
    seoTitle: 'Rolling-Code Remote Security: Counters, Sync Windows and Replay',
    category: 'rolling-code',
    excerpt: 'Learn why an accepted rolling code normally cannot be reused, how synchronization windows work, and where simple copying protection ends.',
    slug: 'why-rolling-code-remotes-resist-copying',
    author: 'Eric Huang',
    publishedAt: '2026-10-06',
    readTime: '7 min read',
    image: '/images/blog/why-rolling-code-remotes-resist-copying/authentication-and-freshness.webp',
    thumbnail: '/images/blog/why-rolling-code-remotes-resist-copying/authentication-and-freshness-320.webp',
    imageAlt: 'Diagram: Authentication and freshness checks before an RF receiver authorizes a control action',
    imageSrcSet: '/images/blog/why-rolling-code-remotes-resist-copying/authentication-and-freshness-320.webp 320w, /images/blog/why-rolling-code-remotes-resist-copying/authentication-and-freshness-640.webp 640w, /images/blog/why-rolling-code-remotes-resist-copying/authentication-and-freshness.webp 1280w',
    imageCaption: 'A changing counter needs authentication and correct receiver state.',
    relatedSlugs: [
      'garage-door-remote-cloning-security-guide',
      'rf-remote-compatibility-beginner-guide',
      'why-universal-remote-cannot-copy',
    ],
  },
  {
    title: '10 Parameters to Confirm Before Choosing an RF Receiver Module',
    seoTitle: 'RF Receiver Module Selection: 10 Parameters to Check',
    category: 'buyer-checklist',
    excerpt: 'Compare receiver specifications under matching test conditions, then check the antenna, power supply, protocol and production requirements of the finished product.',
    slug: 'rf-receiver-module-selection-parameters',
    author: 'Eric Huang',
    publishedAt: '2026-10-06',
    readTime: '9 min read',
    image: '/images/blog/rf-receiver-module-selection-parameters/receiver-selection.webp',
    thumbnail: '/images/blog/rf-receiver-module-selection-parameters/receiver-selection-320.webp',
    imageAlt: 'Illustration: Two generic RF receiver modules, a remote and a disconnected antenna on a gray workbench',
    imageSrcSet: '/images/blog/rf-receiver-module-selection-parameters/receiver-selection-320.webp 320w, /images/blog/rf-receiver-module-selection-parameters/receiver-selection-640.webp 640w, /images/blog/rf-receiver-module-selection-parameters/receiver-selection.webp 1280w',
    imageCaption: 'Compare the complete configuration rather than one headline specification.',
    relatedSlugs: [
      'rf-remote-control-module-types',
      'rf-receiver-sensitivity-range-spec',
      'wireless-receiver-controller-factory-testing',
      'rf-wifi-dual-mode-smart-switch',
    ],
  },
  {
    title: 'New to RF Remotes? Start with the System, Not the Frequency',
    seoTitle: 'RF Remote Compatibility: Frequency & Coding',
    category: 'compatibility',
    excerpt: 'Matching frequency alone is not enough. Check the installed system, radio link, code type, and receiver enrollment to confirm RF remote compatibility.',
    slug: 'rf-remote-compatibility-beginner-guide',
    author: 'Eric Huang',
    publishedAt: '2026-10-06',
    readTime: '10 min read',
    image: '/images/blog/rf-remote-compatibility-beginner-guide/system-map.webp',
    thumbnail: '/images/blog/rf-remote-compatibility-beginner-guide/system-map-320.webp',
    imageAlt: 'Diagram: Four layers of RF remote compatibility—application, radio, identity and delivery',
    imageSrcSet: '/images/blog/rf-remote-compatibility-beginner-guide/system-map-320.webp 320w, /images/blog/rf-remote-compatibility-beginner-guide/system-map-640.webp 640w, /images/blog/rf-remote-compatibility-beginner-guide/system-map.webp 1280w',
    imageCaption: 'A frequency match covers only part of the radio layer.',
    relatedSlugs: [
      'third-party-rf-remote-brand-receiver-pairing',
      'rf-remote-pairing-field-checklist',
      'fixed-code-vs-rolling-code-identify-gate-remote',
      'why-universal-remote-cannot-copy',
    ],
  },
  {
    title: 'RF Remote Won’t Pair? A Field Troubleshooting Checklist',
    seoTitle: 'RF Remote Pairing Troubleshooting: A Field Checklist',
    category: 'troubleshooting',
    excerpt: 'Check battery condition, radio compatibility, enrollment steps and receiver behavior before replacing a remote or clearing its memory.',
    slug: 'rf-remote-pairing-field-checklist',
    author: 'Eric Huang',
    publishedAt: '2026-10-06',
    readTime: '7 min read',
    image: '/images/blog/rf-remote-pairing-field-checklist/pairing-workbench.webp',
    thumbnail: '/images/blog/rf-remote-pairing-field-checklist/pairing-workbench-320.webp',
    imageAlt: 'Illustration: Generic RF remote, disconnected receiver controller and battery-check tools on a gray workbench',
    imageSrcSet: '/images/blog/rf-remote-pairing-field-checklist/pairing-workbench-320.webp 320w, /images/blog/rf-remote-pairing-field-checklist/pairing-workbench-640.webp 640w, /images/blog/rf-remote-pairing-field-checklist/pairing-workbench.webp 1280w',
    imageCaption: 'Work through the transmitter, radio link and receiver in order.',
    relatedSlugs: [
      'third-party-rf-remote-brand-receiver-pairing',
      'rf-remote-buttons-not-working',
      '433mhz-remote-short-range-diagnostics',
    ],
  },
  {
    title: 'One Remote, Many Doors: How Shared RF Control Works',
    seoTitle: 'One-to-Many and Many-to-One RF Remote Control',
    category: 'rf-engineering',
    excerpt: 'Understand how receivers recognize enrolled remotes, map buttons to groups, and manage shared access without confusing capacity with radio reliability.',
    slug: 'one-to-many-many-to-one-rf-remote-control',
    author: 'Eric Huang',
    publishedAt: '2026-10-06',
    readTime: '7 min read',
    image: '/images/blog/one-to-many-many-to-one-rf-remote-control/one-remote-many-receivers.webp',
    thumbnail: '/images/blog/one-to-many-many-to-one-rf-remote-control/one-remote-many-receivers-320.webp',
    imageAlt: 'Illustration: One four-button RF remote beside three separate receiver controllers on a workbench',
    imageSrcSet: '/images/blog/one-to-many-many-to-one-rf-remote-control/one-remote-many-receivers-320.webp 320w, /images/blog/one-to-many-many-to-one-rf-remote-control/one-remote-many-receivers-640.webp 640w, /images/blog/one-to-many-many-to-one-rf-remote-control/one-remote-many-receivers.webp 1280w',
    imageCaption: 'One transmitter can be enrolled in several compatible receivers.',
    relatedSlugs: [
      'different-codes-rf-remote-collisions',
      'third-party-rf-remote-brand-receiver-pairing',
      '433mhz-remote-short-range-diagnostics',
    ],
  },
  {
    title: 'Wireless Receiver Controller Factory Tests: Sensitivity, Functions and Burn-In',
    seoTitle: 'Wireless Receiver Controller Factory Testing Guide',
    category: 'rf-engineering',
    excerpt: 'Separate receiver sensitivity from production screening, verify every defined control function, and set clear powered-test and retest conditions before release.',
    slug: 'wireless-receiver-controller-factory-testing',
    author: 'Eric Huang',
    publishedAt: '2026-10-06',
    updatedAt: '2026-10-06',
    readTime: '7 min read',
    image: '/images/blog/wireless-receiver-controller-factory-testing/receiver-controller-test-bench.webp',
    thumbnail: '/images/blog/wireless-receiver-controller-factory-testing/receiver-controller-test-bench-320.webp',
    imageAlt: 'Illustration: A generic wireless receiver controller, remote and unpowered test instruments',
    imageSrcSet: '/images/blog/wireless-receiver-controller-factory-testing/receiver-controller-test-bench-320.webp 320w, /images/blog/wireless-receiver-controller-factory-testing/receiver-controller-test-bench-640.webp 640w, /images/blog/wireless-receiver-controller-factory-testing/receiver-controller-test-bench.webp 1280w',
    imageCaption: 'Reception, control functions and extended powered operation require separate checks.',
    relatedSlugs: [
      'rf-receiver-sensitivity-range-spec',
      'same-shell-hidden-downgrade-remote-manufacturing-quality',
      'different-codes-rf-remote-collisions',
    ],
  },
  {
    title: 'Different Codes, Same Channel: Why RF Remotes Can Collide',
    seoTitle: 'RF Remote Collisions: Why Different Codes Do Not Help',
    category: 'rf-engineering',
    excerpt:
      'Separate remote identity from radio access, then check how overlapping frames, airtime, repeat timing and two-way protocols affect command delivery.',
    slug: 'different-codes-rf-remote-collisions',
    author: 'Eric Huang',
    publishedAt: '2026-09-11',
    updatedAt: '2026-10-06',
    readTime: '8 min read',
    image: '/images/blog/different-codes-rf-remote-collisions/two-remotes-one-channel.webp',
    thumbnail: '/images/blog/different-codes-rf-remote-collisions/two-remotes-one-channel-320.webp',
    imageAlt: 'Illustration: Two distinct RF remotes beside one receiver board on a workbench',
    imageSrcSet: '/images/blog/different-codes-rf-remote-collisions/two-remotes-one-channel-320.webp 320w, /images/blog/different-codes-rf-remote-collisions/two-remotes-one-channel-640.webp 640w, /images/blog/different-codes-rf-remote-collisions/two-remotes-one-channel.webp 1280w',
    imageCaption: 'Separate remote identities can use the same receiving channel.',
    relatedSlugs: [
      'rf-remote-control-concurrency-anti-collision',
      'rf-receiver-sensitivity-range-spec',
      'garage-door-remote-cloning-security-guide',
    ],
  },
  {
    title: 'RF Remote Buttons Not Working: Check the Battery, Buttons and MCU',
    seoTitle: 'RF Remote Buttons Not Working: Troubleshooting Order',
    category: 'troubleshooting',
    excerpt:
      'Trace a missed command from battery voltage under load through button contacts, MCU operation and the RF link before replacing parts.',
    slug: 'rf-remote-buttons-not-working',
    author: 'Eric Huang',
    publishedAt: '2026-10-06',
    updatedAt: '2026-10-06',
    readTime: '10 min read',
    image: '/images/blog/rf-remote-buttons-not-working/battery-and-signal-chain.webp',
    thumbnail: '/images/blog/rf-remote-buttons-not-working/battery-and-signal-chain-320.webp',
    imageAlt: 'Illustration: An opened RF remote, coin cell, meter and separate receiver board on a workbench',
    imageSrcSet: '/images/blog/rf-remote-buttons-not-working/battery-and-signal-chain-320.webp 320w, /images/blog/rf-remote-buttons-not-working/battery-and-signal-chain-640.webp 640w, /images/blog/rf-remote-buttons-not-working/battery-and-signal-chain.webp 1280w',
    imageCaption: 'The battery, button assembly, control electronics and receiver are separate points to check.',
    relatedSlugs: [
      'cr2032-rf-remote-battery-life',
      '433mhz-remote-short-range-diagnostics',
      'third-party-rf-remote-brand-receiver-pairing',
    ],
  },
  {
    title: 'Comparing Gate Remotes with the Same Housing',
    seoTitle: 'Gate Remote Quality: What to Verify',
    category: 'oem-odm',
    excerpt:
      'Compare board materials, button assemblies, RF performance and production checks when similar-looking gate remotes carry different quotes.',
    slug: 'same-shell-hidden-downgrade-remote-manufacturing-quality',
    author: 'Eric Huang',
    publishedAt: '2026-05-10',
    updatedAt: '2026-10-05',
    readTime: '7 min read',
    ...illustratedBlogPhotos['same-shell-hidden-downgrade-remote-manufacturing-quality'],
    relatedSlugs: [
      'rf-remote-wholesale-price-cost-drivers',
      'third-party-rf-remote-brand-receiver-pairing',
      'how-to-choose-oem-remote-control-supplier',
      'build-your-own-rf-remote-control-beginner-guide',
    ],
  },
  {
    title: 'Build a Low-Voltage RF Remote with Matched Modules',
    seoTitle: 'How to Build a DIY RF Transmitter & Receiver',
    category: 'rf-engineering',
    excerpt:
      'Build a working DIY RF transmitter and receiver remote step by step: match the decoder and relay driver, wire one low-voltage load, and bench-test the link.',
    slug: 'build-your-own-rf-remote-control-beginner-guide',
    author: 'Eric Huang',
    publishedAt: '2026-05-10',
    updatedAt: '2026-10-05',
    readTime: '7 min read',
    ...illustratedBlogPhotos['build-your-own-rf-remote-control-beginner-guide'],
    relatedSlugs: [
      'rf-remote-control-module-types',
      'how-to-choose-oem-remote-control-supplier',
      'rf-remote-range-real-world-test-data',
      '433mhz-remote-short-range-diagnostics',
    ],
  },
  {
    title: 'Why a Replacement Remote Will Not Pair',
    seoTitle: 'Replacement Remote Pairing: Compatibility Checks',
    category: 'compatibility',
    excerpt:
      'Separate failed enrollment from poor range, then check the receiver variant, code family, programming method and tested replacement model.',
    slug: 'third-party-rf-remote-brand-receiver-pairing',
    author: 'Eric Huang',
    publishedAt: '2026-05-10',
    updatedAt: '2026-10-05',
    readTime: '6 min read',
    ...illustratedBlogPhotos['third-party-rf-remote-brand-receiver-pairing'],
    relatedSlugs: [
      'why-universal-remote-cannot-copy',
      'rf-remote-wholesale-price-cost-drivers',
      'rf-remote-pairing-field-checklist',
      'rf-remote-buttons-not-working',
    ],
  },
  {
    title: 'Smart Switch Protocols: What Changes in the Installation?',
    seoTitle: 'Smart Switch Protocols: Wi-Fi, Matter, Thread and Zigbee',
    category: 'buyer-checklist',
    excerpt:
      'Compare smart switch radios, application standards and platforms, then check the controller, wiring and offline functions each installation needs.',
    slug: 'wifi-switch-protocols-smart-home-guide',
    author: 'Eric Huang',
    publishedAt: '2026-05-10',
    updatedAt: '2026-10-05',
    readTime: '7 min read',
    ...illustratedBlogPhotos['wifi-switch-protocols-smart-home-guide'],
    relatedSlugs: [
      'rf-wifi-dual-mode-smart-switch',
      'exporting-wifi-switches-eu-ce-requirements',
      'rf-remote-controller-application-scenarios',
    ],
  },
  {
    title: 'How to Test RF Remote Range with Your Receiver',
    seoTitle: 'RF Remote Range: Test Conditions and Diagnosis',
    category: 'rf-engineering',
    excerpt:
      'Define the required operating locations, count missed commands, and separate antenna, supply and interference problems before comparing range claims.',
    slug: 'rf-remote-range-real-world-test-data',
    author: 'Eric Huang',
    publishedAt: '2026-05-10',
    updatedAt: '2026-10-05',
    readTime: '7 min read',
    ...illustratedBlogPhotos['rf-remote-range-real-world-test-data'],
    relatedSlugs: [
      'rf-receiver-sensitivity-range-spec',
      '433mhz-remote-short-range-diagnostics',
      'car-key-short-range-window-tint',
    ],
  },
  {
    title: 'Garage Remote Security: Replay and Lost Remotes',
    seoTitle: 'Fixed vs Rolling Code: Garage Remote Security',
    category: 'rolling-code',
    excerpt:
      'Compare fixed code vs rolling code garage remote security: why static codes can be replayed, what rolling code checks, and how to remove a lost remote.',
    slug: 'garage-door-remote-cloning-security-guide',
    author: 'Eric Huang',
    publishedAt: '2026-05-10',
    updatedAt: '2026-10-05',
    readTime: '6 min read',
    ...illustratedBlogPhotos['garage-door-remote-cloning-security-guide'],
    relatedSlugs: [
      'fixed-code-vs-rolling-code-identify-gate-remote',
      'why-rolling-code-remotes-resist-copying',
      'why-universal-remote-cannot-copy',
      '433mhz-remote-short-range-diagnostics',
    ],
  },
  {
    title: 'Car Key Short Range: Check the Battery before the Window Tint',
    seoTitle: 'Car Key Short Range: Battery, Interference and Window Tint',
    category: 'troubleshooting',
    excerpt:
      'Use repeatable comparisons to separate key-battery faults, interference, shielding and vehicle receiver problems without assuming that window tint is the cause.',
    slug: 'car-key-short-range-window-tint',
    author: 'Eric Huang',
    publishedAt: '2026-05-10',
    updatedAt: '2026-10-05',
    readTime: '7 min read',
    ...illustratedBlogPhotos['car-key-short-range-window-tint'],
    relatedSlugs: [
      '433mhz-remote-short-range-diagnostics',
      'rf-receiver-sensitivity-range-spec',
      'cr2032-rf-remote-battery-life',
    ],
  },
  {
    title: 'RF + Wi-Fi Smart Switches: Design the Local Control Path',
    seoTitle: 'RF + Wi-Fi Smart Switch Design and Failure Checks',
    category: 'rf-engineering',
    excerpt:
      'Assess RF + Wi-Fi switches by local control dependencies, receiver performance, command handling, security and installed load behavior.',
    slug: 'rf-wifi-dual-mode-smart-switch',
    author: 'Eric Huang',
    publishedAt: '2026-05-10',
    updatedAt: '2026-10-05',
    readTime: '8 min read',
    ...illustratedBlogPhotos['rf-wifi-dual-mode-smart-switch'],
    relatedSlugs: [
      'exporting-wifi-switches-eu-ce-requirements',
      'rf-remote-controller-application-scenarios',
      'rf-receiver-sensitivity-range-spec',
    ],
  },
  {
    title: 'What to Compare in an RF Remote Wholesale Quote',
    seoTitle: 'RF Remote Wholesale Price: Compare the Scope',
    category: 'buyer-checklist',
    excerpt:
      'Separate electronics, parts, production checks and market documentation from one-time charges before comparing RF remote unit prices.',
    slug: 'rf-remote-wholesale-price-cost-drivers',
    author: 'Eric Huang',
    publishedAt: '2026-05-10',
    updatedAt: '2026-10-05',
    readTime: '7 min read',
    ...illustratedBlogPhotos['rf-remote-wholesale-price-cost-drivers'],
    relatedSlugs: [
      'same-shell-hidden-downgrade-remote-manufacturing-quality',
      'how-to-choose-oem-remote-control-supplier',
      'third-party-rf-remote-brand-receiver-pairing',
      'rf-receiver-sensitivity-range-spec',
    ],
  },
  {
    title: 'Diagnose Short Range on a 433 MHz Remote',
    seoTitle: '433 MHz Remote Short Range: Causes & Fixes',
    category: 'troubleshooting',
    excerpt:
      '433 MHz remote only works close up? Run controlled battery, antenna position, interference and receiver decoding checks to isolate and fix short range.',
    slug: '433mhz-remote-short-range-diagnostics',
    author: 'Eric Huang',
    publishedAt: '2026-05-10',
    updatedAt: '2026-10-05',
    readTime: '7 min read',
    ...illustratedBlogPhotos['433mhz-remote-short-range-diagnostics'],
    relatedSlugs: [
      'rf-remote-buttons-not-working',
      'rf-remote-range-real-world-test-data',
      'rf-receiver-sensitivity-range-spec',
      'cr2032-rf-remote-battery-life',
    ],
  },
  {
    title: 'Receiver Sensitivity: Compare the Test Conditions',
    seoTitle: 'RF Receiver Sensitivity: dBm, Error Rate and Range',
    category: 'rf-engineering',
    excerpt:
      'Read a sensitivity figure with its waveform, bandwidth and error target, then test whether receiver performance is limiting the installed link.',
    slug: 'rf-receiver-sensitivity-range-spec',
    author: 'Eric Huang',
    publishedAt: '2026-05-10',
    updatedAt: '2026-10-05',
    readTime: '7 min read',
    ...illustratedBlogPhotos['rf-receiver-sensitivity-range-spec'],
    relatedSlugs: [
      'rf-remote-control-concurrency-anti-collision',
      'cr2032-rf-remote-battery-life',
      'circuits-dont-act-good-enough-transmitter-modules',
    ],
  },
  {
    title: '10 RF Remote-Control Applications and Their Controller Requirements',
    seoTitle: '10 RF Remote-Control Applications: Loads and Control Logic',
    category: 'buyer-checklist',
    excerpt:
      'Match an RF command path to gates, lighting, motors, pumps and existing equipment while retaining the required interlocks, limits and equipment controls.',
    slug: 'rf-remote-controller-application-scenarios',
    author: 'Eric Huang',
    publishedAt: '2026-05-10',
    updatedAt: '2026-10-05',
    readTime: '8 min read',
    ...illustratedBlogPhotos['rf-remote-controller-application-scenarios'],
    relatedSlugs: [
      'rf-remote-control-concurrency-anti-collision',
      'why-universal-remote-cannot-copy',
      'cr2032-rf-remote-battery-life',
    ],
  },
  {
    title: 'EU CE Requirements for Wi-Fi Switches: Product, Evidence and Responsibility',
    seoTitle: 'EU Wi-Fi Switch CE: RED, RoHS and Cybersecurity',
    category: 'buyer-checklist',
    excerpt:
      'Identify the EU rules for the actual Wi-Fi switch, including RED safety and EMC, RoHS, documentation and the current RED-to-CRA cybersecurity timeline.',
    slug: 'exporting-wifi-switches-eu-ce-requirements',
    author: 'Eric Huang',
    publishedAt: '2026-05-10',
    updatedAt: '2026-10-05',
    readTime: '9 min read',
    ...illustratedBlogPhotos['exporting-wifi-switches-eu-ce-requirements'],
    relatedSlugs: [
      'oem-odm-hardware-future',
      'circuits-dont-act-good-enough-transmitter-modules',
      'rf-remote-control-concurrency-anti-collision',
    ],
  },
  {
    title: 'How Can One CR2032 Keep an RF Remote Working for Years?',
    seoTitle: 'CR2032 RF Remote Battery Life: Current and Pulse Load',
    category: 'rf-engineering',
    excerpt:
      'Follow the microamp budget, the transmit pulse and the small design details that determine whether a coin-cell remote still responds years later.',
    slug: 'cr2032-rf-remote-battery-life',
    author: 'Eric Huang',
    publishedAt: '2026-05-10',
    updatedAt: '2026-10-06',
    readTime: '9 min read',
    ...illustratedBlogPhotos['cr2032-rf-remote-battery-life'],
    relatedSlugs: [
      'circuits-dont-act-good-enough-transmitter-modules',
      'rf-remote-control-concurrency-anti-collision',
      'why-universal-remote-cannot-copy',
    ],
  },
  {
    title: 'RF Transmitter Modules: Check Output and Repeatability',
    seoTitle: 'RF Transmitter Quality: Frequency, Output and Variation',
    category: 'rf-engineering',
    excerpt:
      'Compare carrier accuracy, matching, unwanted emissions and sample variation under the conditions the finished remote must meet.',
    slug: 'circuits-dont-act-good-enough-transmitter-modules',
    author: 'Eric Huang',
    publishedAt: '2026-05-01',
    updatedAt: '2026-10-05',
    readTime: '10 min read',
    featured: true,
    ...illustratedBlogPhotos['circuits-dont-act-good-enough-transmitter-modules'],
    relatedSlugs: ['rf-remote-control-concurrency-anti-collision', 'oem-odm-hardware-future'],
  },
  {
    title: 'OEM or ODM for RF Remotes: Define the Scope',
    seoTitle: 'OEM vs ODM RF Remotes: Design and Delivery Scope',
    category: 'oem-odm',
    excerpt:
      'Compare who designs, who owns the results, how changes are approved and what evidence is delivered before choosing an OEM or ODM arrangement.',
    slug: 'oem-odm-hardware-future',
    author: 'Eric Huang',
    publishedAt: '2026-05-01',
    updatedAt: '2026-10-05',
    readTime: '6 min read',
    ...illustratedBlogPhotos['oem-odm-hardware-future'],
    relatedSlugs: [
      'how-to-choose-oem-remote-control-supplier',
      'rf-remote-wholesale-price-cost-drivers',
      'same-shell-hidden-downgrade-remote-manufacturing-quality',
      'rf-remote-control-module-types',
    ],
  },
  {
    title: 'RF Remote Collisions: Check the Hardware and Protocol',
    seoTitle: 'RF Remote Collisions: One-Way Repeats, CCA and ACKs',
    category: 'rf-engineering',
    excerpt:
      'Separate one-way repetition from receive-capable channel sensing and two-way acknowledgments, then test command overlap and duplicate handling.',
    slug: 'rf-remote-control-concurrency-anti-collision',
    author: 'Eric Huang',
    publishedAt: '2026-05-10',
    updatedAt: '2026-10-05',
    readTime: '7 min read',
    ...illustratedBlogPhotos['rf-remote-control-concurrency-anti-collision'],
    relatedSlugs: ['different-codes-rf-remote-collisions', 'circuits-dont-act-good-enough-transmitter-modules', 'oem-odm-hardware-future'],
  },
  {
    title: 'Why a Copy Remote Reports Success but Does Not Work',
    seoTitle: 'Copy Remote Success but No Response: What to Check',
    category: 'troubleshooting',
    excerpt:
      'Separate signal learning, receiver enrollment and range problems before choosing a copy remote, a dedicated replacement or an assessed receiver upgrade.',
    slug: 'why-universal-remote-cannot-copy',
    author: 'Eric Huang',
    publishedAt: '2026-05-10',
    updatedAt: '2026-10-05',
    readTime: '7 min read',
    ...illustratedBlogPhotos['why-universal-remote-cannot-copy'],
    relatedSlugs: [
      'third-party-rf-remote-brand-receiver-pairing',
      'fixed-code-vs-rolling-code-identify-gate-remote',
      'why-rolling-code-remotes-resist-copying',
      'rf-remote-pairing-field-checklist',
    ],
  },
];
