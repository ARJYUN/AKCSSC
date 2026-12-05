import logoMBITS from '../assets/logos/IEEESBMBITS.jpg';
import logoIEEE from '../assets/logos/IEEE.png';
import logoCSKS from '../assets/logos/IEEECSKS.png';
import logoAKCSSC from '../assets/logos/AKCSSC.webp';
import photoAbout from '../assets/images/akcssc2.webp';
import photoChapter from '../assets/images/csks-agm.png';
import photoAkcssc2025 from '../assets/images/akcssc2025.avif';
import eventPoster1 from '../assets/events/1.webp';
import eventPoster2 from '../assets/events/2.webp';
import eventPoster3 from '../assets/events/3.webp';
import { galleryPhotos } from '../assets/galleryImages';

/**
 * Centralized content configuration for AKCSSC 2026
 * Easily update text, dates, pricing, links, gallery items, and host details here.
 */
export const siteContent = {
  preloader: {
    subtitle: "ALL KERALA COMPUTER SOCIETY\nSTUDENT CONVENTION"
  },

  navigation: {
    logo: {
      src: logoAKCSSC,
      alt: "AKCSSC 2026",
      ariaLabel: "AKCSSC 2026",
      href: "#home"
    },
    links: [
      { label: "Home", href: "#home" },
      { label: "About", href: "#about" },
      { label: "Register", href: "#register" },
      { label: "Gallery", href: "#gallery" }
    ],
    ctaButton: {
      label: "Register",
      href: "#register"
    }
  },

  hero: {
    ghostText: "2026",
    partners: [
      { text: "IEEE Computer Society\nKerala Chapter" },
      { text: "80th Anniversary\nCelebration" },
      { text: "IEEE" }
    ],
    subtitle: {
      title: "All Kerala Computer Society\nStudent Convention",
      year: "2026"
    },
    ticketBadge: {
      dateTag: "_dates",
      dates: "DEC 20 – 22",
      hostTag: "_our.host",
      hostVenue: "MBITS, Kothamangalam"
    },
    countdown: {
      targetDate: "2026-12-20T09:00:00+05:30",
      ariaLabel: "Countdown to December 20, 2026"
    },
    ctaButtons: [
      { label: "Register Now", href: "#register", className: "btn" },
      { label: "_read.more", href: "#about", className: "ghostbtn" }
    ]
  },

  about: {
    tag: "_about.akcssc",
    headingText: "About ",
    photo: photoAbout,
    photoLabel: "AKCSSC group photo",
    thematicDays: ["Explore", "Elevate", "Endure"],
    calendar: {
      month: "DECEMBER",
      daysOfWeek: ["sun", "mon", "tue", "wed", "thu", "fri", "sat"],
      startDay: 13,
      endDay: 31,
      ariaLabel: "December 2026 calendar, 20 to 22 highlighted",
      defaultDayInfo: "_click.a.date"
    }
  },

  akcssc2025: {
    tag: "_akcssc.2025",
    heading: "AKCSSC 2025",
    photo: photoAkcssc2025,
    photoLabel: "AKCSSC 2025 photo",
    thematicDays: ["Resonate", "Ignite", "Legacy"]
  },

  chapter: {
    crossStyle: { top: "110px", right: "6%" },
    tag: "_about.chapter",
    heading: "About IEEE Computer Society Kerala Chapter",
    photo: photoChapter,
    photoLabel: "IEEE Computer Society Kerala Chapter photo",
    paragraphs: [
      "The IEEE Computer Society Kerala Chapter, founded in 1985, has grown from a small group of passionate computer science enthusiasts into the largest Computer Society Chapter in the world, with 58 active Student Branch Chapters and over 2,400 members. It continues to empower and connect its community through learning, collaboration, and leadership. Major initiatives such as the All Kerala Computer Society Student Convention (AKCSSC) and the All India Computer Society Student and Young Professional Congress (AICSSYC-23) have played a key role in strengthening this ecosystem.",
      "Its consistent efforts have earned notable recognitions, including the IEEE Computer Society Outstanding Chapter Award (2018), the Early Career Professionals Engagement Award (2022), and the IEEE Kerala Section Outstanding Large Society Chapter Award (2023). These achievements reflect the dedication of the volunteers whose ideas, hard work, and teamwork have shaped the Chapter’s supportive community."
    ]
  },

  host: {
    tag: "_our.host",
    heading: "Meet our ",
    srHost: "host",
    imageAriaLabel: "HOST: MBITS campus building, Kothamangalam",
    campus: {
      main: "MBITS",
      city: "KOTHAMANGALAM"
    },
    paragraphs: [
      "The IEEE Student Branch at Mar Baselios Institute of Technology and Science (MBITS), Kothamangalam is a vibrant and committed community dedicated to promoting technical excellence, leadership, and innovation among students. Through a wide array of events, workshops, and competitions, the branch continually empowers learners in programming, emerging technologies, and essential professional skills.",
      "IEEE SB MBITS proudly hosts AKCSSC 2026, uniting students across Kerala to learn, collaborate, and envision the future of technology."
    ]
  },

  events: {
    tag: "_events",
    heading: "Events",
    items: [
      {
        number: "01",
        category: "_workshop",
        title: "COSINE OF TRUTH",
        description: "Hands-on session to build a Retrieval-Augmented Generation (RAG) system from scratch.",
        details: "Dive into Retrieval-Augmented Generation at AKCSSC 2026 in this guided workshop where you learn how embeddings, vector similarity, and language models work together to build a complete RAG pipeline from the ground up.",
        modalSpeakers: [
          {
            name: "Gregory Kurien",
            role: "Program Coordinator, GSAC, IEEE CS Kerala Chapter"
          }
        ],
        poster: eventPoster1,
        posterAlt: "Cosine of Truth workshop poster"
      },
      {
        number: "02",
        category: "_workshop",
        title: "CNTRL + DESIGN",
        description: "Hands-on design session focused on mastering Figma workflows from scratch.",
        details: "An interactive design workshop tailored for creators and developers to master Figma from scratch — covering layout grids, reusable components, interface systems, and modern prototyping workflows.",
        modalSpeakers: [
          {
            name: "Sameen Sardar S",
            role: "CMO & Co-Founder, Tenztro Pvt Ltd."
          }
        ],
        poster: eventPoster2,
        posterAlt: "CNTRL + DESIGN workshop poster"
      },
      {
        number: "03",
        category: "_workshop",
        title: "LLAMA ON THE LOOSE",
        description: "Hands-on session to run your own AI models locally on your machine using Ollama.",
        details: "Explore private, offline generative AI by setting up and running open-weight language models directly on your own hardware using Ollama — zero cloud dependency required.",
        modalSpeakers: [
          {
            name: "Vaishakh Suresh",
            role: "SDE, Mygate"
          },
          {
            name: "Viswanatha Kartha V",
            role: "SDE, IBM"
          }
        ],
        poster: eventPoster3,
        posterAlt: "Llama on the Loose workshop poster"
      }
    ]
  },

  schedule: {
    tag: "_schedule",
    heading: "Schedule",
    days: [
      {
        id: "day-01",
        dayCode: "_day.01",
        date: "20 DEC",
        theme: "Explore",
        sessions: [
          { time: "01", title: "Registration" },
          { time: "02", title: "Inaugration" },
          { time: "03", title: "Ice Breaker" },
          { time: "04", title: "Music Band" }
        ]
      },
      {
        id: "day-02",
        dayCode: "_day.02",
        date: "21 DEC",
        theme: "Elevate",
        sessions: [
          { time: "01", title: "Workshop Phase I" },
          { time: "02", title: "Workshop Phase II" },
          { time: "03", title: "Industrial Visit" },
          { time: "04", title: "Camp Fire" }
        ]
      },
      {
        id: "day-03",
        dayCode: "_day.03",
        date: "22 DEC",
        theme: "Endure",
        sessions: [
          { time: "01", title: "Adventure Trek" },
          { time: "02", title: "Panel Discussion" },
          { time: "03", title: "Closing Ceremony" }
        ]
      }
    ]
  },

  tickets: {
    tag: "_tickets",
    heading: "Tickets",
    includesHeading: "Includes:-",
    includes: [
      "Workshops",
      "Panel Discussion",
      "Goodies",
      "Food and Refreshments",
      "Accomodation",
      "Networking Opportunity",
      "Culturals",
      "Trekking"
    ],
    tiers: [
      {
        title: "IEEE CS Member",
        price: "₹1100",
        numericPrice: 1100,
        btnText: "Register Now",
        href: "https://netfyo.com/akcssc26"
      },
      {
        title: "IEEE Member",
        price: "₹1250",
        numericPrice: 1250,
        btnText: "Register Now",
        href: "https://netfyo.com/akcssc26"
      },
      {
        title: "Non-IEEE Member",
        price: "₹1400",
        numericPrice: 1400,
        btnText: "Register Now",
        href: "https://netfyo.com/akcssc26"
      }
    ]
  },

  poweredBy: {
    tag: "_powered.by",
    heading: "Powered by",
    chips: [
      {
        title: "IEEE Student Branch MBITS",
        logo: logoMBITS,
        alt: "IEEE Student Branch MBITS"
      },
      {
        title: "IEEE",
        logo: logoIEEE,
        alt: "IEEE"
      },
      {
        title: "IEEE Computer Society Kerala Chapter",
        sub: "80th Anniversary",
        logo: logoCSKS,
        className: "chip-logo-lg",
        alt: "IEEE Computer Society Kerala Chapter · 80th Anniversary"
      }
    ]
  },

  gallery: {
    tag: "_gallery",
    heading: "Gallery",
    panels: [
      { className: "gp p1", src: galleryPhotos.p1, label: "_awards", ariaLabel: "AKCSSC gallery photo 1" },
      { className: "gp p2", src: galleryPhotos.p2, label: "_akcssc", ariaLabel: "AKCSSC gallery photo 2" },
      { className: "gp p3", src: galleryPhotos.p3, label: "_events", ariaLabel: "AKCSSC gallery photo 3" },
      { className: "gp p4", src: galleryPhotos.p4, label: "_on.stage", ariaLabel: "AKCSSC gallery photo 4" },
      { className: "gp p5", src: galleryPhotos.p5, label: "_campfire", ariaLabel: "AKCSSC gallery photo 5" },
      { className: "gp p6", src: galleryPhotos.p6, label: "_culturals", ariaLabel: "AKCSSC gallery photo 6" },
      { className: "gp p7", src: galleryPhotos.p7, label: "_lantern", ariaLabel: "AKCSSC gallery photo 7" },
      { className: "gp p8", src: galleryPhotos.p8, label: "_activities", ariaLabel: "AKCSSC gallery photo 8" },
      { className: "gp p9", src: galleryPhotos.p9, label: "_music", ariaLabel: "AKCSSC gallery photo 9" }
    ]
  },

  footer: {
    logo: {
      src: logoAKCSSC,
      alt: "AKCSSC 2026",
      ariaLabel: "AKCSSC 2026"
    },
    socialLinks: [
      { name: "Instagram", code: "ig", href: "https://www.instagram.com/ieeecsks" },
      { name: "LinkedIn", code: "in", href: "https://www.linkedin.com/company/ieeecsks/" },
      { name: "WhatsApp", code: "wa", href: "https://www.whatsapp.com/channel/0029VaKFZ0e0bIdpmuDApI2t" }
    ],
    finePrint: [
      "Privacy Policy | © 2026 IEEE CSKS",
      "Developed by Web Masters CSKS",
      [
        { label: "cs.ieeekerala.org", href: "https://cs.ieeekerala.org" },
        " / ieeecsks"
      ]
    ],
    usefulLinksTitle: "Useful Links",
    usefulLinks: [
      { label: "IEEE", href: "https://www.ieee.org/" },
      { label: "IEEE Computer Society", href: "https://www.computer.org/" },
      { label: "IEEE CS Kerala", href: "https://cs.ieeekerala.org/" }
    ]
  }
};
