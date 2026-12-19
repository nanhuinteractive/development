export interface AppAsset {
  slug: string;
  name: string;
  tagline: string;
  description: string;
  longDescription: string;
  price: number;
  hoursSaved: number;
  buildStatus: string;
  mrr?: number;
  users?: number;
  techStack: string[];
  features: string[];
  monthlyCost?: number;
  acquisitionStatus: "Available" | "Under Contract" | "Acquired";
  verifiedRevenue: boolean;
  icon?: string;
  appStoreUrl?: string;
  appStoreId?: string;
  includedItems: string[];
  growthOpportunities: string[];
  knownDependencies: string[];
  technicalOverview: string;
}

export const APPS_DATA: AppAsset[] = [
  {
    slug: "nanhunights",
    name: "Nanhu Nights",
    tagline: "100 illustrated bedtime stories & sleep sounds for ages 3–8.",
    description: "Curl up and read an illustrated picture book aloud, or let one of two narrators tell the story with word highlighting and gentle sleep sounds. Built for iPhone and iPad, offline-ready with no ads or subscriptions.",
    longDescription: "A sleepy fox watches the moon. A little star can’t fall asleep. Nanhu Nights brings 100 illustrated bedtime stories to iPhone and iPad for children ages 3–8. All 100 books and both narrators live on-device for offline bedtime reading anywhere. Start with 4 free books and unlock the Full Bookshelf with a single one-time purchase behind a parent gate.",
    price: 0,
    hoursSaved: 260,
    buildStatus: "iOS & iPadOS · Ages 3–8",
    techStack: ["SwiftUI", "AVFoundation", "iCloud Sync", "StoreKit 2", "Offline Audio"],
    features: [
      "100 illustrated bedtime stories for ages 3–8",
      "Two built-in narrators with adjustable reading speed",
      "Synchronized word highlighting & auto page-turning",
      "Multiple reader shelves with favorites & private iCloud sync",
      "Ambient sleep sounds with fade-out bedtime timer",
      "4 free stories + single Full Bookshelf unlock behind a parent gate"
    ],
    acquisitionStatus: "Available",
    verifiedRevenue: false,
    icon: "/apps/nanhunights/icon.webp",
    includedItems: [
      "100 illustrated bedtime storybooks",
      "Dual on-device voice narration & word highlighting",
      "Ambient sleep soundscapes with sleep timer",
      "Private iCloud reader shelf sync"
    ],
    growthOpportunities: [
      "Seasonal bedtime story collections",
      "Additional regional narrator voices",
      "App Store family & kids showcase features"
    ],
    knownDependencies: [
      "Apple Developer Program Membership ($99/year)"
    ],
    technicalOverview: "Native universal iOS and iPadOS SwiftUI experience bundling all 100 illustrated books and dual voice narrations on-device for instant offline playback, paired with private CloudKit reader-profile sync and StoreKit 2 one-time unlock behind a parent gate."
  },
  {
    slug: "qr-maker",
    name: "QR Maker",
    tagline: "Dynamic QR Code iOS Utility & Widget.",
    description: "Premium native iOS application to design, customize, and generate dynamic QR vectors. Live on the App Store and available with its applicable listing, source code and documented product assets.",
    longDescription: "QR Maker is a fully native iOS application crafted with SwiftUI and CoreImage. It allows users to generate and track dynamic QR codes directly from their iPhone, iPad, or home screen widgets. The application is integrated with StoreKit 2 for in-app subscriptions, uses SwiftData for local cache states, and integrates with a dynamic redirection system. The acquisition includes a fully built Swift codebase, pre-configured StoreKit paywalls, dynamic destination URL routing, and complete asset packs.",
    price: 4500,
    hoursSaved: 140,
    buildStatus: "Live on App Store",
    techStack: ["SwiftUI", "SwiftData", "CoreImage", "StoreKit 2", "WidgetKit", "Apple Wallet support"],
    features: [
      "Custom QR generation",
      "Dynamic destinations",
      "Scan analytics",
      "Vector PDF and transparent PNG export",
      "WidgetKit home screen shortcuts",
      "Apple Wallet pass support",
      "StoreKit monetization infrastructure",
      "Web dashboard/backend assets"
    ],
    acquisitionStatus: "Available",
    verifiedRevenue: false,
    appStoreUrl: "https://apps.apple.com/app/qr-maker/id6775972421",
    appStoreId: "6775972421",
    includedItems: [
      "Complete iOS application source code",
      "Web dashboard/backend dynamic redirection assets",
      "Applicable brand and design vector assets",
      "StoreKit configuration and dynamic route documentation",
      "Handover checklist documentation",
      "30 days of direct developer support"
    ],
    growthOpportunities: [
      "Targeting B2B agencies and corporate marketing professionals for dynamic QR campaigns",
      "Localization to target European and Asian markets",
      "Subscription plan experiments and paywall styling optimizations"
    ],
    knownDependencies: [
      "Apple Developer Program Membership ($99/year)",
      "Redirection domain hosting and server setup"
    ],
    technicalOverview: "Features offline-first vectorized QR rendering using CoreImage. Uses SwiftData for local cache states, WidgetKit for widgets, and PKPass generation for Apple Wallet integration. The web backend dashboard handles dynamic URL destinations."
  },
  {
    slug: "fit60",
    name: "Fit60",
    tagline: "Structured 60-day workout companion & HealthKit tracker.",
    description: "Production-grade native iOS training tracker featuring progressive workouts, calorie charts, and Apple HealthKit integration. Pre-revenue.",
    longDescription: "Fit60 is a premium iOS fitness companion application designed to guide users through structured 60-day workout challenges. Engineered entirely in Swift and SwiftUI, the application integrates with Apple HealthKit to read active calories, heart rate, and workouts, syncing progress to local SwiftData records. It features interactive iOS charting components, custom local push notification schedules, and dynamic widget progress bars. Ready to be transferred and launched under your developer account.",
    price: 2950,
    hoursSaved: 220,
    buildStatus: "Live on App Store",
    techStack: ["SwiftUI", "SwiftData", "HealthKit", "StoreKit 2", "CoreMotion"],
    features: [
      "Custom workout splits",
      "Workout logging",
      "Streak and challenge tracking",
      "HealthKit integration",
      "Guided breathing and meditation",
      "Apple Music integration",
      "Timers and stopwatch layouts",
      "Progress analytics and PDF exports",
      "StoreKit monetization infrastructure"
    ],
    acquisitionStatus: "Available",
    verifiedRevenue: false,
    appStoreUrl: "https://apps.apple.com/app/fit60/id6786881668",
    appStoreId: "6786881668",
    includedItems: [
      "Complete Swift and SwiftUI application source code",
      "Apple HealthKit and CoreMotion integration layers",
      "StoreKit 2 billing configurations and paywalls",
      "Original design screens and brand asset package",
      " handover and setup documentation",
      "30 days of direct developer support"
    ],
    growthOpportunities: [
      "App Store Optimization targeting high-intent workout, fitness challenge, and HealthKit keywords",
      "Localization to capture international fitness app traffic",
      "A/B testing subscription pricing structures and free trial lengths",
      "Creator partnerships to market the 60-day challenge format"
    ],
    knownDependencies: [
      "Apple Developer Program Membership ($99/year)"
    ],
    technicalOverview: "Engineered entirely in Swift and SwiftUI. Follows a clean MVVM architecture with local-first persistence via SwiftData. Natively connects with Apple HealthKit for bi-directional activity syncing, uses CoreMotion for automatic step tracking, and incorporates StoreKit 2 for subscriptions."
  },
  {
    slug: "nanhufx",
    name: "NanhuFX",
    tagline: "Premium voice-tracking video teleprompter iOS app.",
    description: "A native video teleprompter app featuring voice-synced autoscroll, 4K UHD recording, custom scripts, and performance pacing charts. Ready to launch.",
    longDescription: "NanhuFX is a premium iOS application designed to elevate talking-head video creation. Written in native Swift and SwiftUI, it features speech-recognition voice-synced autoscrolling that matches your speech rate in real time. Record video directly in native 4K UHD up to 60fps with zero watermark overlays. Manage unlimited scripts using SwiftData and iCloud, review reading speed (WPM) pacing insights, and utilize a dedicated silence detection and trimming system. Integrated with StoreKit 2 subscriptions.",
    price: 3950,
    hoursSaved: 190,
    buildStatus: "Pre-launch Codebase",
    techStack: ["SwiftUI", "SwiftData", "Speech Recognition", "AVFoundation", "StoreKit 2"],
    features: [
      "Voice-synchronized teleprompter scrolling",
      "On-device speech recognition",
      "Script management system",
      "Native video recording",
      "4K video export modules",
      "Reading-speed and pacing information",
      "Automatic silence detection and trimming"
    ],
    acquisitionStatus: "Available",
    verifiedRevenue: false,
    includedItems: [
      "Complete native iOS application source code",
      "Speech recognition and audio transcription engines",
      "Original Figma design layers and brand assets",
      "StoreKit 2 setup configurations and documentation",
      " handover checklist",
      "30 days of direct developer support"
    ],
    growthOpportunities: [
      "Targeting creators, podcasters, and public speakers via micro-influencer campaigns",
      "Adding localization for multiple languages to capture global creator markets",
      "Subscription paywall layout and pricing experimentation"
    ],
    knownDependencies: [
      "Apple Developer Program Membership ($99/year)"
    ],
    technicalOverview: "Uses AVFoundation for native 4K video capture and exports. Autoscroll uses Apple Speech framework for on-device speech-to-text. Script management uses SwiftData local persistence. Includes audio signal-processing and threshold logic for automatic silence detection and trimming."
  },
  {
    slug: "runlit",
    name: "Runlit",
    tagline: "Modern iOS & watchOS GPS Run Tracker.",
    description: "A high-fidelity native GPS run tracker and watchOS workout companion logging heart rate, tracking streaks, and rendering weekly PDF progression reports.",
    longDescription: "Runlit is a high-fidelity, native iOS and watchOS fitness application designed to help runners build consistency, monitor their running streaks, and track workouts. Built entirely with SwiftUI, SwiftData, and the latest Apple system frameworks, the app offers real-time GPS tracking, active workout sync with Apple Health, live tracking via Dynamic Island, and automated high-resolution PDF reporting.",
    price: 3250,
    hoursSaved: 250,
    buildStatus: "Pre-launch Codebase",
    techStack: ["SwiftUI", "SwiftData", "watchOS", "HealthKit", "ActivityKit", "CoreLocation", "CoreMotion", "StoreKit 2"],
    features: [
      "GPS run tracking",
      "Running streaks tracker",
      "Weekly progress charts",
      "HealthKit integration",
      "Live Activities and Dynamic Island",
      "watchOS workout companion",
      "PDF progress reports",
      "StoreKit monetization infrastructure"
    ],
    acquisitionStatus: "Available",
    verifiedRevenue: false,
    icon: "/apps/runlit/icon_v3.jpg",
    includedItems: [
      "Complete native iOS and watchOS companion source code",
      "ActivityKit Dynamic Island and Lock Screen widgets",
      "HealthKit and CoreLocation integration code",
      "Core Graphics rendering engine for progress PDF reports",
      "Figma workspace design assets",
      " handover checklist and documentation",
      "30 days of direct developer support"
    ],
    growthOpportunities: [
      "App Store Optimization targeting high-traffic run tracking, streak, and workout keywords",
      "Subscription pricing and billing experiments",
      "Localizing the app for European and East Asian running communities",
      "Implementing social cross-promotion features"
    ],
    knownDependencies: [
      "Apple Developer Program Membership ($99/year)"
    ],
    technicalOverview: "Combines CoreLocation GPS coordinate updates with watchOS biometrics sync. Starts a native watchOS HKWorkoutSession to maintain active background telemetry. Dynamic Island updates are controlled via ActivityKit. Weekly progress reports are rendered programmatically using Core Graphics."
  }
];
