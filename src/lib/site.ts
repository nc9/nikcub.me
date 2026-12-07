export const siteConfig = {
  name: "Nik Cubrilovic",
  title: "Nik Cubrilovic | Data and AI engineering, infosec",
  description:
    "Nik Cubrilovic, an engineer in Sydney, writing about AI, data engineering, model training and security.",
  url: "https://nikcub.me",
  ogImage: "/og-default.png",
  author: "Nik Cubrilovic",
  twitter: "@dir",
  social: {
    twitter: "https://x.com/dir",
    github: "https://github.com/nc9",
    linkedin: "https://www.linkedin.com/in/nikcub/",
    wikipedia: "https://en.wikipedia.org/wiki/Nik_Cubrilovic",
    hackerNews: "https://news.ycombinator.com/user?id=nikcub",
    email: "mailto:nik@nikcub.me",
  },
} as const

export type SiteConfig = typeof siteConfig
