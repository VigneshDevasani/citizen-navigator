import { useMemo, useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import {
  ArrowRight,
  Check,
  ChevronDown,
  FileText,
  GraduationCap,
  HeartPulse,
  House,
  Languages,
  MapPin,
  Menu,
  Search,
  ShieldCheck,
  SlidersHorizontal,
  Sparkles,
  UserRound,
  Volume2,
  X,
} from "lucide-react";

import { Button } from "@/components/ui/button";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "CivicSeva | Find and track public services" },
      {
        name: "description",
        content:
          "CivicSeva helps citizens find public services, see the documents they need, and track applications in plain language.",
      },
      { property: "og:title", content: "CivicSeva | Find and track public services" },
      {
        property: "og:description",
        content: "One friendly search for public services, documents, centres, and application status.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

type Service = {
  title: string;
  description: string;
  category: string;
  department: string;
  icon: typeof FileText;
  tone: "brand" | "sun" | "mint" | "accent";
};

const services: Service[] = [
  {
    title: "Renew driving licence",
    description: "Renew online with your current licence and address proof.",
    category: "Transport",
    department: "Department of Transport",
    icon: FileText,
    tone: "brand",
  },
  {
    title: "Update identity details",
    description: "Change your address, phone number, or name on your ID.",
    category: "Identity",
    department: "Citizen Identity Office",
    icon: UserRound,
    tone: "sun",
  },
  {
    title: "Apply for a birth certificate",
    description: "Request a new certificate or download a certified copy.",
    category: "Documents",
    department: "Registrar of Births and Deaths",
    icon: FileText,
    tone: "mint",
  },
  {
    title: "Find a health centre",
    description: "Locate nearby clinics, hours, and available public schemes.",
    category: "Health",
    department: "Department of Health",
    icon: HeartPulse,
    tone: "accent",
  },
];

const categories = [
  { label: "Identity", count: "38 services", icon: UserRound, tone: "brand" },
  { label: "Health", count: "27 services", icon: HeartPulse, tone: "sun" },
  { label: "Housing", count: "19 services", icon: House, tone: "mint" },
  { label: "Education", count: "24 services", icon: GraduationCap, tone: "accent" },
] as const;

const popularSearches = ["Aadhaar update", "Ration card", "Voter ID", "Pension"];

function Index() {
  const [query, setQuery] = useState("How do I renew my driving licence?");
  const [submittedQuery, setSubmittedQuery] = useState("");
  const [language, setLanguage] = useState("EN");
  const [largeText, setLargeText] = useState(false);
  const [highContrast, setHighContrast] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState("All");

  const visibleServices = useMemo(() => {
    const normalizedQuery = submittedQuery.toLowerCase().trim();
    return services.filter((service) => {
      const matchesCategory = selectedCategory === "All" || service.category === selectedCategory;
      const matchesQuery =
        !normalizedQuery ||
        `${service.title} ${service.description} ${service.category} ${service.department}`
          .toLowerCase()
          .includes(normalizedQuery.replace("how do i ", "").replace("apply for ", ""));
      return matchesCategory && matchesQuery;
    });
  }, [selectedCategory, submittedQuery]);

  const submitSearch = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSubmittedQuery(query);
  };

  const choosePopularSearch = (value: string) => {
    setQuery(value);
    setSubmittedQuery(value);
    document.getElementById("service-results")?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <div className={`${largeText ? "text-scale-large" : ""} ${highContrast ? "high-contrast" : ""} min-h-dvh bg-cream text-ink`}>
      <a
        href="#main-content"
        className="sr-only civic-focus focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-lg focus:bg-ink focus:px-4 focus:py-3 focus:text-cream"
      >
        Skip to main content
      </a>

      <header className="sticky top-0 z-30 border-b-2 border-ink/10 bg-cream/95 backdrop-blur-sm">
        <div className="mx-auto flex max-w-7xl items-center gap-4 px-5 py-4">
          <a href="#main-content" className="civic-focus flex items-center gap-2.5 rounded-lg" aria-label="CivicSeva home">
            <span className="grid size-10 place-items-center rounded-xl bg-brand font-display text-lg font-bold text-brand-foreground">
              C
            </span>
            <span className="leading-none">
              <span className="block font-display text-lg font-bold tracking-tight">CivicSeva</span>
              <span className="block text-[11px] font-medium text-ink/55">Unified Citizen Navigator</span>
            </span>
          </a>

          <nav className="ml-6 hidden items-center gap-1 lg:flex" aria-label="Primary navigation">
            <a href="#services" className="civic-focus rounded-full bg-ink px-4 py-2 text-sm font-semibold text-cream">Services</a>
            <a href="#tracking" className="civic-focus rounded-full px-4 py-2 text-sm font-semibold text-ink/70 hover:bg-ink/5">Track</a>
            <a href="#centres" className="civic-focus rounded-full px-4 py-2 text-sm font-semibold text-ink/70 hover:bg-ink/5">Centres</a>
            <a href="#help" className="civic-focus rounded-full px-4 py-2 text-sm font-semibold text-ink/70 hover:bg-ink/5">Help</a>
          </nav>

          <div className="ml-auto flex items-center gap-2">
            <div className="hidden items-center rounded-full border border-ink/10 bg-ink/5 p-1 sm:flex" aria-label="Choose language">
              {[
                ["EN", "English"],
                ["हिं", "Hindi"],
                ["বাং", "Bengali"],
              ].map(([code, label]) => (
                <button
                  key={code ?? "language"}
                  type="button"
                  aria-label={`Use ${label ?? "language"}`}
                  aria-pressed={language === code}
                  onClick={() => code && setLanguage(code)}
                  className={`civic-focus rounded-full px-3 py-1.5 text-xs font-bold ${language === code ? "bg-ink text-cream" : "text-ink/60 hover:bg-surface"}`}
                >
                  {code ?? "EN"}
                </button>
              ))}
            </div>
            <Button
              type="button"
              variant="outline"
              size="icon"
              aria-label="Open accessibility options"
              aria-expanded={menuOpen}
              onClick={() => setMenuOpen((open) => !open)}
              className="min-h-11 min-w-11 rounded-full border-ink/15 bg-surface text-ink hover:bg-ink/5"
            >
              <SlidersHorizontal aria-hidden="true" />
            </Button>
            <Button type="button" className="hidden rounded-full bg-civic-accent px-4 py-2.5 font-bold text-civic-accent-foreground shadow-civic-sm hover:bg-civic-accent/90 sm:inline-flex">
              <UserRound aria-hidden="true" />
              Sign in
            </Button>
            <Button
              type="button"
              variant="outline"
              size="icon"
              aria-label="Open navigation menu"
              className="min-h-11 min-w-11 rounded-full border-ink/15 bg-surface lg:hidden"
            >
              <Menu aria-hidden="true" />
            </Button>
          </div>
        </div>
        {menuOpen ? (
          <div className="border-t border-ink/10 bg-surface px-5 py-4">
            <div className="mx-auto flex max-w-7xl flex-wrap items-center gap-3 text-sm">
              <span className="font-semibold">Accessibility</span>
              <Button type="button" variant="outline" size="sm" aria-pressed={largeText} onClick={() => setLargeText((value) => !value)} className="rounded-full border-ink/15">
                <span aria-hidden="true">Aa</span> Larger text
              </Button>
              <Button type="button" variant="outline" size="sm" aria-pressed={highContrast} onClick={() => setHighContrast((value) => !value)} className="rounded-full border-ink/15">
                <span aria-hidden="true">◐</span> High contrast
              </Button>
              <Button type="button" variant="outline" size="sm" className="rounded-full border-ink/15">
                <Volume2 aria-hidden="true" /> Read aloud
              </Button>
              <button type="button" onClick={() => setMenuOpen(false)} aria-label="Close accessibility options" className="civic-focus ml-auto rounded-full p-2 text-ink/60 hover:bg-ink/5">
                <X aria-hidden="true" />
              </button>
            </div>
          </div>
        ) : null}
      </header>

      <main id="main-content">
        <section className="relative overflow-hidden" aria-labelledby="page-title">
          <div className="mx-auto max-w-7xl px-5 pb-10 pt-14 md:pt-16">
            <div className="max-w-3xl">
              <span className="inline-flex items-center gap-2 rounded-full border border-mint/40 bg-mint/20 px-4 py-1.5 text-xs font-bold uppercase tracking-wider text-mint-foreground">
                <span className="size-2 rounded-full bg-mint" aria-hidden="true" /> 214 services live
              </span>
              <h1 id="page-title" className="mt-5 max-w-3xl font-display text-5xl font-bold leading-[0.95] tracking-tight md:text-7xl">
                Every government service, <span className="text-brand">one friendly search.</span>
              </h1>
              <p className="mt-5 max-w-xl text-lg leading-relaxed text-ink/70">
                Ask in plain words, in your language. We find the right service, show what you need, and track it to the finish line.
              </p>

              <form onSubmit={submitSearch} className="mt-8 max-w-2xl" role="search">
                <label htmlFor="service-search" className="sr-only">Search services in plain language</label>
                <div className="flex items-center gap-2 rounded-full border-2 border-ink bg-surface p-2 shadow-civic focus-within:ring-4 focus-within:ring-brand/20">
                  <Search className="ml-3 size-5 shrink-0 text-ink/40" aria-hidden="true" />
                  <input
                    id="service-search"
                    type="search"
                    value={query}
                    onChange={(event) => setQuery(event.target.value)}
                    placeholder="Try: apply for a birth certificate"
                    className="min-w-0 flex-1 bg-transparent px-1 py-3 text-base font-medium text-ink outline-none placeholder:text-ink/40"
                  />
                  <Button type="submit" className="shrink-0 rounded-full bg-brand px-6 py-3 font-bold text-brand-foreground hover:bg-brand/90">
                    Search
                  </Button>
                </div>
                <div className="mt-4 flex flex-wrap items-center gap-2">
                  <span className="text-xs font-semibold text-ink/50">Popular:</span>
                  {popularSearches.map((value) => (
                    <Button key={value} type="button" variant="outline" size="sm" onClick={() => choosePopularSearch(value)} className="rounded-full border-ink/15 bg-surface text-xs font-semibold text-ink hover:border-ink">
                      {value}
                    </Button>
                  ))}
                </div>
              </form>
            </div>
          </div>
        </section>

        {submittedQuery ? (
          <section id="service-results" className="mx-auto max-w-7xl scroll-mt-28 px-5 pb-4" aria-live="polite" aria-labelledby="results-title">
            <div className="rounded-3xl border-2 border-ink/10 bg-surface p-5 md:p-6">
              <div className="flex flex-wrap items-start justify-between gap-4">
                <div>
                  <p className="text-xs font-bold uppercase tracking-wider text-brand">Search results</p>
                  <h2 id="results-title" className="mt-1 font-display text-2xl font-bold tracking-tight">Services related to “{submittedQuery}”</h2>
                </div>
                <Button type="button" variant="ghost" size="sm" onClick={() => setSubmittedQuery("")} className="rounded-full text-ink/65">
                  Clear search
                </Button>
              </div>
              <div className="mt-5 grid gap-3 md:grid-cols-2">
                {visibleServices.length > 0 ? visibleServices.slice(0, 4).map((service) => <ServiceResult key={service.title} service={service} />) : (
                  <div className="md:col-span-2 rounded-2xl bg-muted p-5 text-sm text-muted-foreground">
                    We could not find an exact match. Try “licence”, “certificate”, “health”, or “housing”.
                  </div>
                )}
              </div>
            </div>
          </section>
        ) : null}

        <section id="services" className="mx-auto max-w-7xl scroll-mt-28 px-5 py-8" aria-labelledby="categories-title">
          <div className="mb-5 flex items-end justify-between gap-4">
            <div>
              <p className="text-xs font-bold uppercase tracking-wider text-ink/50">Start here</p>
              <h2 id="categories-title" className="mt-1 font-display text-2xl font-bold tracking-tight md:text-3xl">Browse by category</h2>
            </div>
            <Button type="button" variant="link" onClick={() => setSelectedCategory("All")} className="hidden font-bold text-brand sm:inline-flex">
              View all <ArrowRight aria-hidden="true" />
            </Button>
          </div>
          <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
            {categories.map((category) => {
              const Icon = category.icon;
              return (
                <button
                  key={category.label}
                  type="button"
                  onClick={() => {
                    setSelectedCategory(category.label);
                    setSubmittedQuery(category.label);
                  }}
                  className={`civic-focus rounded-3xl p-5 text-left shadow-civic-sm transition-transform hover:-translate-y-1 ${category.tone === "brand" ? "bg-brand text-brand-foreground" : category.tone === "sun" ? "bg-sun text-sun-foreground" : category.tone === "mint" ? "bg-mint text-mint-foreground" : "bg-civic-accent text-civic-accent-foreground"}`}
                >
                  <Icon className="size-8" aria-hidden="true" />
                  <span className="mt-3 block font-display text-lg font-bold">{category.label}</span>
                  <span className="mt-1 block text-sm opacity-75">{category.count}</span>
                </button>
              );
            })}
          </div>
          {selectedCategory !== "All" ? (
            <div className="mt-5 flex flex-wrap items-center gap-2 text-sm" aria-live="polite">
              <span className="font-semibold">Showing {selectedCategory}</span>
              <Button type="button" variant="outline" size="sm" onClick={() => { setSelectedCategory("All"); setSubmittedQuery(""); }} className="rounded-full border-ink/15">
                Show all services
              </Button>
            </div>
          ) : null}
        </section>

        <section id="tracking" className="mx-auto max-w-7xl scroll-mt-28 px-5 py-8" aria-labelledby="tracking-title">
          <div className="rounded-[2rem] bg-ink p-6 text-cream md:p-8">
            <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
              <div>
                <h2 id="tracking-title" className="font-display text-2xl font-bold tracking-tight md:text-3xl">Track your applications</h2>
                <p className="mt-1 text-sm text-cream/65">Sign in to see live status, documents, and next steps.</p>
              </div>
              <Button type="button" className="rounded-full bg-sun px-5 py-3 font-bold text-sun-foreground shadow-civic-sm hover:bg-sun/90">
                Open dashboard <ArrowRight aria-hidden="true" />
              </Button>
            </div>
            <div className="grid gap-4 md:grid-cols-3">
              <ApplicationCard title="Driving licence" id="DL-2024-88412" status="In review" detail="Est. 5 days · Department of Transport" progress="w-2/3" progressTone="bg-mint" statusTone="text-mint" />
              <ApplicationCard title="Ration card" id="RC-2024-55209" status="Docs needed" detail="Upload proof of address · Food & Civil Supplies" progress="w-1/3" progressTone="bg-sun" statusTone="text-sun" />
              <ApplicationCard title="Pension" id="PN-2024-30917" status="Approved" detail="Paid monthly · Department of Social Welfare" progress="w-full" progressTone="bg-brand" statusTone="text-brand" />
            </div>
          </div>
        </section>

        <section id="centres" className="mx-auto grid max-w-7xl gap-4 px-5 py-8 md:grid-cols-[1.2fr_0.8fr]" aria-label="Service centre help">
          <div className="rounded-3xl border-2 border-ink/10 bg-surface p-6">
            <div className="flex items-start gap-4">
              <span className="grid size-12 shrink-0 place-items-center rounded-2xl bg-mint/25 text-mint-foreground"><MapPin aria-hidden="true" /></span>
              <div>
                <p className="text-xs font-bold uppercase tracking-wider text-ink/50">In-person help</p>
                <h2 className="mt-1 font-display text-2xl font-bold tracking-tight">Find a service centre</h2>
                <p className="mt-2 max-w-xl text-sm leading-relaxed text-ink/65">See nearby offices, opening hours, accessibility details, and what you can complete there.</p>
              </div>
            </div>
            <Button type="button" variant="outline" className="mt-5 rounded-full border-ink/15 font-bold">Find a centre <ArrowRight aria-hidden="true" /></Button>
          </div>
          <div id="help" className="rounded-3xl border-2 border-ink/10 bg-sun/35 p-6">
            <div className="flex items-start gap-4">
              <span className="grid size-12 shrink-0 place-items-center rounded-2xl bg-surface text-ink"><Languages aria-hidden="true" /></span>
              <div>
                <p className="text-xs font-bold uppercase tracking-wider text-ink/55">Need a little help?</p>
                <h2 className="mt-1 font-display text-2xl font-bold tracking-tight">Get guidance in {language === "EN" ? "English" : language === "हिं" ? "Hindi" : "Bengali"}</h2>
                <p className="mt-2 text-sm leading-relaxed text-ink/65">Read simple instructions, listen aloud, or switch languages at any time.</p>
              </div>
            </div>
            <Button type="button" variant="outline" className="mt-5 rounded-full border-ink/20 bg-surface font-bold">Open help centre <ArrowRight aria-hidden="true" /></Button>
          </div>
        </section>
      </main>

      <footer className="mx-auto max-w-7xl px-5 py-10">
        <div className="flex flex-wrap items-center justify-between gap-4 border-t-2 border-ink/10 pt-6">
          <p className="text-sm text-ink/60">CivicSeva · Built for every citizen. WCAG 2.1 AA · Data minimization · Encrypted in transit.</p>
          <div className="flex gap-5 text-sm font-semibold text-ink/70">
            <a href="#help" className="civic-focus rounded-sm hover:text-brand">Accessibility</a>
            <a href="#help" className="civic-focus rounded-sm hover:text-brand">Privacy</a>
            <a href="#help" className="civic-focus rounded-sm hover:text-brand">Contact</a>
          </div>
        </div>
      </footer>
    </div>
  );
}

function ServiceResult({ service }: { service: Service }) {
  const Icon = service.icon;
  return (
    <article className="flex items-start gap-4 rounded-2xl border border-ink/10 bg-cream p-4">
      <span className={`grid size-10 shrink-0 place-items-center rounded-xl ${service.tone === "brand" ? "bg-brand/15 text-brand" : service.tone === "sun" ? "bg-sun/30 text-sun-foreground" : service.tone === "mint" ? "bg-mint/25 text-mint-foreground" : "bg-civic-accent/15 text-civic-accent"}`}>
        <Icon className="size-5" aria-hidden="true" />
      </span>
      <div className="min-w-0">
        <h3 className="font-display text-lg font-bold">{service.title}</h3>
        <p className="mt-1 text-sm leading-relaxed text-ink/65">{service.description}</p>
        <p className="mt-2 text-xs font-semibold text-ink/50">{service.department} · {service.category}</p>
      </div>
      <Button type="button" variant="ghost" size="icon" aria-label={`Open ${service.title}`} className="ml-auto min-h-11 min-w-11 shrink-0 rounded-full text-brand hover:bg-brand/10">
        <ArrowRight aria-hidden="true" />
      </Button>
    </article>
  );
}

function ApplicationCard({ title, id, status, detail, progress, progressTone, statusTone }: { title: string; id: string; status: string; detail: string; progress: string; progressTone: string; statusTone: string }) {
  return (
    <article className="rounded-2xl border border-cream/15 bg-surface/5 p-5">
      <div className="flex items-center justify-between gap-2">
        <span className="text-xs font-bold uppercase tracking-wider text-sun">{title}</span>
        <span className={`rounded-full bg-surface/10 px-2.5 py-1 text-xs font-bold ${statusTone}`}>{status}</span>
      </div>
      <p className="mt-3 font-display text-lg font-bold">App #{id}</p>
      <div className="mt-4 h-2 overflow-hidden rounded-full bg-surface/15" aria-label={`${title} progress`} role="progressbar" aria-valuemin={0} aria-valuemax={100} aria-valuenow={progress === "w-full" ? 100 : progress === "w-2/3" ? 66 : 33}>
        <div className={`h-full rounded-full ${progress} ${progressTone}`} />
      </div>
      <p className="mt-2 text-xs text-cream/55">{detail}</p>
    </article>
  );
}