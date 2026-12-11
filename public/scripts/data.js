/**
 * DATA.JS - Centralized text and image URLs for the landing page.
 */

const DATA = {
  hero: {
    eyebrow: "▶ NOW ON iOS & ANDROID - FREE",
    title: "PRODUCTIVITISM",
    subtitle: "Pixel RPG for Habits & Focus",
    body: "Productivitism is a gamified habit tracker life RPG built for focus, routines, and ADHD brains that juggle too many goals at once. If you want to code, work out, read, and build something meaningful without burnout, you can turn each life role into a character and make progress one quest at a time.",
    bodyAccent: "Welcome to the cozy life RPG app that helps you gamify your routine without guilt, punishment mechanics, or streak anxiety.",
    ctaLead: "Begin Your Quest →",
    learnMore: "Learn more →",
    webAppUrl: "https://app.productivitism.com",
    appStoreUrl: "https://apps.apple.com/us/app/productivitism-life-rpg/id6761625990",
    googlePlayUrl: "https://play.google.com/store/apps/details?id=com.productivitism.app",
    sprite: {
      base: "assets/sprites/base/base.png",
      skin: "assets/sprites/skin/skin_tone.png",
      hair: "assets/sprites/hair/hair.png",
      tops: "assets/sprites/tops/tops.png",
      bottoms: "assets/sprites/bottoms/bottoms.png",
      shoes: "assets/sprites/shoes/shoes.png"
    }
  },
  features: {
    label: "Your real-life party",
    title: "HABIT TRACKER WITH A CHARACTER FOR EVERY ROLE",
    subtitle: "Stop mixing up your roles. Each character represents a different part of who you are - The Developer, The Athlete, The Creator, The Student. Level them up independently.",
    items: [
      {
        id: "feat-rituals",
        badge: "+XP",
        title: "DAILY RITUALS",
        description: "Build streaks on habits tied to each character. Every check-in earns XP and moves your character closer to the next level.",
        details: [
          "Three habit types: Check (binary), Count (reps), Measure (tracked amounts)",
          "Assign habits to specific characters - separate your skill trees",
          "Streak tracking prevents decision paralysis: pick one character per day",
          "Daily, weekly, or custom frequency targets",
          "XP reward scales with streak length"
        ]
      },
      {
        id: "feat-quests",
        badge: "+XP",
        title: "QUEST BOARD",
        description: "Frame your goals as quests. Assign tasks to characters, set difficulty ratings (1–10), and earn XP for completion.",
        details: [
          "Difficulty slider (1–10) scales XP reward",
          "Subtask breakdowns for complex projects",
          "Voice memo notes on any quest",
          "Due date chips and overdue warnings",
          "Link tasks to the character role they belong to"
        ]
      },
      {
        id: "feat-focus",
        badge: "+XP",
        title: "COZY PIXEL FOCUS TIMER",
        description: "Enter deep focus without burnout. Sit your character in a pixel-art sanctuary with ambient soundscapes. ADHD-friendly and streak-proof.",
        details: [
          "Two modes: Countdown (Pomodoro-style) and Endurance (open-ended)",
          "Layered pixel art study room with customizable ambience",
          "Your character earns XP alongside you",
          "Focus minutes tracked per character",
          "Live Activity on iOS lock screen"
        ]
      },
      {
        id: "feat-chars",
        badge: "+XP",
        title: "CHARACTER SYSTEM",
        description: "Create pixel art avatars for each life role. Customize them, unlock cosmetics, and watch your real-life stat distribution.",
        details: [
          "12 classes tied to real-life archetypes (Developer, Athlete, Scholar, etc.)",
          "Layered sprite customization: skin, hair, outfit, accessories",
          "Unlock cosmetics via habits, tasks, and focus sessions",
          "Full lore page per character with activity history",
          "See your stat distribution across all roles"
        ]
      },
      {
        id: "feat-voice",
        badge: "LOG",
        title: "VOICE MEMOS",
        description: "Record thoughts directly on tasks or as standalone notes. Perfect for brain-dumping, progress logs, or idea capture.",
        details: [
          "One-tap record from the home tab",
          "Attach memos to any task or quest",
          "Rename and organize recordings",
          "Stored locally on your device",
          "Link to characters for context"
        ]
      },
      {
        id: "feat-sync",
        badge: "SYNC",
        title: "SYNC & OFFLINE",
        description: "Works fully offline. Sign in to sync your data across devices seamlessly - pick up right where you left off.",
        details: [
          "Full offline-first functionality",
          "Optional cloud sync via account",
          "Apple & Google Sign-In supported",
          "Guest mode with no account required",
          "Auto-sync in background"
        ]
      }
    ]
  },
  gallery: {
    label: "See it in action",
    title: "TURN MULTIPLE ROLES INTO A PARTY",
    subtitle: "Create characters for each identity. Assign habits and quests. Watch your stat distribution across all roles.",
    screenshots: [
      {
        src: "assets/screenshots/screenshot-1.jpeg",
        alt: "Pixel art habit tracker RPG home screen with life role character and daily progress"
      },
      {
        src: "assets/screenshots/screenshot-2.jpeg",
        alt: "Gamified productivity app quest board with tasks and difficulty-based XP"
      },
      {
        src: "assets/screenshots/screenshot-3.jpeg",
        alt: "Habit tracker RPG screen showing rituals, streaks, and XP rewards"
      },
      {
        src: "assets/screenshots/screenshot-4.jpeg",
        alt: "ADHD-friendly focus room with ambient sounds in the Productivitism life RPG app"
      }
    ]
  },
  research: {
    label: "Backed by research",
    title: "ADHD-FRIENDLY HABIT TRACKER, BACKED BY RESEARCH",
    subtitle: "Productivitism's pixel aesthetic and no-punishment loops aren't a gimmick. they come from published research on behavioral psychology and cognitive load."
  },
  download: {
    label: "Start Today",
    title: "BEGIN YOUR QUEST",
    subtitle: "Free during Early Access. No credit card required.",
    tagline: "Free during Early Access",
    webAppUrl: "https://app.productivitism.com",
    webAppNote: "No install. Runs right in your browser.",
    divider: "or skip the install",
    appStoreUrl: "https://apps.apple.com/us/app/productivitism-life-rpg/id6761625990",
    googlePlayUrl: "https://play.google.com/store/apps/details?id=com.productivitism.app",
    appStoreText: "Download on the",
    googlePlayText: "Get it on"
  },
  instagram: {
    label: "From the feed",
    title: "PRODUCTIVITY PSYCHOLOGY",
    subtitle: "Short videos on why your brain works the way it does, and how to make it work for you.",
    profileUrl: "https://www.instagram.com/productivitism.app/",
    // Post shortcodes from instagram.com/p/<code>/ - newest first. Swap these to feature other posts.
    posts: [
      { code: "Dgwd7BKkV_k" },
      { code: "DgwdwPlRAXw" },
      { code: "Dgsg8OHNde3" },
      { code: "DgqlMTvPSIl" },
      { code: "Dgo4IuqpkKC" },
      { code: "DglGDm5tMr4" }
    ]
  },
  nav: {
    links: [
      { label: "Features", href: "#features" },
      { label: "Screenshots", href: "#screenshots" },
      { label: "Instagram", href: "#instagram" },
      { label: "Compare", href: "/alternatives" },
      { label: "Web Version", href: "https://app.productivitism.com" },
      { label: "Download", href: "#download" }
    ]
  },
  footer: {
    copyright: "© 2026 Productivitism. All rights reserved.",
    links: [
      { label: "Habitica Alternatives", href: "/alternatives" },
      { label: "Productivitism vs Habitica", href: "/vs-habitica" },
      { label: "Best Gamified Habit Trackers", href: "/best-gamified-habit-tracker-apps" },
      { label: "ADHD Habit Tracker", href: "/adhd-habit-tracker" },
      { label: "Pixel Art Focus Timer", href: "/pixel-art-focus-timer" },
      { label: "Life RPG App", href: "/life-rpg-app" },
      { label: "Web Version", href: "https://app.productivitism.com" },
      { label: "Privacy", href: "privacy.html" },
      { label: "Terms", href: "terms.html" }
    ]
  }
};

if (typeof module !== 'undefined' && module.exports) {
  module.exports = DATA;
}
