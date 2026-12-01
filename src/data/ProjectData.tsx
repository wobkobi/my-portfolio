// src/data/ProjectData.tsx
// Project cards. The first link is the GitHub repo; an optional second link renders as
// "Live Preview" (a deployed site or store listing).
import { Project } from "@/types/Types";

export const projects: Project[] = [
  {
    id: "6",
    name: "To the Point Tech Website",
    description:
      "Public website and online booking system for my IT support business, deployed on Vercel.\n" +
      "Shows live availability from Google Calendar, with 15-minute holds to prevent double-bookings.\n" +
      "Automates booking confirmations, reminders, and review requests.\n" +
      "Admin dashboard for bookings, PDF invoices, bookkeeping, and contacts.",
    links: ["https://github.com/wobkobi/tech-support-site", "https://www.tothepoint.co.nz"],
    skills: [
      "Next.js",
      "React",
      "TypeScript",
      "Tailwind CSS",
      "Prisma",
      "Google APIs",
      "OpenAI API",
      "Anthropic API",
      "Resend",
      "Zod",
      "Vercel",
    ],
  },
  {
    id: "7",
    name: "VidGrab",
    description:
      "Firefox add-on plus a Windows helper for downloading YouTube videos, Shorts, playlists, and channels in one click.\n" +
      "Video or audio output, with quality, codec, clip, and file-size limit options.\n" +
      "Parallel download queue with pause, resume, cancel, and retry.\n" +
      "The helper talks to Firefox over native messaging and keeps yt-dlp and FFmpeg up to date itself.",
    links: [
      "https://github.com/wobkobi/VidGrab",
      "https://addons.mozilla.org/firefox/addon/vidgrab/",
    ],
    skills: [
      "Go",
      "JavaScript",
      "WebExtensions",
      "Native messaging",
      "FFmpeg",
      "yt-dlp",
      "GitHub Actions",
    ],
  },
  {
    id: "8",
    name: "Pic Cabinet",
    description:
      "Windows tray app for To the Point Tech that keeps a photo library tidy on its own.\n" +
      "Files every photo and video into year and month folders by when it was taken, and gathers holidays into trip folders.\n" +
      "Keeps Live Photos, RAW twins, and sidecar files with their photo.\n" +
      "Runs entirely on the PC, and every change can be undone.",
    links: "https://github.com/wobkobi/pic-cabinet",
    skills: ["Rust", "Tauri", "React", "TypeScript", "MapLibre", "NSIS installer", "CodeQL"],
  },
  {
    id: "1",
    name: "AT Route Performance",
    description:
      "Measures how far Auckland Transport runs from its own published schedule.\n" +
      "Polls AT's GTFS-RT feed every couple of minutes and stores each stop arrival with its deviation.\n" +
      "Rolls completed service days into per-route summaries behind daily boards, rankings, and per-route and per-stop pages.\n" +
      "Counts cancellations separately and filters out ghost readings so a cancelled service cannot flatter a route.",
    links: [
      "https://github.com/wobkobi/at-route-performance",
      "https://at-route-performance.vercel.app/",
    ],
    skills: ["TypeScript", "Next.js", "MongoDB", "Leaflet", "Auckland Transport API (GTFS-RT)"],
  },
  {
    id: "3",
    name: "ChatGPT Discord Bot",
    description:
      "Discord bot using the OpenAI API to generate replies with configurable personality, tailored to each user.\n" +
      "Thread-aware memory, emoji replacement, LaTeX-to-image conversion, and image/file inputs enhance chats.\n" +
      "Slash commands for controlling cooldown between messages, encrypted memory storage, and rotating logs make debugging easy.",
    links: "https://github.com/wobkobi/discord-chatgpt-bot",
    skills: [
      "TypeScript",
      "discord.js",
      "OpenAI API",
      "MathJax",
      "sharp",
      "Encrypted storage",
      "Winston logging",
      "Docker",
    ],
  },
  {
    id: "5",
    name: "ReactionBot",
    description:
      "Discord bot for a group chat: phrase reactions, country flags, and replies when pinged.\n" +
      "Moves social media links to a media channel, rewritten so they embed and stripped of tracking parameters.\n" +
      "Keeps per-server word counters with global leaderboards.\n" +
      "Listens in voice channels, transcribes speech locally, and plays a sound bite when it hears a trigger word.",
    links: "https://github.com/wobkobi/reactionBot",
    skills: ["TypeScript", "discord.js", "Discord voice", "Speech-to-text", "Docker Compose"],
  },
  {
    id: "9",
    name: "wplace Palette Mapper",
    description:
      "Redraws any image using only the 63 colours wplace allows.\n" +
      "Matches colours with CIEDE2000, so the closest colour is the one that looks closest to the eye.\n" +
      "Dithers photos so they stay smooth, and keeps pixel art crisp.\n" +
      "Processes whole folders in parallel.",
    links: "https://github.com/wobkobi/wplace",
    skills: ["Python", "NumPy", "Pillow", "Colour science", "Dithering", "pytest"],
  },
  {
    id: "4",
    name: "Triangle Location Dashboard",
    description:
      "Website to select addresses and candidate meeting places on Google Maps.\n" +
      "Computes geographic midpoint and picks the most central option.\n" +
      "Drag-and-drop lists and auto-fit map bounds for better UX.\n" +
      "Ranks by real driving times via the Routes API, falling back to straight-line distance.",
    links: ["https://github.com/wobkobi/project-triangle", "https://project-triangle.vercel.app/"],
    skills: ["TypeScript", "Next.js", "Tailwind CSS", "Google Maps JavaScript API", "Places API"],
  },
  {
    id: "2",
    name: "Discord Events-to-iCal Bot",
    description:
      "Slash command exports upcoming Discord events to a universal .ics feed.\n" +
      "Handles timezone conversion and auto-fills missing end times.\n" +
      "Attaches the .ics file directly in Discord.",
    links: "https://github.com/wobkobi/discord-event-to-ics",
    skills: ["Python", "Pycord", "aiohttp", "iCalendar (ICS)"],
  },
];
