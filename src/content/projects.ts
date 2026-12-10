import type { Img, Project } from "./types";

const img = (src: string, alt: string, width: number, height: number): Img => ({
  src,
  alt,
  width,
  height,
});

const fiserv: Project = {
  slug: "fiserv",
  company: "Fiserv",
  year: "2026",
  category: "Payments · Discovery",
  tier: "featured",
  title: "Unifying payment links across five channels",
  summary:
    "Discovery and design studies for how merchants create, share and manage payment links in the app, portals and POS terminals.",
  intro:
    "Fiserv merchants could create a payment link in five different channels, each with its own rules. I owned the Payment Link and Web Checkout experience in a discovery to map the frictions, size the opportunities and inform the roadmap.",
  facts: [
    { label: "My role", value: "Product designer (consultant)" },
    { label: "Scope", value: "Payment Link and Web Checkout, 5 channels" },
    { label: "Timeline", value: "2026" },
    { label: "Methods", value: "Heuristics, channel audit, NPS, benchmarking, journey mapping" },
  ],
  cover: img("/images/fiserv/cover.png", "Fiserv Customer Portal: creating a one-time payment link", 1280, 944),
  hero: img("/images/fiserv/cover.png", "Fiserv Customer Portal: creating a one-time payment link", 1280, 944),
  sections: [
    {
      title: "Context",
      blocks: [
        {
          type: "p",
          text: "Fiserv is a global payments and fintech company. In Brazil it serves merchants through POS terminals (Clover and Smart POS), a management app and web portals.",
        },
        {
          type: "p",
          text: "One of its products is the Payment Link: a way for merchants to charge customers remotely, with payment completed on Fiserv’s Web Checkout.",
        },
      ],
    },
    {
      title: "The challenge",
      blocks: [
        {
          type: "p",
          text: "The Payment Link could be created in five channels: the Management App, the Customer Portal, the E-SiTef portal, and the Clover and Smart POS terminals. Each had its own business rules and limitations.",
        },
        {
          type: "p",
          text: "The discovery aimed to identify the main frictions in link creation and checkout, find conversion opportunities and support roadmap prioritization.",
        },
      ],
    },
    {
      title: "Methodology",
      blocks: [
        {
          type: "p",
          text: "Six complementary methods, combining what users said, how the product behaved and what the market offered.",
        },
        {
          type: "cards",
          columns: 3,
          items: [
            { eyebrow: "01", title: "Heuristic analysis", body: "Web Checkout in production and in test, evaluated against 13 heuristics on a 4-level severity scale." },
            { eyebrow: "02", title: "Desk research", body: "Every touchpoint where merchants contract, create, manage and cancel payment links." },
            { eyebrow: "03", title: "Channel audit", body: "Feature-by-feature mapping of the payment link across five channels." },
            { eyebrow: "04", title: "NPS analysis", body: "Thousands of App and Portal comments from October 2025 to April 2026." },
            { eyebrow: "05", title: "Benchmarking", body: "An AI-assisted first pass, then a hands-on review of dozens of apps, scored in a matrix." },
            { eyebrow: "06", title: "Journey & synthesis", body: "An end-to-end journey map, consolidated insights and next steps." },
          ],
        },
      ],
    },
    {
      title: "Heuristic findings",
      blocks: [
        {
          type: "p",
          text: "The Web Checkout is where the end customer pays, so its problems hit conversion directly.",
        },
        {
          type: "cards",
          columns: 2,
          items: [
            { eyebrow: "Critical", title: "Checkout in English", body: "Brazilian customers saw the checkout in English." },
            { eyebrow: "Critical", title: "Extra steps", body: "Customers had to pick a card brand before entering their card details." },
            { eyebrow: "Major", title: "Wrong content for Pix", body: "Selecting Pix showed information about credit cards." },
            { eyebrow: "Minor", title: "Polish and copy", body: "Inconsistent icons, few card brands listed, unclear button labels and imprecise UI copy." },
          ],
        },
      ],
    },
    {
      title: "One product, five channels",
      blocks: [
        {
          type: "p",
          text: "I mapped link creation, recurring links and link management feature by feature in every channel. The same product behaved differently in each one.",
        },
        {
          type: "stats",
          items: [
            { label: "E-SiTef", value: "33 / 40", note: "One-time 12/15 · Recurring 7/8 · Management 14/17" },
            { label: "Management App", value: "28 / 40", note: "One-time 8/15 · Recurring 7/8 · Management 13/17" },
            { label: "Customer Portal", value: "28 / 40", note: "One-time 7/15 · Recurring 7/8 · Management 14/17" },
            { label: "Clover", value: "17 / 40", note: "One-time 6/15 · Recurring 0/8 · Management 11/17" },
            { label: "Smart POS", value: "0 / 40", note: "No payment link yet" },
          ],
        },
        {
          type: "p",
          text: "Some features existed only in E-SiTef, Clover had no recurring links, and Smart POS had no payment link at all.",
        },
      ],
    },
    {
      title: "Voice of the customer",
      blocks: [
        {
          type: "p",
          text: "We analyzed thousands of NPS comments from the App and Portal. Few mentioned the Payment Link, but those that did clustered around the same issues: users lacked control and visibility, and most of it could be solved through design.",
        },
        {
          type: "stats",
          items: [
            { label: "Mentioned the Payment Link", value: "< 0.5%", note: "of App and Portal NPS comments" },
            { label: "System performance", value: "8", note: "comments" },
            { label: "Cancelling or expiring links", value: "4", note: "comments" },
            { label: "Recurring payments", value: "3", note: "comments" },
          ],
        },
        {
          type: "p",
          text: "What merchants were missing: cancelling a link after sending it, controlling how long a link stays active, and seeing the status of recurring payments. Receivables advance showed up as an opportunity.",
        },
      ],
    },
    {
      title: "Benchmarking",
      blocks: [
        {
          type: "p",
          text: "We reviewed dozens of apps and systems, split link creation from checkout, and scored each player on 11 criteria (max 33 points). Mercado Pago became the reference for link creation and Rede for checkout.",
        },
        {
          type: "cards",
          columns: 3,
          items: [
            { title: "Clarity beats complexity", body: "The market converges on clear navigation, less friction at critical steps and objective communication of value." },
            { title: "Two screens are enough", body: "The best references create a link, and complete a payment, in just two screens." },
            { title: "Subscriptions are separate", body: "Competitors separate one-time links from subscriptions. Fiserv bundled both into a single flow." },
          ],
        },
        {
          type: "p",
          text: "Link creation score: Mercado Pago 30, InfinitePay 20, Fiserv 15 out of 33, tied for last among the seven players scored.",
        },
      ],
    },
    {
      title: "User journey",
      blocks: [
        {
          type: "p",
          text: "A journey map covering the merchant’s path, from discovering to cancelling a link, plus the end customer’s checkout. For each stage I documented actions, touchpoints, pains, opportunities and benchmark references.",
        },
        {
          type: "cards",
          columns: 3,
          items: [
            { eyebrow: "01", title: "Discovery", points: ["Pain: merchants only learned about the product from sales.", "Opportunity: promote the link in the App and Portal and during onboarding."] },
            { eyebrow: "02", title: "Contracting", points: ["Pain: contracting happened offline, via call center or account manager.", "Opportunity: digital self-service activation."] },
            { eyebrow: "03", title: "Link creation", points: ["Pain: each channel had its own rules and naming varied.", "Opportunity: one creation experience across channels, with a link preview."] },
            { eyebrow: "04", title: "Management", points: ["Pain: link sales appeared in two places and statuses blurred together.", "Opportunity: a single place to track link sales; duplicate or renew recurring links."] },
            { eyebrow: "05", title: "Checkout", points: ["Pain: short session expiry, English copy and an off-brand look hurt trust.", "Opportunity: detect browser language, apply the Fiserv design system, reduce steps."] },
            { eyebrow: "06", title: "Cancellation", points: ["Pain: self-service refunds only within 24h; after that, a call to support.", "Opportunity: cancellation in every portal and chargeback notifications."] },
          ],
        },
      ],
    },
    {
      title: "Key insights",
      blocks: [
        {
          type: "p",
          text: "The synthesis grouped everything we learned into four themes that guided the next steps.",
        },
        {
          type: "cards",
          columns: 2,
          items: [
            { eyebrow: "01", title: "A maturity gap, not a feature gap", body: "Features existed, but were poorly presented, organized and connected: cancellation and expiration, recurring payment status, performance." },
            { eyebrow: "02", title: "Simplify what is critical", body: "Simpler critical flows, clearer information hierarchy and language that matches users’ mental models." },
            { eyebrow: "03", title: "Connect receivables advance", body: "Offering receivables advance inside the payment link flow could bring in new customers." },
            { eyebrow: "04", title: "Hidden operational cost", body: "Dependence on the call center, rework from expired or failed links and hard-to-manage links." },
          ],
        },
      ],
    },
    {
      title: "The solution",
      blocks: [
        {
          type: "p",
          text: "The discovery turned into design studies for the Customer Portal and the Management App, starting with the one-time link. The goal was a single creation experience across channels: the same fields, the same names and the same order, adapted to each screen.",
        },
        {
          type: "p",
          text: "Link expiration, one of the gaps merchants raised in the NPS, became a field in creation instead of a hidden rule, and every flow ends in a summary the merchant reviews before the link is generated.",
        },
        {
          type: "imagePair",
          images: [
            img("/images/fiserv/portal-before.png", "Customer Portal in production: link creation in a modal over the link-type picker", 1280, 1030),
            img("/images/fiserv/cover.png", "Customer Portal study: link creation on its own page with expiration as a field", 1280, 944),
          ],
          caption:
            "Customer Portal: in production, the link was created in a modal on top of the link-type picker (left). The study gives it its own page, with all link data in one card and expiration as a field (right).",
        },
        {
          type: "image",
          image: img("/images/fiserv/app-flow.png", "Management App flow for a one-time payment link", 1600, 1107),
          caption:
            "Management App: the same structure for a one-time link — details, installments, a summary to review, then success or error.",
        },
      ],
    },
    {
      title: "The key decision",
      blocks: [
        {
          type: "p",
          text: "One question kept coming back: when a merchant offers installments, who pays the fee? The first study used a toggle, “Repassar taxa de parcelamento” (pass on the installment fee). It is the term the industry uses, but it hides the consequence for both sides.",
        },
        {
          type: "p",
          text: "The alternative asks the question in plain language and explains each answer: if the merchant pays, the fee comes out of their receivables; if the customer pays, it is added to the installments. It takes more space, but it turns a hidden setting into an informed choice about money.",
        },
        {
          type: "imagePair",
          images: [
            img("/images/fiserv/fee-toggle.png", "Installment fee as a toggle with industry jargon", 640, 1154),
            img("/images/fiserv/fee-choice.png", "Installment fee as an explicit choice explaining each outcome", 640, 1440),
          ],
          caption:
            "Two versions of the installment fee question: a toggle with industry jargon (left) and an explicit choice that explains each outcome (right).",
        },
      ],
    },
    {
      title: "Outcomes & next steps",
      blocks: [
        {
          type: "p",
          text: "These studies were still in progress when I left the project. The roadmap that came out of the discovery: equalize features across terminals, bring the new creation flow to the App, Portal and terminals, redesign the Web Checkout with the Fiserv design system, and validate the new flows in usability tests.",
        },
      ],
    },
  ],
};

const solfacilB2B: Project = {
  slug: "solfacil-b2b",
  company: "Solfácil",
  year: "2024",
  category: "Fintech · B2B SaaS",
  tier: "selected",
  title: "Rebuilding the solar financing journey for integrators",
  summary:
    "From a 2018 MVP to a new credit flow: 19 steps down to 13, tested with users and shipped.",
  intro:
    "Solfácil’s credit platform still ran on a 2018 MVP. I redesigned the end-to-end journey solar integrators use to simulate, contract and install financed projects, as part of a full platform rebuild.",
  facts: [
    { label: "My role", value: "Research, UX & UI design, prototyping, usability testing, design QA" },
    { label: "Team", value: "1 product designer (me), 1 PM, 6 engineers, 1 design ops" },
    { label: "Duration", value: "12 months" },
    { label: "Tools", value: "Figma, Miro, Confluence, Jira, Hotjar" },
  ],
  cover: img("/images/home/solfacil-b2b-cover.jpg", "Solfácil financing platform: list of solar projects", 1200, 800),
  hero: img("/images/solfacil-b2b/hero.png", "Solfácil financing platform for solar integrators", 1800, 1200),
  sections: [
    {
      title: "Context",
      blocks: [
        {
          type: "p",
          text: "Solfácil is one of the largest climate techs in Latin America, with over $160M raised from investors such as SoftBank. Its core product is financing: helping Brazilians pay for their own solar power plants.",
        },
        {
          type: "list",
          items: [
            "20,000+ business clients (solar integrators) and 100,000+ end customers: a B2B2C SaaS",
            "More than R$ 3 billion (≈ $630M) in loans for new solar installations",
            "Two other business lines: a solar-kit distributor and a services arm",
          ],
        },
      ],
    },
    {
      title: "The challenge",
      blocks: [
        {
          type: "p",
          text: "Every loan still went through an MVP built in 2018. Design, product, engineering and customer experience had mapped many problems, but the legacy architecture made every change slow and risky, and integrators felt it.",
        },
        {
          type: "p",
          text: "The goal: ship a brand-new platform on the new design system, microservices and micro-frontends, replacing the MVP gradually while keeping a clear vision of the whole end-to-end experience.",
        },
      ],
    },
    {
      title: "Research",
      blocks: [
        {
          type: "p",
          text: "We combined Hotjar feedback, CSAT, customer experience data, benchmarking and stakeholder interviews to understand where the product was and where it needed to be. Three problems stood out:",
        },
        {
          type: "list",
          items: [
            "No usable responsive experience",
            "Long waits for credit analysis",
            "Errors and friction in the loan simulation",
          ],
        },
        {
          type: "p",
          text: "I mapped the whole journey, from onboarding to collection, in a service blueprint connecting the integrator, the end customer and the internal systems behind each step.",
        },
        {
          type: "image",
          image: img("/images/solfacil-b2b/blueprint.png", "Service blueprint of the financing journey", 3392, 1444),
          caption:
            "Service blueprint of the financing journey: user actions, pains, channels and backstage processes.",
        },
      ],
    },
    {
      title: "Information architecture",
      blocks: [
        {
          type: "p",
          text: "The new structure organizes everything around the solar project. From the home, integrators start a project or follow their latest updates, and each project moves through three stages: simulation, contracting and installation, which can now be completed in one continuous flow while talking to the end customer.",
        },
        {
          type: "image",
          image: img("/images/solfacil-b2b/sitemap.jpg", "Sitemap of the new financing platform", 2194, 1822),
          caption: "Sitemap of the new financing platform.",
        },
      ],
    },
    {
      title: "Wireframes",
      blocks: [
        {
          type: "p",
          text: "Together with the design ops lead we defined a shell with sidebar, header and content area. Two screen types cover the product: section homes, and in-flow screens with a progress header that shows where the user is in the project.",
        },
        {
          type: "image",
          image: img("/images/solfacil-b2b/wireframes.png", "Wireframes of a section home and an in-flow screen", 2634, 813),
          caption: "Section home (left) and in-flow screen (right).",
        },
      ],
    },
    {
      title: "What changed",
      blocks: [
        {
          type: "list",
          items: [
            "From 19 steps to 13",
            "Credit analysis per customer ID instead of a generic analysis",
            "Conditions based on each customer’s risk instead of one-size-fits-all",
            "Clear project statuses",
            "Field validation in the flow instead of rejections after submitting for analysis",
            "Financing conditions reviewed before the contract, instead of manual fixes by engineering after a support ticket",
            "A more intuitive path to Combo Fácil, our cross-sell of financing plus solar kit",
          ],
        },
        {
          type: "p",
          text: "Every change was tied to the 2023 OKRs: grow profitably, improve the customer experience and strengthen the ecosystem, which meant fewer support contacts, more cross-sell and a less bureaucratic platform.",
        },
      ],
    },
    {
      title: "Visual design",
      blocks: [
        {
          type: "p",
          text: "The UI uses Girassol, the design system built by design ops with input from the product designers. Most changes after the wireframes were structural, with refinements in the content area and in how the summary supports the integrator’s decision.",
        },
        {
          type: "imagePair",
          images: [
            img("/images/solfacil-b2b/installments.png", "Installment options with the Combo Fácil cross-sell", 1200, 801),
            img("/images/solfacil-b2b/payout.png", "Payout setup screen", 1201, 801),
          ],
          caption: "Installment options with the Combo Fácil cross-sell (left) and payout setup (right).",
        },
      ],
    },
    {
      title: "Usability testing",
      blocks: [
        {
          type: "p",
          text: "I ran moderated tests with 5 integrators, with a fellow designer taking notes, followed by a SUS questionnaire. People described the experience as practical, clear, fast and less bureaucratic.",
        },
        {
          type: "stats",
          items: [
            { label: "Participants", value: "5", note: "integrators" },
            { label: "SUS score", value: "96.5" },
            { label: "Issues found & fixed", value: "3" },
          ],
        },
        {
          type: "p",
          text: "The three issues: the share-project button was hard to find, so I moved it; navigating from the first to the last screens of a project was confusing; and selecting a kit from our store took too many clicks.",
        },
        {
          type: "image",
          image: img("/images/solfacil-b2b/usability.png", "Remote moderated usability session with an integrator", 2000, 1250),
          caption: "A remote moderated session: an integrator walks through the new simulation flow while I facilitate.",
        },
      ],
    },
    {
      title: "Design QA",
      blocks: [
        {
          type: "p",
          text: "Before each release I reviewed what engineering delivered against the designs, logged every gap in a shared sheet with screenshots, and opened Jira tickets so fixes landed before production.",
        },
        {
          type: "image",
          image: img("/images/solfacil-b2b/design-qa.png", "Design QA sheet", 2001, 807),
          caption: "Part of the design QA sheet: each gap logged by screen and component, with status, browser and priority.",
        },
      ],
    },
    {
      title: "Outcomes",
      blocks: [
        {
          type: "stats",
          items: [
            { label: "Cross-sell conversion", value: "36.5% → 52.4%", note: "+16 pp in Combo Fácil adoption" },
            { label: "CSAT", value: "3.8 → 4.6", note: "out of 5" },
            { label: "Journey length", value: "19 → 13 steps" },
          ],
        },
        {
          type: "image",
          image: img("/images/solfacil-b2b/outcomes.png", "Combo Fácil adoption and CSAT charts", 1628, 1232),
          caption:
            "Combo Fácil adoption: legacy flow over 6 months vs. the new flow with Combo Pricing (top), and CSAT from 344 responses (bottom).",
        },
      ],
    },
    {
      title: "Next steps",
      blocks: [
        {
          type: "p",
          text: "The new experience launched to part of the customer base, with the rollout expanding as confidence in the new system grew. We kept monitoring Hotjar feedback and shipping adjustments.",
        },
      ],
    },
  ],
};

const solfacilB2C: Project = {
  slug: "solfacil-b2c",
  company: "Solfácil",
  year: "2022",
  category: "Fintech · B2C",
  tier: "selected",
  title: "A self-service portal for financing customers",
  summary:
    "Helping thousands of customers pay and track their solar financing without calling support.",
  intro:
    "When a system failure left customers without their payment slips, I designed the MVP of Solfácil’s first portal for end customers, then used data and feedback to shape what came next.",
  facts: [
    { label: "My role", value: "UX & UI design, research" },
    { label: "Platform", value: "Responsive web" },
    { label: "Users", value: "Solfácil’s end customers" },
    { label: "Tools", value: "Figma, Google Analytics, Hotjar" },
  ],
  cover: img("/images/solfacil-b2c/mvp.png", "Solfácil client portal MVP with the current bill", 1366, 862),
  hero: img("/images/solfacil-b2c/hero.png", "Next version of the Solfácil client portal", 1512, 940),
  sections: [
    {
      title: "Context",
      blocks: [
        {
          type: "p",
          text: "Solfácil helps Brazilians own their solar systems: customers swap their electricity bill for monthly installments until the system is paid off. With the solar boom, the customer base grew exponentially.",
        },
      ],
    },
    {
      title: "The problem",
      blocks: [
        {
          type: "p",
          text: "At some point some of our systems stopped working as before and customers stopped receiving their bills (boletos). Support was flooded with requests for a copy, and the company saw a gap in its income.",
        },
        {
          type: "p",
          text: "As a B2B2C company, Solfácil had always put its business partners first. This was the moment to build something for end customers.",
        },
      ],
    },
    {
      title: "The MVP",
      blocks: [
        {
          type: "p",
          text: "Because the drop in income was critical, we shipped an MVP fast: a client portal where customers can see their current bill, open the PDF or copy the payment code, and check the bills they already paid.",
        },
        {
          type: "image",
          image: img("/images/solfacil-b2c/mvp.png", "Client portal MVP", 1366, 862),
          caption: "The MVP: current bill with PDF and copy-code actions, plus payment history.",
        },
      ],
    },
    {
      title: "Adoption",
      blocks: [
        {
          type: "stats",
          items: [
            { label: "Users, 90 days", value: "32k", note: "+538% vs. previous period" },
            { label: "Sessions", value: "64k", note: "+788% vs. previous period" },
            { label: "Avg. session", value: "2 min 50 s" },
          ],
        },
        {
          type: "p",
          text: "End customers adopted the portal quickly, with a significant impact on the company’s finances.",
        },
      ],
    },
    {
      title: "Feedback",
      blocks: [
        {
          type: "p",
          text: "Hotjar’s incoming feedback showed there was still a long way to go: the MVP averaged 2.8 out of 5 across 197 responses. Customers wanted to see upcoming bills, more detail on the ones already paid, and more.",
        },
      ],
    },
    {
      title: "Next steps",
      blocks: [
        {
          type: "p",
          text: "Combining qualitative and quantitative research with our data, we defined the next features for the portal. The following version, shown at the top, groups bills into overdue, open and recently paid, and flags late payments clearly.",
        },
      ],
    },
  ],
};

const inked: Project = {
  slug: "inked",
  company: "Inked",
  year: "2022",
  category: "Side project · Mobile app",
  tier: "earlier",
  title: "Helping tattoo artists spend more time tattooing",
  summary: "Booking and budgeting app for tattoo artists",
  intro:
    "Inked is a booking and budgeting app made only for tattoo artists. I first designed it in 2019 as my first solo project, and redesigned it end to end more than two years later.",
  facts: [
    { label: "My role", value: "Research, UX & UI design, prototyping" },
    { label: "Team", value: "Solo project" },
    { label: "Timeline", value: "2019, redesigned in 2022" },
    { label: "Recognition", value: "Cielo design team award, 2019" },
  ],
  cover: img("/images/inked/hero.jpg", "Inked app screens", 4225, 1667),
  hero: img("/images/inked/hero.jpg", "Inked app screens", 4225, 1667),
  sections: [
    {
      title: "Context",
      blocks: [
        {
          type: "p",
          text: "Inked lets clients book sessions and request budgets online, so tattoo artists can spend more time tattooing and less time managing clients.",
        },
        {
          type: "p",
          text: "The first version, from the end of 2019, was my first big solo project as a designer. More than two years later I came back to it and redesigned it from scratch.",
        },
      ],
    },
    {
      title: "Research",
      blocks: [
        {
          type: "p",
          text: "I knew nothing about the tattoo world, so I started by approaching tattoo artists to understand how they work, then went deeper with qualitative and quantitative research. The findings became a persona: an established artist whose problem is no longer finding clients, but managing them.",
        },
        {
          type: "image",
          image: img("/images/inked/persona.png", "Persona built from the research", 1692, 1198),
          caption: "Persona built from the research.",
        },
      ],
    },
    {
      title: "The problem",
      blocks: [
        {
          type: "p",
          text: "Experienced artists didn’t lack leads. What hurt was everything around them:",
        },
        {
          type: "list",
          items: [
            "Too much chat: over 20 messages a day on average",
            "Budget requests missing the information needed to quote",
            "Handling payments",
            "Finding a day and time that works for both sides",
          ],
        },
      ],
    },
    {
      title: "Information architecture",
      blocks: [
        {
          type: "p",
          text: "I organized the app around five areas: home, sessions, calendar, wallet and messages. The core flow lets the artist create a session, choose dates, times and how many clients to accept, with an optional waiting list, then review applications and send budgets.",
        },
        {
          type: "image",
          image: img("/images/inked/app-map.jpg", "Inked app map with session creation and budget flows", 2194, 1205),
          caption: "App map, with the session creation and budget flows.",
        },
      ],
    },
    {
      title: "Interface",
      blocks: [
        {
          type: "p",
          text: "Inked is built for well-established artists, the ones who are hard to book. I chose a restrained palette with a gold accent to convey that exclusivity.",
        },
        {
          type: "p",
          text: "The prototype covers account creation, empty states after first access, creating a session, reviewing client applications and sending a budget, plus the calendar, wallet, chat and home.",
        },
        {
          type: "image",
          image: img("/images/inked/empty-states.jpg", "Inked empty states after first access", 4225, 1667),
          caption: "Empty states after first access point the artist to their first session.",
        },
        {
          type: "image",
          image: img("/images/inked/flows.jpg", "Inked onboarding, session setup, applications, client request and chat", 4225, 1667),
          caption: "Onboarding, session setup, applications, a client request and chat.",
        },
      ],
    },
    {
      title: "Recognition",
      blocks: [
        {
          type: "p",
          text: "The first version of the interface won the Megaphone Award, Revelation category, from Cielo’s design team in 2019. Thanks to tattoo artists Ana (@aninha.tattoo) and Gabi (@gabriielleoliveira) for opening up their routine.",
        },
        {
          type: "image",
          image: img("/images/inked/award.jpeg", "Julio receiving the Megaphone Award at Cielo", 800, 530),
          caption: "Receiving the award at Cielo, 2019.",
        },
      ],
    },
  ],
};

const truckpad: Project = {
  slug: "truckpad",
  company: "TruckPad",
  year: "2020/21",
  category: "Logistics · Freight marketplace",
  tier: "earlier",
  title: "Helping truck drivers find the right freight",
  summary: "Freight marketplace for truck drivers in Latin America",
  intro:
    "TruckPad is a freight marketplace based in São Paulo. I owned UX and UI for its Driver app, with over 1 million downloads, redesigning how drivers search for and evaluate loads.",
  facts: [
    { label: "My role", value: "Product designer, Driver app: research and delivery" },
    { label: "Timeline", value: "Jan 2020 to mid 2021" },
    { label: "Platform", value: "Android app, 1M+ downloads" },
    { label: "Also worked on", value: "Digital wallet, shipper app, TMS" },
  ],
  cover: img("/images/truckpad/hero.png", "TruckPad Driver app", 1200, 857),
  hero: img("/images/truckpad/hero.png", "TruckPad Driver app", 1200, 857),
  sections: [
    {
      title: "Context",
      blocks: [
        {
          type: "p",
          text: "TruckPad was my first job as a product designer, starting in January 2020. In almost a year and a half I worked on the digital wallet, the shipper app and our TMS (transportation management system), until I took over UX and UI for the Driver app.",
        },
        {
          type: "p",
          text: "Visual foundations such as color and type were already in place. My job was to research and deliver features for drivers.",
        },
      ],
    },
    {
      title: "The challenge",
      blocks: [
        {
          type: "p",
          text: "The app’s home made it hard to find the right load. With hundreds of thousands of freights available, the only option was to browse loads leaving the driver’s current city.",
        },
        {
          type: "image",
          image: img("/images/truckpad/old-home.png", "A driver using the app, and the 2020 home with no filter", 1288, 933),
          caption: "A driver using the app, and the 2020 home, with no way to filter.",
        },
      ],
    },
    {
      title: "North star metric",
      blocks: [
        {
          type: "p",
          text: "Success was measured by MIU, monthly interested users: every driver who found a freight and tapped “Falar com embarcador” (talk to the shipper) counted as one. Deals were closed over WhatsApp and phone, so this was the closest proxy we had for hires.",
        },
        {
          type: "image",
          image: img("/images/truckpad/list-to-details.png", "From the freight list to the details screen", 2400, 1474),
          caption: "From the freight list to the details screen, where drivers contact the shipper.",
        },
      ],
    },
    {
      title: "The filter",
      blocks: [
        {
          type: "p",
          text: "Data showed that drivers who used the filter above the list were more likely to contact a shipper. Research also showed that many drivers own more than one vehicle, and switching between them was complex.",
        },
        {
          type: "p",
          text: "The new filter lets drivers search in three ways: origin, destination and vehicle type.",
        },
        {
          type: "image",
          image: img("/images/truckpad/filter.png", "Filtering by origin, destination and vehicle type", 1916, 875),
          caption: "Filtering by origin, destination and vehicle type.",
        },
      ],
    },
    {
      title: "The freight card",
      blocks: [
        {
          type: "p",
          text: "I wanted to redesign the main freight card from day one, but there was always something more urgent. The goal was to bring the information drivers use to decide onto the card itself, so they don’t need to open the details, and to put the shipper one tap away.",
        },
        {
          type: "image",
          image: img("/images/truckpad/sketches.jpg", "Sketching card ideas with other designers", 1748, 1128),
          caption: "Sketching card ideas with other designers.",
        },
        {
          type: "image",
          image: img("/images/truckpad/card.png", "The final freight card", 1543, 736),
          caption:
            "The final card: shipper logo, full or partial load, and WhatsApp and call buttons that each count as an MIU.",
        },
      ],
    },
    {
      title: "What came next",
      blocks: [
        {
          type: "p",
          text: "While the new filter and card were in development, I moved on to the ongoing journey: what happens once a driver is hired. I explored a bottom navigation bar, since only 6% of users tapped the hamburger menu.",
        },
        {
          type: "p",
          text: "This supported the company’s new north star, hires through the platform. Another squad had found that tracking made hiring through TruckPad more valuable for shippers, and tracking only starts when the driver starts the job in the app.",
        },
      ],
    },
    {
      title: "Reflection",
      blocks: [
        {
          type: "p",
          text: "I left TruckPad while the filter and the new card were still in development, so I never got to see their impact on MIU. If I had stayed, the first thing I’d measure is whether contacts per driver went up after the card put the shipper one tap away.",
        },
        {
          type: "p",
          text: "TruckPad moved fast. Sometimes discovery had to be shortened and updates were tested directly in production. I wrote this case more than a year after leaving, so some materials were lost along the way.",
        },
      ],
    },
  ],
};

export const projects: Project[] = [fiserv, solfacilB2B, solfacilB2C, inked, truckpad];

export function getProject(slug: string) {
  return projects.find((p) => p.slug === slug);
}
