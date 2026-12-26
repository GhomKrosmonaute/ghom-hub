import type { Dictionary } from "./fr";

export const en: Dictionary = {
  meta: {
    title: "No Brain No Game — Video game studio",
    description:
      "Independent studio making tactical and strategy games you play in the browser. No brain, no game.",
  },
  stages: {
    aria: "Sections",
    jeux: "Games",
    studio: "Studio",
    "insert-coin": "News",
  },
  nav: {
    navigation: "Navigation",
    start: "Title screen",
    games: "Play a game",
    systems: "Systems",
    hub: "Back to ghom.fr",
    sfx: "Sound effects",
    language: "Passer en français",
    soon: "soon",
    support: "Support the studio",
  },
  contextMenu: {
    link: "Targeted link",
    openLink: "Open in a new tab",
    copyLink: "Copy link address",
    copied: "Address copied",
    nativeHint: "Shift + right click: browser menu",
  },
  bezel: {
    credit: "CREDIT",
    language: "Language",
  },
  hero: {
    kicker: "INDEPENDENT VIDEO GAME STUDIO · EST. 2025",
    pitch:
      "Tactical and strategy games you play right in your browser. Here, every victory is earned:",
    highlight: "no brain, no game.",
    cta: "See all {count} games",
  },
  games: {
    stage: "SELECT YOUR GAME",
    title: "Choose your game",
    keys: "← → select · ↵ play",
    aria: "Games",
    empty: "NO CARTRIDGE INSERTED",
    genre: "Genre",
    players: "Players",
    platforms: "Platforms",
    release: "Year",
    play: "Play",
    soon: "Coming soon",
    source: "Source code",
  },
  video: {
    heading: "Videos",
    untitled: "Video {n}",
    watch: "Watch the demo",
    previous: "Previous video",
    next: "Next video",
    close: "Close",
    notice: "played through YouTube",
  },
  studio: {
    stage: "HOW TO PLAY",
    title: "The studio",
    body: "No Brain No Game is an independent studio making tactical and strategy games. No brain, no game: our matches are won by anticipating, planning and reading your opponent. Founded and run by",
    rule: "RULE #{n}",
    rules: [
      {
        title: "Every move counts",
        text: "No dice deciding for you: you win because you read the game better.",
      },
      {
        title: "Easy to learn, hard to master",
        text: "Rules that fit on a card, depth you keep digging into for months.",
      },
      {
        title: "Zero install",
        text: "One link, one browser, go. On desktop and mobile alike.",
      },
    ],
    ticker: [
      "BRAIN REQUIRED",
      "GAMES YOU PLAY IN THE BROWSER",
      "MADE IN FRANCE",
      "INSERT COIN",
      "THINK BEFORE YOU PLAY",
    ],
    stats: {
      games: "GAMES",
      playable: "PLAYABLE",
      inDev: "IN PRODUCTION",
      brain: "BRAIN REQUIRED",
    },
  },
  insertCoin: {
    stage: "INSERT COIN",
    title: "Never miss a game",
    body: "Leave your e-mail to hear about every new game. No spam, just releases and challenges worthy of you.",
    email: "E-mail",
    placeholder: "player1@example.com",
    submit: "Sign up",
    accepted: "CREDIT ADDED",
    acceptedDetail: "CREDIT ADDED · You'll hear about new releases.",
    rejected: "COIN REJECTED",
    outOfOrder: "OUT OF ORDER · Try again later.",
  },
  support: {
    kicker: "CONTINUE?",
    title: "Support the studio",
    body: "All our games are free, with no ads or in-app purchases, and most are open source. The studio earns nothing: every coffee pays for development time.",
    cta: "Buy me a coffee",
    note: "Via Buy Me a Coffee · no sign-up",
  },
  footer: {
    by: "A STUDIO BY",
    support: "$ SUPPORT",
  },
  notFound: {
    code: "404 · LEVEL NOT FOUND",
    title: "GAME OVER",
    continue: "▶ CONTINUE?",
  },
};
