import { useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { QRCodeSVG } from "qrcode.react";
import {
  ArrowDown,
  ArrowDownRight,
  ArrowRight,
  ArrowUpRight,
  Brain,
  CalendarDays,
  Check,
  Clock3,
  Compass,
  ExternalLink,
  FlaskConical,
  Globe2,
  MapPin,
  Menu,
  MessageSquareText,
  Palette,
  Search,
  Sparkles,
  X,
  type LucideIcon,
} from "lucide-react";

import clothingImage from "@/assets/concept-clothing.jpg";
import skincareImage from "@/assets/concept-skincare.jpg";
import agencyImage from "@/assets/concept-agency.jpg";
import heroImage from "@/assets/workshop-hero.jpg";
import { Button } from "@/components/ui/button";
import {
  MAPS_DIRECTIONS_URL,
  WHATSAPP_REGISTRATION_URL,
  WORKSHOP_EVENT,
} from "@/lib/workshop-config";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "AI Business Workshop — Session 03 | Raipur" },
      {
        name: "description",
        content: `Turn ideas into business at an exclusive, hands-on AI workshop in Raipur. Explore research, branding, websites and marketing for ₹${WORKSHOP_EVENT.fee}.`,
      },
      {
        property: "og:title",
        content: "AI Business Workshop — Session 03 | Raipur",
      },
      {
        property: "og:description",
        content: `Not everyone will be in the room. Build one AI-powered business concept live in Raipur on ${WORKSHOP_EVENT.date}.`,
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: WorkshopPage,
});

type RegisterLinkProps = {
  label?: string;
  size?: "default" | "sm" | "lg";
  className?: string;
};

function RegisterLink({ label = "REGISTER NOW", size = "lg", className }: RegisterLinkProps) {
  return (
    <Button asChild size={size} className={className}>
      <a
        href={WHATSAPP_REGISTRATION_URL}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`${label} on WhatsApp`}
      >
        <span>{label}</span>
        <ArrowUpRight aria-hidden="true" />
      </a>
    </Button>
  );
}

function SectionHeading({
  eyebrow,
  title,
  description,
  className = "",
}: {
  eyebrow: string;
  title: string;
  description?: string;
  className?: string;
}) {
  return (
    <div className={`max-w-3xl ${className}`}>
      <p className="mb-4 flex items-center gap-3 text-xs font-semibold uppercase tracking-normal text-workshop-coral">
        <span aria-hidden="true" className="h-px w-8 bg-primary" />
        {eyebrow}
      </p>
      <h2 className="font-display text-4xl font-bold leading-[1.04] text-foreground sm:text-5xl">
        {title}
      </h2>
      {description ? (
        <p className="mt-5 max-w-2xl text-base leading-7 text-muted-foreground sm:text-lg">
          {description}
        </p>
      ) : null}
    </div>
  );
}

const navigation = [
  { label: "Experience", href: "#experience" },
  { label: "What You'll Build", href: "#build" },
  { label: "AI Toolkit", href: "#toolkit" },
  { label: "About", href: "#about" },
];

const businessIdeas = [
  {
    number: "01",
    title: "CLOTHING BRAND",
    description:
      "Build a fashion brand from scratch. Explore brand identity, product concepts, fashion visuals, catalogues, website and marketing.",
    image: clothingImage,
    alt: "A clothing rack with contemporary neutral and coral garments in a dark studio",
    category: "PRODUCT-LED BUSINESS",
  },
  {
    number: "02",
    title: "SKINCARE BRAND",
    description:
      "Develop a skincare concept with AI-powered research, product positioning, brand identity, packaging, website and marketing.",
    image: skincareImage,
    alt: "Minimal white and amber skincare bottles arranged on dark stone",
    category: "BEAUTY & WELLNESS",
  },
  {
    number: "03",
    title: "AI AGENCY",
    description:
      "Create an AI services business. Explore positioning, service offerings, brand identity, website, portfolio and digital presence.",
    image: agencyImage,
    alt: "Creative agency workspace with website layouts, a camera and moodboard",
    category: "SERVICE-LED BUSINESS",
  },
];

const outcomes: { title: string; icon: LucideIcon; points: string[] }[] = [
  {
    title: "MARKET RESEARCH",
    icon: Search,
    points: [
      "Understand your target audience",
      "Identify market opportunities",
      "Research competitors",
      "Analyse business positioning",
    ],
  },
  {
    title: "BRAND IDENTITY",
    icon: Palette,
    points: [
      "Generate brand names",
      "Develop logos and taglines",
      "Define brand positioning",
      "Shape a cohesive identity",
    ],
  },
  {
    title: "WEBSITE DEVELOPMENT",
    icon: Globe2,
    points: [
      "Build a business website",
      "Create useful website pages",
      "Design product listings",
      "Develop digital catalogues",
      "Add business and address details",
    ],
  },
  {
    title: "CREATIVE & PRODUCT DESIGN",
    icon: FlaskConical,
    points: [
      "Generate product visuals",
      "Create AI-generated models",
      "Design marketing creatives",
      "Develop product and brand imagery",
    ],
  },
  {
    title: "MARKETING & DIGITAL PRESENCE",
    icon: Compass,
    points: [
      "Create marketing strategies",
      "Develop promotional creatives",
      "Explore digital marketing",
      "Understand competitor positioning",
      "Build a professional online presence",
    ],
  },
  {
    title: "PROMPT ENGINEERING",
    icon: MessageSquareText,
    points: [
      "Communicate clearly with AI",
      "Structure effective prompts",
      "Improve results through iterations",
      "Apply prompts to real business tasks",
    ],
  },
];

const toolkitGroups = [
  {
    title: "RESEARCH & THINKING",
    tools: ["ChatGPT", "Gemini", "Claude", "Perplexity", "NotebookLM", "Pulse AI"],
  },
  {
    title: "CREATION & DEVELOPMENT",
    tools: ["Lovable", "Emergent", "Google Posters"],
  },
  {
    title: "ADVANCED CAPABILITIES",
    tools: ["Claude Agent", "Zapier"],
  },
];

const experienceStages = [
  {
    number: "01",
    title: "DISCOVER",
    copy: "Understand AI and its possibilities for business.",
  },
  {
    number: "02",
    title: "EXPLORE",
    copy: "Research ideas, markets and competitors.",
  },
  {
    number: "03",
    title: "BUILD",
    copy: "Create business assets and a digital presence using AI.",
  },
  {
    number: "04",
    title: "LAUNCH",
    copy: "Understand how to position and market your concept.",
  },
];

const audience = [
  "Students exploring AI beyond academics",
  "Aspiring entrepreneurs with business ideas",
  "Young professionals building new skills",
  "Creators and freelancers expanding their capabilities",
];

const faqs = [
  {
    question: "Do I need prior AI knowledge?",
    answer: "No. The workshop is designed to be beginner-friendly.",
  },
  {
    question: "What will I build?",
    answer:
      "You will explore three business ideas and build one selected business concept live.",
  },
  {
    question: "Which AI tools will be covered?",
    answer:
      "ChatGPT, Gemini, Claude, Perplexity, Lovable, Emergent, NotebookLM and other relevant tools will be explored or demonstrated according to the workshop activities.",
  },
  {
    question: "Do I need a laptop?",
    answer: "A laptop is recommended for a better hands-on learning experience.",
  },
  {
    question: "What is the registration fee?",
    answer: `₹${WORKSHOP_EVENT.fee} per participant.`,
  },
  {
    question: "Where will the workshop take place?",
    answer: "Okiro, Shankar Nagar, Raipur, Chhattisgarh.",
  },
  {
    question: "How can I register?",
    answer: "Click Register Now or scan the WhatsApp QR code.",
  },
];

function WorkshopPage() {
  const [menuOpen, setMenuOpen] = useState(false);

  const closeMenu = () => setMenuOpen(false);

  return (
    <div className="min-h-screen bg-background text-foreground">
      <header className="sticky top-0 z-40 border-b border-border bg-background/90 backdrop-blur-xl">
        <div className="mx-auto flex h-[68px] max-w-7xl items-center justify-between gap-4 px-5 sm:px-8">
          <a href="#top" className="flex shrink-0 items-center gap-3" aria-label="AI Business Workshop home">
            <span className="grid h-9 w-9 place-items-center rounded-sm border border-primary/50 font-display text-sm font-bold text-primary">
              AI
            </span>
            <span className="flex flex-col leading-tight">
              <span className="text-[10px] font-bold uppercase tracking-normal text-foreground sm:text-xs">
                AI BUSINESS WORKSHOP
              </span>
              <span className="mt-1 text-[9px] font-medium uppercase tracking-normal text-muted-foreground">
                SESSION 03
              </span>
            </span>
          </a>

          <nav aria-label="Main navigation" className="hidden items-center gap-7 lg:flex">
            {navigation.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="text-xs font-medium text-muted-foreground transition-colors hover:text-foreground"
              >
                {item.label}
              </a>
            ))}
            <RegisterLink label="Register now" size="sm" className="h-10 px-4 text-xs" />
          </nav>

          <div className="flex items-center gap-2 lg:hidden">
            <RegisterLink label="Register" size="sm" className="h-9 px-3 text-[11px]" />
            <Button
              variant="outline"
              size="icon"
              className="h-9 w-9"
              aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
              aria-expanded={menuOpen}
              aria-controls="mobile-navigation"
              onClick={() => setMenuOpen((open) => !open)}
            >
              {menuOpen ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
            </Button>
          </div>
        </div>

        {menuOpen ? (
          <nav
            id="mobile-navigation"
            aria-label="Mobile navigation"
            className="border-t border-border bg-background px-5 py-3 lg:hidden"
          >
            {navigation.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={closeMenu}
                className="block border-b border-border py-3 text-sm text-muted-foreground last:border-b-0"
              >
                {item.label}
              </a>
            ))}
          </nav>
        ) : null}
      </header>

      <main>
        <section id="top" className="hero-section relative isolate overflow-hidden border-b border-border">
          <img
            src={heroImage}
            alt="A founder building a business concept with a laptop, product samples and sketches"
            width={1600}
            height={1104}
            fetchPriority="high"
            className="absolute inset-0 -z-20 h-full w-full object-cover object-[60%_center]"
          />
          <div className="hero-veil absolute inset-0 -z-10" aria-hidden="true" />
          <div className="mx-auto flex min-h-[620px] max-w-7xl items-center px-5 py-8 sm:min-h-[760px] sm:px-8 sm:py-14 lg:min-h-[800px]">
            <div className="reveal-up w-full max-w-[760px]">
              <p className="mb-3 flex items-center gap-2 text-[10px] font-semibold uppercase tracking-[0.12em] text-workshop-coral sm:mb-4 sm:text-xs">
                <Sparkles className="size-3.5" aria-hidden="true" />
                AN EXCLUSIVE HANDS-ON EXPERIENCE
              </p>
              <p className="mb-3 text-[10px] font-semibold uppercase tracking-[0.14em] text-muted-foreground sm:mb-5 sm:text-xs">
                NOT EVERYONE WILL BE IN THE ROOM. WILL YOU?
              </p>
              <h1 className="font-display text-4xl font-bold leading-[0.94] text-foreground sm:text-6xl lg:text-8xl">
                TURN IDEAS
                <br />
                INTO <span className="text-primary">BUSINESS.</span>
              </h1>
              <p className="mt-4 font-display text-base font-medium text-foreground sm:mt-6 sm:text-xl">
                Start Earning with AI. Launch Faster Than Ever.
              </p>
              <p className="mt-2 max-w-xl text-sm leading-5 text-muted-foreground sm:mt-3 sm:text-base sm:leading-7">
                Build a clothing brand, skincare brand or AI agency from scratch using AI for
                research, branding, design, websites and marketing.
              </p>

              <div className="mt-5 grid max-w-2xl grid-cols-3 gap-y-3 border-y border-border/80 py-3 sm:mt-7 sm:grid-cols-4 sm:gap-0 sm:py-5">
                {[
                  {
                    label: "DATE · DAY",
                    value: `${WORKSHOP_EVENT.dateShort.toUpperCase()} · ${WORKSHOP_EVENT.dateDay.toUpperCase()}`,
                  },
                  { label: "TIME", value: "4:00 PM – 6:00 PM" },
                  { label: "LOCATION", value: "RAIPUR, CHHATTISGARH" },
                ].map((item, index) => (
                  <div key={item.label} className={index > 0 ? "sm:border-l sm:border-border sm:pl-4" : ""}>
                    <p className="text-[9px] font-semibold uppercase tracking-[0.12em] text-muted-foreground">
                      {item.label}
                    </p>
                    <p className="mt-1.5 text-[10px] font-semibold text-foreground sm:text-[11px]">
                      {item.value}
                    </p>
                  </div>
                ))}
              </div>

              <div className="mt-4 flex flex-nowrap items-center gap-2.5 sm:mt-6 sm:flex-wrap sm:gap-4">
                <RegisterLink className="h-11 px-3 text-[11px] sm:h-14 sm:px-7 sm:text-sm" />
                <a
                  href="#experience"
                  className="inline-flex min-h-10 items-center gap-1.5 whitespace-nowrap text-[10px] font-semibold uppercase tracking-normal text-foreground transition-colors hover:text-primary sm:min-h-11 sm:gap-2 sm:text-xs"
                >
                  EXPLORE THE EXPERIENCE
                  <ArrowDown className="size-4" aria-hidden="true" />
                </a>
                <span className="hidden text-xs font-medium text-muted-foreground sm:inline">
                  ₹{WORKSHOP_EVENT.fee} ONLY
                </span>
              </div>
            </div>
          </div>
          <div className="pointer-events-none absolute bottom-7 right-8 hidden items-center gap-2 text-[10px] uppercase tracking-[0.12em] text-muted-foreground lg:flex">
            <span className="h-px w-8 bg-primary" />
            RAIPUR · SESSION 03
          </div>
        </section>

        <section id="experience" className="section-anchor bg-background py-20 sm:py-24 lg:py-28">
          <div className="mx-auto max-w-7xl px-5 sm:px-8">
            <SectionHeading
              eyebrow="THE BUSINESS-BUILDING EXPERIENCE"
              title="THREE IDEAS. ONE LIVE BUILD."
              description="Choose your business idea. Watch it transform into a business concept using AI."
            />

            <div id="build" className="section-anchor mt-10 grid gap-4 md:grid-cols-3">
              {businessIdeas.map((idea) => (
                <article
                  key={idea.number}
                  className="group overflow-hidden rounded-md border border-border bg-card transition-colors hover:border-primary/60"
                >
                  <div className="relative aspect-[4/3] overflow-hidden bg-muted">
                    <img
                      src={idea.image}
                      alt={idea.alt}
                      width={1200}
                      height={912}
                      loading="lazy"
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                    />
                    <span className="absolute left-4 top-4 rounded-sm border border-border bg-background/80 px-2.5 py-1.5 text-[9px] font-semibold uppercase tracking-[0.1em] text-foreground backdrop-blur-sm">
                      {idea.category}
                    </span>
                    <span className="absolute bottom-4 right-4 font-display text-sm font-semibold text-primary">
                      {idea.number}
                    </span>
                  </div>
                  <div className="p-5 sm:p-6">
                    <h3 className="font-display text-xl font-bold text-foreground">{idea.title}</h3>
                    <p className="mt-3 text-sm leading-6 text-muted-foreground">{idea.description}</p>
                  </div>
                </article>
              ))}
            </div>

            <div className="mt-8 flex flex-col gap-3 border-l-2 border-primary pl-4 sm:flex-row sm:items-center sm:justify-between sm:pl-5">
              <p className="font-display text-base font-bold text-foreground sm:text-lg">
                YOU CHOOSE ONE. WE BUILD IT LIVE.
              </p>
              <p className="text-xs leading-5 text-muted-foreground sm:text-sm">
                One selected business idea is developed during the live demonstration.
              </p>
            </div>
          </div>
        </section>

        <section className="border-y border-border bg-workshop-panel py-20 sm:py-24 lg:py-28">
          <div className="mx-auto max-w-7xl px-5 sm:px-8">
            <SectionHeading
              eyebrow="WHAT WILL YOU ACTUALLY BUILD?"
              title="FROM A SIMPLE IDEA TO A BUSINESS IDENTITY."
              description="Discover how multiple AI tools can help you create the essential building blocks of a business."
            />

            <div className="mt-10 grid gap-px overflow-hidden rounded-md border border-border bg-border sm:grid-cols-2 lg:grid-cols-3">
              {outcomes.map((outcome, index) => {
                const Icon = outcome.icon;
                return (
                  <article key={outcome.title} className="bg-background p-5 sm:p-6 lg:p-7">
                    <div className="flex items-start justify-between gap-4">
                      <span className="grid size-10 shrink-0 place-items-center rounded-sm border border-border text-primary">
                        <Icon className="size-5" aria-hidden="true" />
                      </span>
                      <span className="font-display text-xs font-semibold text-muted-foreground">
                        0{index + 1}
                      </span>
                    </div>
                    <h3 className="mt-5 font-display text-base font-bold text-foreground">
                      {outcome.title}
                    </h3>
                    <ul className="mt-4 space-y-2.5">
                      {outcome.points.map((point) => (
                        <li key={point} className="flex gap-2.5 text-xs leading-5 text-muted-foreground">
                          <Check className="mt-0.5 size-3.5 shrink-0 text-primary" aria-hidden="true" />
                          <span>{point}</span>
                        </li>
                      ))}
                    </ul>
                  </article>
                );
              })}
            </div>

            <div className="mt-8 overflow-x-auto rounded-md border border-border bg-background px-4 py-5 sm:px-6">
              <div className="flex min-w-[690px] items-center justify-between gap-3 font-display text-[10px] font-semibold uppercase tracking-[0.08em] sm:text-xs">
                {["IDEA", "RESEARCH", "BRAND", "DESIGN", "WEBSITE", "MARKETING"].map(
                  (step, index, list) => (
                    <div key={step} className="flex items-center gap-3 text-foreground">
                      <span className={index === 0 || index === list.length - 1 ? "text-primary" : ""}>
                        {step}
                      </span>
                      {index < list.length - 1 ? (
                        <ArrowRight className="size-4 text-muted-foreground" aria-hidden="true" />
                      ) : null}
                    </div>
                  ),
                )}
              </div>
            </div>
          </div>
        </section>

        <section id="toolkit" className="section-anchor bg-background py-20 sm:py-24 lg:py-28">
          <div className="mx-auto grid max-w-7xl gap-10 px-5 sm:px-8 lg:grid-cols-[0.85fr_1.15fr] lg:gap-20">
            <div>
              <SectionHeading
                eyebrow="THE AI TOOLKIT"
                title="YOUR IDEAS. POWERED BY AI."
                description="Explore modern AI tools and understand how to use them for practical business-building tasks."
              />
              <div className="mt-7 flex items-start gap-3 border-l border-primary pl-4">
                <Sparkles className="mt-0.5 size-4 shrink-0 text-primary" aria-hidden="true" />
                <p className="text-sm leading-6 text-muted-foreground">
                  Tools are explored or demonstrated according to the workshop activities — not
                  every tool receives an in-depth tutorial.
                </p>
              </div>
            </div>

            <div className="space-y-7">
              {toolkitGroups.map((group) => (
                <div key={group.title} className="border-t border-border pt-5">
                  <h3 className="text-[10px] font-semibold uppercase tracking-[0.12em] text-muted-foreground">
                    {group.title}
                  </h3>
                  <div className="mt-4 flex flex-wrap gap-2">
                    {group.tools.map((tool) => (
                      <span
                        key={tool}
                        className="rounded-sm border border-border bg-card px-3 py-2 text-xs font-medium text-foreground transition-colors hover:border-primary/60"
                      >
                        {tool}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
              <p className="pt-1 text-sm text-muted-foreground">And more emerging AI tools.</p>
            </div>
          </div>
        </section>

        <section className="border-y border-border bg-workshop-panel py-20 sm:py-24 lg:py-28">
          <div className="mx-auto grid max-w-7xl gap-10 px-5 sm:px-8 lg:grid-cols-[0.8fr_1.2fr] lg:items-center lg:gap-20">
            <div>
              <SectionHeading
                eyebrow="PROMPT ENGINEERING"
                title="BETTER PROMPTS. BIGGER POSSIBILITIES."
                description="The power of AI depends on how effectively you communicate with it."
              />
              <ul className="mt-7 space-y-3">
                {[
                  "Structure clear prompts and give AI useful context.",
                  "Get more accurate results and refine them through iterations.",
                  "Apply prompts to research, branding, design and content creation.",
                ].map((point) => (
                  <li key={point} className="flex gap-3 text-sm leading-6 text-muted-foreground">
                    <Check className="mt-1 size-4 shrink-0 text-primary" aria-hidden="true" />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="overflow-hidden rounded-md border border-border bg-background shadow-2xl shadow-background/40">
              <div className="flex items-center justify-between border-b border-border px-4 py-3 sm:px-5">
                <div className="flex items-center gap-2">
                  <span className="size-2 rounded-full bg-primary" />
                  <span className="text-[10px] font-semibold uppercase tracking-[0.12em] text-muted-foreground">
                    PROMPT WORKSHOP
                  </span>
                </div>
                <span className="text-[10px] text-muted-foreground">01 / 02</span>
              </div>
              <div className="space-y-5 p-4 sm:p-6">
                <div>
                  <p className="mb-2 text-[9px] font-semibold uppercase tracking-[0.12em] text-muted-foreground">
                    A BASIC REQUEST
                  </p>
                  <p className="rounded-sm border border-border bg-card px-3 py-3 font-mono text-xs leading-5 text-muted-foreground">
                    Give me a skincare business idea.
                  </p>
                </div>
                <div>
                  <p className="mb-2 flex items-center gap-2 text-[9px] font-semibold uppercase tracking-[0.12em] text-primary">
                    <ArrowDownRight className="size-3.5" aria-hidden="true" />
                    ADD CONTEXT & DIRECTION
                  </p>
                  <div className="rounded-sm border border-primary/40 bg-card p-3 sm:p-4">
                    <p className="font-mono text-[11px] leading-5 text-foreground sm:text-xs sm:leading-6">
                      Act as a market research partner. I want to explore an affordable,
                      plant-inspired skincare brand for first-time buyers in Raipur. Suggest three
                      possible customer groups, the needs each has, competitors to research, and
                      questions I should validate before choosing a direction. Keep findings
                      clearly labelled as hypotheses, not facts.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="bg-background py-20 sm:py-24 lg:py-28">
          <div className="mx-auto max-w-7xl px-5 sm:px-8">
            <SectionHeading
              eyebrow="THE WORKSHOP EXPERIENCE"
              title="NOT ANOTHER THEORY SESSION."
              description="A practical, live experience designed to help you understand what is possible when you combine ideas, creativity and artificial intelligence."
            />

            <div className="mt-10 grid gap-px overflow-hidden rounded-md border border-border bg-border sm:grid-cols-2 lg:grid-cols-4">
              {experienceStages.map((stage) => (
                <article key={stage.number} className="bg-background p-5 sm:p-6 lg:p-7">
                  <p className="font-display text-sm font-semibold text-primary">{stage.number}</p>
                  <h3 className="mt-5 font-display text-xl font-bold text-foreground">{stage.title}</h3>
                  <p className="mt-3 text-sm leading-6 text-muted-foreground">{stage.copy}</p>
                </article>
              ))}
            </div>

            <p className="mt-7 flex items-center gap-3 text-sm font-semibold text-foreground sm:text-base">
              <span className="h-px w-8 bg-primary" />
              Learn by watching, experimenting and building.
            </p>
          </div>
        </section>

        <section id="about" className="section-anchor border-y border-border bg-workshop-panel py-20 sm:py-24 lg:py-28">
          <div className="mx-auto grid max-w-7xl gap-10 px-5 sm:px-8 lg:grid-cols-[0.75fr_1.25fr] lg:items-center lg:gap-20">
            <div className="flex min-h-[280px] flex-col justify-between rounded-md border border-border bg-background p-6 sm:min-h-[340px] sm:p-8">
              <div className="flex items-center justify-between">
                <span className="text-[10px] font-semibold uppercase tracking-[0.12em] text-muted-foreground">
                  YOUR HOST
                </span>
                <Sparkles className="size-4 text-primary" aria-hidden="true" />
              </div>
              <div>
                <p className="font-display text-5xl font-bold leading-[0.95] text-foreground sm:text-6xl">
                  HIMANSHU
                  <br />
                  <span className="text-primary">DODANI</span>
                </p>
                <p className="mt-4 text-xs uppercase tracking-[0.1em] text-muted-foreground">
                  AI ENTHUSIAST · ENTREPRENEUR
                </p>
              </div>
            </div>
            <div>
              <SectionHeading eyebrow="ABOUT THE HOST" title="YOUR HOST FOR THE EXPERIENCE." />
              <p className="mt-6 text-base leading-7 text-muted-foreground">
                An AI enthusiast and entrepreneur focused on exploring practical applications of
                artificial intelligence, business creation and digital growth.
              </p>
              <p className="mt-4 text-sm leading-7 text-muted-foreground">
                This workshop brings together practical AI learning, business thinking and hands-on
                experimentation to help participants understand how they can turn ideas into
                real-world business concepts.
              </p>
            </div>
          </div>
        </section>

        <section id="audience" className="section-anchor bg-background py-20 sm:py-24 lg:py-28">
          <div className="mx-auto grid max-w-7xl gap-10 px-5 sm:px-8 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
            <SectionHeading eyebrow="WHO SHOULD ATTEND?" title="A ROOM FOR THE CURIOUS."
              description="Built for people ready to explore practical AI and business creation."
            />
            <div className="border-t border-border">
              {audience.map((person, index) => (
                <div key={person} className="flex gap-4 border-b border-border py-4 sm:py-5">
                  <span className="min-w-8 font-display text-xs font-semibold text-primary">
                    0{index + 1}
                  </span>
                  <p className="text-sm leading-6 text-foreground sm:text-base">{person}</p>
                </div>
              ))}
              <p className="mt-6 max-w-xl font-display text-base font-semibold leading-7 text-foreground sm:text-lg">
                YOU DON'T NEED TO BE AN EXPERT. YOU JUST NEED AN IDEA AND THE WILLINGNESS TO EXPLORE.
              </p>
            </div>
          </div>
        </section>

        <section className="border-y border-border bg-workshop-panel py-20 sm:py-24 lg:py-28">
          <div className="mx-auto grid max-w-7xl gap-8 px-5 sm:px-8 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
            <div>
              <SectionHeading eyebrow="EVENT DETAILS" title="MEET US IN RAIPUR." />
              <p className="mt-5 font-display text-lg font-bold text-foreground sm:text-xl">
                {WORKSHOP_EVENT.name}
              </p>
              <p className="mt-2 text-sm text-muted-foreground">Organised by {WORKSHOP_EVENT.organizer}</p>
              <p className="mt-3 text-xs text-muted-foreground">{WORKSHOP_EVENT.coffeeNote}</p>
            </div>
            <div className="grid gap-px overflow-hidden rounded-md border border-border bg-border sm:grid-cols-2">
              <EventDetail icon={CalendarDays} label="DATE" value={WORKSHOP_EVENT.date} />
              <EventDetail icon={Clock3} label="TIME" value={WORKSHOP_EVENT.time} />
              <EventDetail icon={MapPin} label="VENUE" value="Okiro, Shankar Nagar, Raipur" />
              <EventDetail icon={Sparkles} label="ENTRY FEE" value={`₹${WORKSHOP_EVENT.fee}`} />
            </div>
            <div className="flex flex-wrap items-center justify-between gap-4 border-t border-border pt-5 lg:col-start-2">
              <p className="max-w-md text-xs leading-5 text-muted-foreground">
                Okiro, Shankar Nagar, Raipur, Chhattisgarh, India
              </p>
              <a
                href={MAPS_DIRECTIONS_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-11 items-center gap-2 text-xs font-semibold uppercase tracking-normal text-foreground transition-colors hover:text-primary"
              >
                OPEN DIRECTIONS <ExternalLink className="size-3.5" aria-hidden="true" />
              </a>
            </div>
          </div>
        </section>

        <section id="register" className="section-anchor bg-background py-20 sm:py-24 lg:py-28">
          <div className="mx-auto max-w-7xl px-5 sm:px-8">
            <div className="relative overflow-hidden rounded-md border border-border bg-workshop-panel p-5 sm:p-8 lg:p-12">
              <div className="pointer-events-none absolute -right-10 -top-20 size-72 rounded-full border border-primary/15" aria-hidden="true" />
              <div className="pointer-events-none absolute -right-2 -top-12 size-52 rounded-full border border-primary/10" aria-hidden="true" />
              <div className="relative grid gap-10 lg:grid-cols-[1fr_auto] lg:items-center">
                <div className="max-w-2xl">
                  <p className="mb-4 flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.12em] text-primary">
                    <span className="h-px w-8 bg-primary" />
                    LIMITED SEATS AVAILABLE
                  </p>
                  <h2 className="font-display text-4xl font-bold leading-[1.04] text-foreground sm:text-5xl">
                    YOUR NEXT IDEA COULD BE YOUR NEXT BUSINESS.
                  </h2>
                  <p className="mt-5 text-sm leading-6 text-muted-foreground sm:text-base">
                    Be part of an exclusive, hands-on AI experience. Connect with us on WhatsApp to
                    register.
                  </p>
                  <div className="mt-7 grid grid-cols-2 gap-x-5 gap-y-4 sm:grid-cols-4">
                    <MiniDetail label="ENTRY FEE" value={`₹${WORKSHOP_EVENT.fee}`} />
                    <MiniDetail label="DATE" value={WORKSHOP_EVENT.dateShort.toUpperCase()} />
                    <MiniDetail label="TIME" value="4 PM – 6 PM" />
                    <MiniDetail label="VENUE" value="OKIRO, RAIPUR" />
                  </div>
                  <div className="mt-8 flex flex-wrap items-center gap-4">
                    <RegisterLink className="h-12 px-5 text-xs sm:h-14 sm:px-7 sm:text-sm" />
                    <a
                      href={WHATSAPP_REGISTRATION_URL}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-11 items-center gap-2 text-xs text-muted-foreground underline decoration-border underline-offset-4 transition-colors hover:text-foreground"
                    >
                      Open WhatsApp registration <ArrowUpRight className="size-3.5" aria-hidden="true" />
                    </a>
                  </div>
                </div>

                <div className="flex flex-col items-center gap-3 rounded-md border border-border bg-background p-4 sm:p-5">
                  <p className="text-center text-[10px] font-semibold uppercase tracking-[0.12em] text-foreground">
                    SCAN TO REGISTER ON WHATSAPP
                  </p>
                  <div className="rounded-sm bg-primary-foreground p-2.5">
                    <QRCodeSVG
                      value={WHATSAPP_REGISTRATION_URL}
                      size={176}
                      level="M"
                      title="Scan to register for the AI Business Workshop on WhatsApp"
                      className="h-44 w-44"
                    />
                  </div>
                  <p className="text-[10px] text-muted-foreground">Opens the same WhatsApp registration link</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="border-t border-border bg-workshop-panel py-20 sm:py-24">
          <div className="mx-auto grid max-w-7xl gap-10 px-5 sm:px-8 lg:grid-cols-[0.7fr_1.3fr] lg:gap-20">
            <SectionHeading
              eyebrow="COMMON QUESTIONS"
              title="GOOD TO KNOW."
              description="A few details before you join us."
            />
            <div className="border-t border-border">
              {faqs.map((faq) => (
                <details key={faq.question} className="group border-b border-border">
                  <summary className="flex min-h-14 cursor-pointer list-none items-center justify-between gap-4 py-4 text-sm font-medium text-foreground marker:hidden [&::-webkit-details-marker]:hidden">
                    <span>{faq.question}</span>
                    <span className="grid size-7 shrink-0 place-items-center rounded-sm border border-border text-primary transition-transform group-open:rotate-45">
                      <span aria-hidden="true" className="font-display text-lg leading-none">+</span>
                    </span>
                  </summary>
                  <p className="max-w-2xl pb-5 pr-10 text-sm leading-6 text-muted-foreground">
                    {faq.answer}
                  </p>
                </details>
              ))}
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-border bg-background pb-20 pt-10 sm:pb-10">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="grid gap-10 border-b border-border pb-10 md:grid-cols-[1.2fr_0.8fr_1fr]">
            <div>
              <a href="#top" className="inline-flex items-center gap-3">
                <span className="grid h-9 w-9 place-items-center rounded-sm border border-primary/50 font-display text-sm font-bold text-primary">
                  AI
                </span>
                <span className="flex flex-col leading-tight">
                  <span className="text-xs font-bold uppercase text-foreground">AI BUSINESS WORKSHOP</span>
                  <span className="mt-1 text-[9px] font-medium uppercase text-muted-foreground">SESSION 03</span>
                </span>
              </a>
              <p className="mt-5 font-display text-xl font-bold text-foreground">TURN IDEAS INTO BUSINESS.</p>
              <p className="mt-2 text-xs text-muted-foreground">Organised by {WORKSHOP_EVENT.organizer}.</p>
            </div>
            <div>
              <h2 className="text-[10px] font-semibold uppercase tracking-[0.12em] text-muted-foreground">
                QUICK LINKS
              </h2>
              <div className="mt-4 grid grid-cols-2 gap-x-4 gap-y-3">
                {[
                  { label: "Experience", href: "#experience" },
                  { label: "What You'll Build", href: "#build" },
                  { label: "AI Toolkit", href: "#toolkit" },
                  { label: "About", href: "#about" },
                  { label: "Register", href: "#register" },
                ].map((item) => (
                  <a key={item.href} href={item.href} className="text-xs text-muted-foreground hover:text-foreground">
                    {item.label}
                  </a>
                ))}
              </div>
            </div>
            <div>
              <h2 className="text-[10px] font-semibold uppercase tracking-[0.12em] text-muted-foreground">
                WHATSAPP REGISTRATION
              </h2>
              <a
                href={WHATSAPP_REGISTRATION_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-4 inline-flex items-center gap-2 text-sm font-medium text-foreground hover:text-primary"
              >
                {WORKSHOP_EVENT.contactNumber}
                <ArrowUpRight className="size-3.5" aria-hidden="true" />
              </a>
            </div>
          </div>
          <div className="flex flex-col gap-5 pt-8 sm:flex-row sm:items-end sm:justify-between">
            <p className="max-w-xl font-display text-2xl font-bold leading-tight text-foreground sm:text-3xl">
              NOT EVERYONE WILL BE IN THE ROOM. <span className="text-primary">WILL YOU?</span>
            </p>
            <RegisterLink label="SECURE YOUR SEAT" size="default" className="h-11 px-5 text-xs" />
          </div>
          <p className="mt-8 text-[10px] text-muted-foreground">© 2026 AI Business Workshop — Session 03</p>
        </div>
      </footer>

      <div className="fixed inset-x-0 bottom-0 z-50 border-t border-border bg-background/95 p-2.5 backdrop-blur-xl lg:hidden">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-3 px-2">
          <div>
            <p className="text-[9px] font-semibold uppercase tracking-[0.1em] text-muted-foreground">
              ENTRY FEE
            </p>
            <p className="font-display text-base font-bold text-foreground">₹{WORKSHOP_EVENT.fee}</p>
          </div>
          <RegisterLink label="REGISTER NOW" size="default" className="h-10 px-4 text-[11px]" />
        </div>
      </div>
    </div>
  );
}

function EventDetail({ icon: Icon, label, value }: { icon: LucideIcon; label: string; value: string }) {
  return (
    <div className="bg-background p-4 sm:p-5">
      <div className="flex items-center gap-2 text-primary">
        <Icon className="size-4" aria-hidden="true" />
        <span className="text-[9px] font-semibold uppercase tracking-[0.12em]">{label}</span>
      </div>
      <p className="mt-3 text-sm font-medium leading-5 text-foreground">{value}</p>
    </div>
  );
}

function MiniDetail({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <p className="text-[9px] font-semibold uppercase tracking-[0.1em] text-muted-foreground">{label}</p>
      <p className="mt-1.5 text-[10px] font-semibold leading-4 text-foreground">{value}</p>
    </div>
  );
}
