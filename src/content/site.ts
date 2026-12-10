export const site = {
  name: "Julio Blay",
  role: "Product designer",
  title: "Julio Blay — Product Designer",
  description:
    "Product designer for fintech and B2B SaaS: payments, credit and logistics. Selected work, about and contact.",
  // NEXT_PUBLIC_SITE_URL wins (set it once the site has its own domain);
  // on Vercel the production address is used automatically.
  url:
    process.env.NEXT_PUBLIC_SITE_URL ??
    (process.env.VERCEL_PROJECT_PRODUCTION_URL
      ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
      : "http://localhost:3000"),
  email: "juliobk@hotmail.com",
  location: "São Paulo",
  status: "Open to new opportunities",
  links: [
    { label: "LinkedIn", href: "https://www.linkedin.com/in/julio-blay-kocinas/" },
    { label: "Medium", href: "https://medium.com/@juliokoc" },
  ],
  hero: {
    title: "Product designer for messy, regulated, multi‑stakeholder products.",
    lead: "Payments at Fiserv, solar financing at Solfácil, a freight marketplace at TruckPad. I turn business rules, edge cases and competing teams into flows people actually understand. Based in São Paulo.",
  },
  about: {
    title:
      "I’m a designer and a writer, and I do my best work close to research, data and the teams who build.",
    body: "I studied audiovisual before finding product design. Since 2020 I’ve worked on a freight marketplace, solar energy financing and payments. Outside work I write fiction and essays, follow basketball and have travelled to more than 20 countries on four continents.",
  },
  contact: {
    title: "Let’s work together.",
    body: "Open to product design roles and freelance projects. Send me a message and I’ll reply by email.",
  },
  clients: [
    { name: "Fiserv", src: "/logos/fiserv.svg", width: 239, height: 120, displayHeight: 30 },
    { name: "Solfácil", src: "/logos/solfacil.svg", width: 160, height: 39, displayHeight: 26 },
    { name: "TruckPad", src: "/logos/truckpad.png", width: 300, height: 64, displayHeight: 22 },
  ],
} as const;
