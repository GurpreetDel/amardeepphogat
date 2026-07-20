/**
 * ─────────────────────────────────────────────────────────────────
 *  ALL SITE CONTENT LIVES HERE.
 *
 *  Facts below were researched from public sources (July 2026):
 *  - Instagram: https://www.instagram.com/amardeep_phogat/
 *    Bio: Actor · 199 posts · 184K followers
 *  - IMDB nm12089936: known for Barsaat (2022), "Bewafa Tera
 *    Masoom Chehra" (2020), "Parche" (2021)
 *  - NETTV4U/haryanvicelebrities bios: 3 years of theatre →
 *    Punjabi film "The Youth" (2016); modeling from 2017;
 *    lead in debut Hindi film "Ek Kahani" (2018)
 *  - Poster photos (credits read off his own posts):
 *    · Bewafa Tera Masoom Chehra — T-Series, sung by Jubin
 *      Nautiyal, feat. Karan Mehra, Ihana Dhillon & Amardeep
 *      Phogat — 300 Million+ views on YouTube
 *    · Fauji 2 — trailer out, from 18 Nov, Mon–Thu 9 PM
 *    · Khara Khara Pani — Vibe Entertainment, singer Shahzad Ali,
 *      feat. Nyra Banerjee & Amardeep Phogat
 *    · Hum Jo Baar Baar — Happy Music (Anurag Bedi), singer Saaj
 *      Bhatt, starring Kalash Rohila & Amardeep Phogat
 *    · Thums Up "toofan" post tagging @jaspritb1
 *
 *  Photos: drop image files into /public/photos and reference them
 *  as "/photos/filename.jpg" below.
 * ─────────────────────────────────────────────────────────────────
 */

export const site = {
  name: "Amardeep Phogat",
  tagline: "Amardeep Phogat · Actor · Model · Athlete",
  heroIntro:
    "From three years of theatre to a 300-million-view T-Series frame — the Haryanvi actor-model who trains like a sportsman, rides like a storm, and runs mountains for fun.",
  disclaimer:
    "This is an unofficial tribute website made with admiration by a friend. It is not affiliated with, endorsed by, or connected to Amardeep Phogat or any label, channel or brand. All images belong to their respective owners; photos are from his public Instagram (@amardeep_phogat). Facts are compiled from public sources. Sessions and bookings listed on the Members page are arranged directly with Amardeep over Instagram — this site processes no payments. Any rights holder may request removal and it will be honoured promptly.",
}

export const about = {
  heading: "About",
  paragraphs: [
    "Amardeep Phogat earned his craft the long way: three years of theatre before the Punjabi film The Youth (2016) opened the door, a modelling run from 2017 that put him in magazines, and a lead role in his debut Hindi film Ek Kahani (2018). Since then the reel has only grown — Barsaat (2022), Parche (2021), and the T-Series ballad everyone knows him from.",
    "That ballad is \"Bewafa Tera Masoom Chehra\" — sung by Jubin Nautiyal, with Amardeep alongside Karan Mehra and Ihana Dhillon — now past 300 million views on YouTube. The momentum kept building: Fauji 2 on television, \"Khara Khara Pani\" with Nyra Banerjee, \"Hum Jo Baar Baar\" on Happy Music, and a Thums Up toofan campaign in the company of Jasprit Bumrah.",
    "Off camera he keeps the mindset of a sportsman — the physique is built in the gym and tested in the wild: ten days of running across Leh, Ladakh and Kashmir in thin air and extreme cold, pull-ups on fallen trees, and a horse befriended at Pangong. In his own words: \"Earth feels more like home than walls ever did.\"",
  ],
  stats: [
    { value: "184K", label: "Instagram Followers" },
    { value: "300M+", label: "Views — Bewafa Tera Masoom Chehra" },
    { value: "2016", label: "Screen Debut" },
    { value: "3", label: "Industries — Punjabi · Haryanvi · Hindi" },
  ],
  portrait: "/photos/ig-DYCjndrmRlJ.jpg" as string | null,
}

export type Film = {
  title: string
  year: string
  role: string
  description: string
  poster: string | null // e.g. "/photos/film1.jpg"
  tag: string
  trailerId: string | null // YouTube video ID, plays in the lightbox
  watchUrl: string | null // original link
}

export const films: Film[] = [
  {
    title: "Bewafa Tera Masoom Chehra",
    year: "2020",
    role: "Featured · with Karan Mehra & Ihana Dhillon",
    description:
      "The T-Series heartbreak anthem sung by Jubin Nautiyal — 300 Million+ views on YouTube and counting. The frame that made his face familiar to all of India.",
    poster: "/photos/ig-COvBjtoBZ45.jpg",
    tag: "300M+ Views 💔",
    trailerId: null,
    watchUrl: "https://www.instagram.com/p/COvBjtoBZ45/",
  },
  {
    title: "Fauji 2",
    year: "2025",
    role: "Cast",
    description:
      "\"Mark your calendars and brace yourselves for the next generation of Faujis! A new era of courage and sacrifice begins.\" On air Mon–Thu, 9 PM.",
    poster: "/photos/ig-DB3QmFNxdY6.jpg",
    tag: "Television 🎖️",
    trailerId: null,
    watchUrl: "https://www.instagram.com/p/DB3QmFNxdY6/",
  },
  {
    title: "Khara Khara Pani",
    year: "2026",
    role: "Lead · with Nyra Banerjee",
    description:
      "\"A story of love, separation, and emotions.\" The Vibe Entertainment single in the soulful voice of Shahzad Ali — fire, tears and one unforgettable poster.",
    poster: "/photos/ig-DadKmiRo7QE.jpg",
    tag: "Music Video 🌊",
    trailerId: null,
    watchUrl: "https://www.instagram.com/p/DapeSKJoURD/",
  },
  {
    title: "Hum Jo Baar Baar",
    year: "2026",
    role: "Lead · with Kalash Rohila",
    description:
      "\"Har baar wahi naam… aur dil phir wahi ruk jaaye.\" The Happy Music romance sung by Saaj Bhatt — out now on YouTube.",
    poster: "/photos/ig-DX8ghfWh2Et.jpg",
    tag: "Music Video ❤️",
    trailerId: null,
    watchUrl: "https://www.instagram.com/p/DX8ghfWh2Et/",
  },
  {
    title: "The Films",
    year: "2016–22",
    role: "Actor",
    description:
      "The Youth (2016, Punjabi debut) · Ek Kahani (2018, Hindi lead debut) · Parche (2021) · Barsaat (2022). Three industries, one grind.",
    poster: "/photos/ig-Dafk4XgiBbm.jpg",
    tag: "Filmography 🎬",
    trailerId: null,
    watchUrl: "https://www.imdb.com/name/nm12089936/",
  },
  {
    title: "Thums Up — Toofan",
    year: "2026",
    role: "Campaign Face",
    description:
      "\"Get ready for the toofan 🌪️\" — the all-black biker frame from the Thums Up campaign, sharing the storm with Jasprit Bumrah.",
    poster: "/photos/ig-DZzoAKWiC1r.jpg",
    tag: "Brand 🌪️",
    trailerId: null,
    watchUrl: "https://www.instagram.com/p/DZzoAKWiC1r/",
  },
]

export type GalleryItem = {
  src: string | null // "/photos/xyz.jpg" — null renders a styled placeholder
  caption: string
  span?: "tall" | "wide"
}

export const gallery: GalleryItem[] = [
  // All photos from his public Instagram — credits in the footer disclaimer.
  { src: "/photos/ig-COvBjtoBZ45.jpg", caption: "300 million views — Bewafa Tera Masoom Chehra" },
  { src: "/photos/ig-DZzoAKWiC1r.jpg", caption: "Toofan mode — Thums Up campaign" },
  { src: "/photos/ig-DB3QmFNxdY6.jpg", caption: "Fauji 2 — trailer out now" },
  { src: "/photos/ig-Cfl7lbtv9De.jpg", caption: "The discipline of a sportsman" },
  { src: "/photos/ig-DYCjndrmRlJ.jpg", caption: "Pangong — friends at 14,000 ft" },
  { src: "/photos/ig-DX6mDGoCOJO.jpg", caption: "Ladakh — earth over walls" },
  { src: "/photos/ig-DY12DFJIPDo.jpg", caption: "No gym? The mountains provide" },
  { src: "/photos/ig-Dafk4XgiBbm.jpg", caption: "Tropic state of mind" },
  { src: "/photos/ig-DZIEDC-mWuX.jpg", caption: "Golden hour ✌️" },
  { src: "/photos/ig-DapeSKJoURD.jpg", caption: "Khara Khara Pani — on set" },
  { src: "/photos/ig-DadKmiRo7QE.jpg", caption: "Khara Khara Pani — the poster" },
  { src: "/photos/ig-DX8ghfWh2Et.jpg", caption: "Hum Jo Baar Baar — out now" },
]

export type PressItem = {
  outlet: string
  quote: string
  url: string | null
  date: string
}

export const press: PressItem[] = [
  {
    outlet: "Instagram",
    quote:
      "10 days across Leh, Ladakh & Kashmir. Extreme cold, high altitude, and air thin enough to make every run harder than usual. Still, we ran.",
    url: "https://www.instagram.com/p/DY12DFJIPDo/",
    date: "The Expedition",
  },
  {
    outlet: "Instagram",
    quote: "Earth feels more like home than walls ever did.",
    url: "https://www.instagram.com/p/DYCjndrmRlJ/",
    date: "Ladakh",
  },
  {
    outlet: "Instagram",
    quote: "Love — it is the ultimate truth of our existence.",
    url: "https://www.instagram.com/p/DZIEDC-mWuX/",
    date: "2026",
  },
]

export type Social = {
  label: string
  handle: string
  url: string
  icon: "instagram" | "imdb" | "youtube"
}

export const socials: Social[] = [
  {
    label: "Instagram",
    handle: "@amardeep_phogat",
    url: "https://www.instagram.com/amardeep_phogat/",
    icon: "instagram",
  },
  {
    label: "IMDB",
    handle: "Amardeep Phogat",
    url: "https://www.imdb.com/name/nm12089936/",
    icon: "imdb",
  },
  {
    label: "YouTube",
    handle: "Watch the reel",
    url: "https://youtu.be/q8lJJ22xxpM",
    icon: "youtube",
  },
]
