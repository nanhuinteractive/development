export type StoryCategory =
  | "All"
  | "Animal Adventures"
  | "Fairy Tales"
  | "Magical Worlds"
  | "Friendship & Kindness";

export interface BedtimeStory {
  title: string;
  category: Exclude<StoryCategory, "All">;
  duration: string;
  ages: string;
  free?: boolean;
  blurb: string;
  accent: string;
}

export const STORY_SHOWCASE: BedtimeStory[] = [
  {
    title: "The Sleepy Fox and the Moon",
    category: "Animal Adventures",
    duration: "3 min",
    ages: "Ages 3–8",
    free: true,
    blurb: "A gentle woodland fox settles onto a mossy hill and watches the silver moonrise.",
    accent: "from-amber-400/25 to-emerald-500/15",
  },
  {
    title: "The Whispering Ocean",
    category: "Magical Worlds",
    duration: "3 min",
    ages: "Ages 3–8",
    free: true,
    blurb: "Hold a pink seashell to your ear and hear calm waves carry quiet wishes ashore.",
    accent: "from-rose-400/25 to-indigo-500/15",
  },
  {
    title: "The Little Star Who Couldn't Sleep",
    category: "Magical Worlds",
    duration: "3 min",
    ages: "Ages 3–8",
    free: true,
    blurb: "High above a dreaming village, a crescent moon rocks a tiny glowing star to rest.",
    accent: "from-yellow-300/25 to-blue-500/15",
  },
  {
    title: "The Moonlight Garden",
    category: "Fairy Tales",
    duration: "3 min",
    ages: "Ages 3–8",
    free: true,
    blurb: "White blossoms open only after dusk as a curious child waters the quiet garden.",
    accent: "from-violet-400/25 to-emerald-500/15",
  },
  {
    title: "The Lost Baby Dragon",
    category: "Friendship & Kindness",
    duration: "3 min",
    ages: "Ages 3–8",
    blurb: "A warm lantern guides a scarf-wrapped baby dragon back toward cozy twilight hills.",
    accent: "from-orange-400/25 to-purple-500/15",
  },
  {
    title: "The Bear Who Collected Dreams",
    category: "Fairy Tales",
    duration: "3 min",
    ages: "Ages 3–8",
    blurb: "A cozy bear keeps jars of golden firefly dreams beside the frosted windowpane.",
    accent: "from-amber-300/25 to-orange-500/15",
  },
  {
    title: "The Little Astronaut's Journey",
    category: "Magical Worlds",
    duration: "3 min",
    ages: "Ages 3–8",
    blurb: "Blast off in a cardboard starship past gentle planets before drifting home to bed.",
    accent: "from-red-400/25 to-indigo-500/15",
  },
  {
    title: "The Tree That Gave Hugs",
    category: "Friendship & Kindness",
    duration: "3 min",
    ages: "Ages 3–8",
    blurb: "Beneath golden autumn leaves, an old tree offers warm branches to every tired friend.",
    accent: "from-yellow-400/25 to-amber-600/15",
  },
  {
    title: "The Moth Who Borrowed a Glow",
    category: "Animal Adventures",
    duration: "3 min",
    ages: "Ages 3–8",
    blurb: "A soft-winged luna moth follows forest fireflies to discover its own quiet shimmer.",
    accent: "from-lime-300/20 to-teal-500/15",
  },
  {
    title: "The Book That Wouldn't Shut",
    category: "Fairy Tales",
    duration: "3 min",
    ages: "Ages 3–8",
    blurb: "A bundled-up mouse reads one last snowy chapter by lantern light before nodding off.",
    accent: "from-sky-400/25 to-amber-500/15",
  },
  {
    title: "The Brave Little Cloud",
    category: "Friendship & Kindness",
    duration: "3 min",
    ages: "Ages 3–8",
    blurb: "A small sunset cloud shares gentle raindrops with thirsty gardens across the valley.",
    accent: "from-pink-400/25 to-amber-400/15",
  },
  {
    title: "When the Water Reaches the Stripe",
    category: "Animal Adventures",
    duration: "3 min",
    ages: "Ages 3–8",
    blurb: "A tidy hermit crab peeks out from a tide-pool cave as the evening tide rises softly.",
    accent: "from-cyan-400/25 to-blue-600/15",
  },
];

export interface SleepSoundItem {
  id: string;
  name: string;
  includedFree: boolean;
  subtitle: string;
}

export const SLEEP_SOUNDS: SleepSoundItem[] = [
  { id: "rain", name: "Gentle rainfall", includedFree: true, subtitle: "Soft steady patter on leaves" },
  { id: "waves", name: "Ocean waves", includedFree: true, subtitle: "Slow rhythmic tide hush" },
  { id: "wind", name: "Light wind", includedFree: true, subtitle: "Warm breeze through pines" },
  { id: "crickets", name: "Evening crickets", includedFree: true, subtitle: "Calm summer dusk chorus" },
  { id: "forest", name: "Night forest", includedFree: false, subtitle: "Quiet woodland stillness" },
  { id: "fireside", name: "Fireside", includedFree: false, subtitle: "Cozy hearth crackle" },
  { id: "dream", name: "Dream music", includedFree: false, subtitle: "Weightless nocturnal chimes" },
  { id: "lullaby", name: "Moonlit lullaby", includedFree: false, subtitle: "Soft music-box melody" },
];

export interface DeviceShowcaseSlide {
  id: string;
  device: "iPad" | "iPhone";
  eyebrow: string;
  headline: string;
  caption: string;
  image: string;
  width: number;
  height: number;
}

export const DEVICE_SLIDES: DeviceShowcaseSlide[] = [
  {
    id: "ipad-home",
    device: "iPad",
    eyebrow: "HOME SHELF · IPADOS",
    headline: "Tonight, meet a sleepy fox.",
    caption: "A calm evening shelf on iPad with tonight's featured story, recommendations, and quick resume.",
    image: "/apps/nanhunights/ipad-screen1.jpg",
    width: 1024,
    height: 768,
  },
  {
    id: "ipad-collections",
    device: "iPad",
    eyebrow: "COLLECTIONS · IPADOS",
    headline: "Forest friends or fairy tales?",
    caption: "Browse curated shelves across Animal Adventures, Fairy Tales, Magical Worlds, and Friendship & Kindness.",
    image: "/apps/nanhunights/ipad-screen2.jpg",
    width: 1024,
    height: 768,
  },
  {
    id: "ipad-discover",
    device: "iPad",
    eyebrow: "100 BOOKS · IPADOS",
    headline: "What shall we read tonight?",
    caption: "Filter all 100 illustrated bedtime stories by collection or age—ready anytime, even completely offline.",
    image: "/apps/nanhunights/ipad-screen3.jpg",
    width: 1024,
    height: 768,
  },
  {
    id: "iphone-home",
    device: "iPhone",
    eyebrow: "TONIGHT'S STORY · IOS",
    headline: "Read together or listen along.",
    caption: "Designed for one-handed evening reading or cozy shared storytime on iPhone.",
    image: "/apps/nanhunights/screen1.jpg",
    width: 998,
    height: 1024,
  },
  {
    id: "iphone-discover",
    device: "iPhone",
    eyebrow: "DISCOVER · IOS",
    headline: "Which book comes next?",
    caption: "Illustrated covers and short 3-minute pacing help little readers pick a story without overwhelm.",
    image: "/apps/nanhunights/screen2.jpg",
    width: 998,
    height: 1024,
  },
  {
    id: "iphone-worlds",
    device: "iPhone",
    eyebrow: "WORLDS OF WONDER · IOS",
    headline: "From outer space to ocean waves.",
    caption: "All 100 books and both narrators live directly on your device—perfect for flights and cabin trips.",
    image: "/apps/nanhunights/screen3.jpg",
    width: 998,
    height: 1024,
  },
  {
    id: "iphone-sounds",
    device: "iPhone",
    eyebrow: "SLEEP SOUNDS · IOS",
    headline: "Drift off to gentle rain.",
    caption: "Choose rainfall, ocean waves, wind, crickets, or lullabies and set a timer that gently fades out.",
    image: "/apps/nanhunights/screen4.jpg",
    width: 998,
    height: 1024,
  },
];

export const NANHU_NIGHTS_FAQS = [
  {
    category: "Getting Started",
    q: "What comes free in Nanhu Nights, and what does Full Bookshelf unlock?",
    a: "Nanhu Nights starts with 4 complete illustrated bedtime stories—including The Sleepy Fox and the Moon and The Whispering Ocean—along with both narrators, word highlighting, reader shelves, and starter sleep sounds (Gentle rainfall, Ocean waves, Light wind, and Evening crickets). A single one-time Full Bookshelf purchase unlocks the remaining 96 stories (all 100 books total) and additional sleep sounds (Night forest, Fireside, Dream music, and Moonlit lullaby) for every reader profile on your device.",
  },
  {
    category: "Offline & Voices",
    q: "Do all 100 books and both narrators work offline?",
    a: "Yes. Every unlocked story illustration, text, and both built-in narrator voices are included directly on your device inside the app. Once downloaded from the App Store, bedtime reading and narration work on airplanes, road trips, and anywhere without Wi-Fi or cellular data.",
  },
  {
    category: "Purchases & Parent Gate",
    q: "How do I restore my Full Bookshelf purchase on another iPhone or iPad?",
    a: "Open Nanhu Nights and go to Parent Dashboard (or Parent Area on iPhone). Complete the parent gate check, then tap Restore Purchases. Make sure your device is signed into the same Apple ID used for the original App Store purchase—your Full Bookshelf unlock will sync right back with zero extra charge.",
  },
  {
    category: "Purchases & Parent Gate",
    q: "Why is there a parent gate, and are there any subscriptions or ads?",
    a: "Purchases, family settings, and external links are protected behind a parent gate so children ages 3–8 can browse and listen freely without accidentally triggering a purchase or leaving the app. Nanhu Nights has zero third-party ads and no recurring subscription—just a single one-time Full Bookshelf unlock.",
  },
  {
    category: "iCloud & Profiles",
    q: "How do reader shelves and private iCloud sync work?",
    a: "Each child can have their own place on the shelf to save favorite stories and pick up right where they left off. Parents can enable private iCloud sync inside the Parent area to mirror reader profiles, favorites, and reading progress across their family's iPhones and iPads using your own encrypted Apple iCloud account.",
  },
  {
    category: "Reading & Sleep Sounds",
    q: "How do I adjust narration speed, word highlighting, and automatic page turns?",
    a: "Inside any open storybook, tap the reading controls to choose between reading aloud yourself or listening to either of the two narrators. From there you can switch between manual page turns and automatic page turns, adjust the narration speed, and toggle synchronized word highlighting on or off.",
  },
  {
    category: "Reading & Sleep Sounds",
    q: "How does the sleep sound timer fade out?",
    a: "Open the Sleep Sounds tab, pick a calming soundscape such as Gentle rainfall or Ocean waves, and tap Timer in the top-right corner to choose a duration. When the timer finishes, Nanhu Nights smoothly fades the audio down so your child isn't woken by an abrupt stop.",
  },
  {
    category: "Privacy & Safety",
    q: "Is any data collected from children?",
    a: "No. Nanhu Nights requires no account registration, contains no third-party ad networks or analytics trackers, and stores reader shelves locally on-device (or in your private Apple iCloud container if enabled by a parent).",
  },
];
