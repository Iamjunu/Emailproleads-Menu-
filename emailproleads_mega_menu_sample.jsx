import React, { useMemo, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Database,
  Globe2,
  Building2,
  Users,
  BriefcaseBusiness,
  Layers3,
  Search,
  ShieldCheck,
  Download,
  ChevronDown,
  ArrowRight,
  Mail,
  Phone,
  Target,
  Sparkles,
  BarChart3,
  BookOpen,
  CheckCircle2,
  Zap,
  Menu,
  X,
  MapPinned,
  Factory,
  Code2,
  UserRoundSearch,
  FileText,
  Star,
} from "lucide-react";

const nav = [
  {
    label: "Data Products",
    href: "#data-products",
    icon: Database,
    tagline: "Core B2B data assets",
    featured: {
      title: "B2B Email Database",
      desc: "Verified business email lists with company, role, phone, location, and industry fields.",
      href: "/buy-email-database/",
      icon: Database,
    },
    groups: [
      {
        title: "Core Databases",
        icon: Layers3,
        links: [
          ["B2B Email Database", "/buy-email-database/"],
          ["Business Email List", "/buy-email-list/"],
          ["Company Contact Database", "/company-contact-database/"],
          ["Phone Number Database", "/phone-number-database/"],
        ],
      },
      {
        title: "Buyer-Ready Lists",
        icon: Target,
        links: [
          ["CEO Email List", "/ceo-email-list/"],
          ["CFO Email List", "/cfo-email-list/"],
          ["HR Directors Email List", "/hr-directors-email-list/"],
          ["Marketing Managers Email List", "/marketing-managers-email-list/"],
        ],
      },
      {
        title: "Technology User Lists",
        icon: Code2,
        links: [
          ["Salesforce Users Email List", "/salesforce-users-email-list/"],
          ["SAP Users Email List", "/sap-users-email-list/"],
          ["AWS Users Email List", "/aws-users-email-list/"],
          ["Zoho Users Email List", "/zoho-users-email-list/"],
        ],
      },
    ],
  },
  {
    label: "Browse Lists",
    href: "#browse-lists",
    icon: Globe2,
    tagline: "Country, industry, role, and technology pages",
    featured: {
      title: "Find the right email list",
      desc: "Browse by geography, industry, job title, technology stack, and buyer intent.",
      href: "/email-lists/",
      icon: Search,
    },
    groups: [
      {
        title: "By Country & Region",
        icon: MapPinned,
        links: [
          ["USA Email List", "/usa-email-list/"],
          ["UK Email List", "/uk-email-list/"],
          ["Canada Email List", "/canada-email-list/"],
          ["Australia Email List", "/australia-email-list/"],
          ["India Email Database", "/india-email-database/"],
        ],
      },
      {
        title: "By Industry",
        icon: Factory,
        links: [
          ["Healthcare Email List", "/healthcare-email-list/"],
          ["Real Estate Email List", "/real-estate-email-list/"],
          ["Manufacturing Email Database", "/manufacturing-email-database/"],
          ["Software Company Email List", "/software-company-email-list/"],
          ["Retail Email List", "/retail-email-list/"],
        ],
      },
      {
        title: "By Job Role",
        icon: Users,
        links: [
          ["Executives", "/executive-email-list/"],
          ["Finance Decision Makers", "/finance-email-list/"],
          ["HR Professionals", "/hr-email-list/"],
          ["IT Decision Makers", "/it-decision-makers-email-list/"],
          ["Sales & Marketing Leaders", "/sales-marketing-email-list/"],
        ],
      },
    ],
  },
  {
    label: "Solutions",
    href: "#solutions",
    icon: BriefcaseBusiness,
    tagline: "Use-case routes for buyers",
    featured: {
      title: "No-subscription list buying",
      desc: "A dedicated landing route for one-time purchase buyers who do not want a full sales platform.",
      href: "/one-time-email-list-purchase/",
      icon: Zap,
    },
    groups: [
      {
        title: "Use Cases",
        icon: Target,
        links: [
          ["Lead Generation", "/lead-generation-email-lists/"],
          ["Cold Email Outreach", "/cold-email-list/"],
          ["Account-Based Marketing", "/account-based-marketing-data/"],
          ["Recruiting & Staffing", "/recruiting-email-list/"],
        ],
      },
      {
        title: "For Teams",
        icon: UserRoundSearch,
        links: [
          ["Sales Teams", "/sales-team-email-database/"],
          ["Marketing Teams", "/marketing-team-email-database/"],
          ["Recruiters", "/recruiter-email-list/"],
          ["Agencies", "/agency-lead-generation-data/"],
        ],
      },
      {
        title: "Alternatives",
        icon: BarChart3,
        links: [
          ["ZoomInfo Alternative", "/zoominfo-alternative/"],
          ["Cognism Alternative", "/cognism-alternative/"],
          ["Apollo Alternative", "/apollo-alternative/"],
          ["Bookyourdata Alternative", "/bookyourdata-alternative/"],
        ],
      },
    ],
  },
  {
    label: "Company Data",
    href: "#company-data",
    icon: Building2,
    tagline: "Entity pages and account intelligence",
    featured: {
      title: "Company Profiles",
      desc: "Turn company-profile pages into an entity layer that routes visitors to relevant lists.",
      href: "/company-profile/",
      icon: Building2,
    },
    groups: [
      {
        title: "Company Intelligence",
        icon: Building2,
        links: [
          ["Company Profiles", "/company-profile/"],
          ["Company Email Database", "/company-email-database/"],
          ["Business Directory Data", "/business-directory-email-list/"],
          ["Account Data", "/account-based-marketing-data/"],
        ],
      },
      {
        title: "Data Fields",
        icon: FileText,
        links: [
          ["Email Addresses", "/business-email-address-list/"],
          ["Phone Numbers", "/business-phone-number-database/"],
          ["LinkedIn Profiles", "/linkedin-profile-database/"],
          ["Company Size & Revenue", "/company-size-revenue-data/"],
        ],
      },
      {
        title: "Verification",
        icon: ShieldCheck,
        links: [
          ["Data Methodology", "/data-methodology/"],
          ["Data Accuracy", "/data-accuracy/"],
          ["Update Frequency", "/data-update-frequency/"],
          ["Compliance", "/compliance/"],
        ],
      },
    ],
  },
  {
    label: "Resources",
    href: "#resources",
    icon: BookOpen,
    tagline: "Trust, education, and AI citation assets",
    featured: {
      title: "Data Methodology Hub",
      desc: "The proof asset every commercial page should link to for E-E-A-T and AI citation readiness.",
      href: "/data-methodology/",
      icon: ShieldCheck,
    },
    groups: [
      {
        title: "Trust Resources",
        icon: ShieldCheck,
        links: [
          ["How We Build Databases", "/data-methodology/"],
          ["Compliance Guide", "/compliance/"],
          ["Opt-Out Process", "/opt-out/"],
          ["Sample Data", "/free-sample/"],
        ],
      },
      {
        title: "Buying Guides",
        icon: BookOpen,
        links: [
          ["How to Buy Email Lists", "/how-to-buy-email-lists/"],
          ["B2B Data Glossary", "/b2b-data-glossary/"],
          ["Email List Pricing Guide", "/email-list-pricing/"],
          ["Cold Email Compliance", "/cold-email-compliance/"],
        ],
      },
      {
        title: "Comparison Content",
        icon: BarChart3,
        links: [
          ["Best B2B Contact Databases", "/best-b2b-contact-databases/"],
          ["Email List Providers", "/email-list-providers/"],
          ["Pay-As-You-Go Data Vendors", "/pay-as-you-go-data-vendors/"],
          ["Lead Database Comparison", "/lead-database-comparison/"],
        ],
      },
    ],
  },
];

const navStyles = [
  {
    id: "enterprise",
    name: "Enterprise Mega Menu",
    description: "Best for trust and competitor parity. Similar to SaaS/data-platform menus with featured panel, grouped links, and proof CTAs.",
  },
  {
    id: "catalog",
    name: "Catalog Mega Menu",
    description: "Best for ecommerce-style list discovery. Prioritizes countries, industries, roles, and technology categories.",
  },
  {
    id: "seo-hub",
    name: "SEO Topical Hub Menu",
    description: "Best for topical authority. Makes pillar pages, clusters, comparison pages, and trust assets explicit.",
  },
  {
    id: "compact",
    name: "Compact Split Menu",
    description: "Best for a cleaner header. Keeps fewer top-level items while preserving mega-menu depth.",
  },
];

const metrics = [
  ["611+", "Clean commercial URLs to organize"],
  ["6", "Primary topical pillars"],
  ["80", "Company-profile entity pages"],
  ["1", "Clear buyer journey from nav to sample"],
];

function cls(...items) {
  return items.filter(Boolean).join(" ");
}

function LinkList({ group, dense = false }) {
  const Icon = group.icon;
  return (
    <div className="rounded-2xl border border-slate-200 bg-white/80 p-4 shadow-sm">
      <div className="mb-3 flex items-center gap-2">
        <div className="rounded-xl bg-slate-100 p-2">
          <Icon className="h-4 w-4 text-slate-700" />
        </div>
        <h4 className="text-sm font-bold text-slate-950">{group.title}</h4>
      </div>
      <div className="space-y-1">
        {group.links.map(([text, href]) => (
          <a
            key={href}
            href={href}
            className={cls(
              "group flex items-center justify-between rounded-xl px-3 py-2 text-sm text-slate-700 transition hover:bg-orange-50 hover:text-orange-700",
              dense && "py-1.5 text-xs"
            )}
          >
            <span>{text}</span>
            <ArrowRight className="h-3.5 w-3.5 opacity-0 transition group-hover:translate-x-0.5 group-hover:opacity-100" />
          </a>
        ))}
      </div>
    </div>
  );
}

function EnterpriseMegaMenu({ item }) {
  const FeatureIcon = item.featured.icon;
  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: 10 }}
      transition={{ duration: 0.18 }}
      className="absolute left-1/2 top-full z-50 mt-4 w-[min(1120px,calc(100vw-32px))] -translate-x-1/2 overflow-hidden rounded-[2rem] border border-slate-200 bg-white shadow-2xl"
    >
      <div className="grid grid-cols-[1.05fr_2fr]">
        <div className="bg-slate-950 p-7 text-white">
          <div className="mb-5 inline-flex rounded-2xl bg-orange-500/15 p-3">
            <FeatureIcon className="h-7 w-7 text-orange-300" />
          </div>
          <h3 className="text-2xl font-black tracking-tight">{item.featured.title}</h3>
          <p className="mt-3 text-sm leading-6 text-slate-300">{item.featured.desc}</p>
          <a href={item.featured.href} className="mt-6 inline-flex items-center gap-2 rounded-full bg-orange-500 px-5 py-3 text-sm font-bold text-white shadow-lg shadow-orange-500/20 transition hover:bg-orange-600">
            View pillar page <ArrowRight className="h-4 w-4" />
          </a>
          <div className="mt-7 rounded-2xl border border-white/10 bg-white/5 p-4">
            <div className="flex items-center gap-2 text-sm font-semibold text-white">
              <ShieldCheck className="h-4 w-4 text-emerald-300" /> Navigation rule
            </div>
            <p className="mt-2 text-xs leading-5 text-slate-400">Every commercial URL should route upward to a pillar and sideways to related country, role, industry, and trust pages.</p>
          </div>
        </div>
        <div className="grid grid-cols-3 gap-4 bg-slate-50 p-5">
          {item.groups.map((group) => (
            <LinkList key={group.title} group={group} />
          ))}
        </div>
      </div>
      <div className="flex items-center justify-between border-t border-slate-200 bg-white px-7 py-4">
        <div className="flex items-center gap-3 text-sm text-slate-600">
          <CheckCircle2 className="h-4 w-4 text-emerald-600" />
          Include breadcrumbs, methodology links, and sample CTAs inside every pillar cluster.
        </div>
        <a href="/free-sample/" className="text-sm font-bold text-orange-600 hover:text-orange-700">Get free sample →</a>
      </div>
    </motion.div>
  );
}

function CatalogMegaMenu({ item }) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.98, y: 8 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.98, y: 8 }}
      className="absolute left-1/2 top-full z-50 mt-4 w-[min(1040px,calc(100vw-32px))] -translate-x-1/2 rounded-[2rem] border border-slate-200 bg-white p-5 shadow-2xl"
    >
      <div className="mb-4 flex items-center justify-between rounded-3xl bg-gradient-to-r from-orange-50 to-amber-50 p-5">
        <div>
          <div className="text-xs font-black uppercase tracking-[0.22em] text-orange-600">Catalog navigation</div>
          <h3 className="mt-1 text-2xl font-black text-slate-950">Browse EmailProLeads by buyer intent</h3>
          <p className="mt-1 text-sm text-slate-600">Country → industry → role → data field → sample.</p>
        </div>
        <a href="/email-lists/" className="hidden rounded-full bg-slate-950 px-5 py-3 text-sm font-bold text-white transition hover:bg-slate-800 md:inline-flex">Open all lists</a>
      </div>
      <div className="grid grid-cols-3 gap-4">
        {item.groups.map((group) => (
          <div key={group.title} className="rounded-3xl border border-slate-200 bg-white p-4">
            <div className="mb-3 text-sm font-black text-slate-950">{group.title}</div>
            <div className="grid gap-2">
              {group.links.map(([text, href]) => (
                <a key={href} href={href} className="rounded-2xl bg-slate-50 px-3 py-3 text-sm font-semibold text-slate-700 transition hover:bg-orange-100 hover:text-orange-700">
                  {text}
                </a>
              ))}
            </div>
          </div>
        ))}
      </div>
    </motion.div>
  );
}

function SeoHubMegaMenu({ item }) {
  const allLinks = item.groups.flatMap((g) => g.links.map((l) => ({ group: g.title, text: l[0], href: l[1] })));
  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: 12 }}
      className="absolute left-1/2 top-full z-50 mt-4 w-[min(1080px,calc(100vw-32px))] -translate-x-1/2 overflow-hidden rounded-[2rem] border border-slate-200 bg-white shadow-2xl"
    >
      <div className="grid grid-cols-[280px_1fr]">
        <aside className="bg-orange-600 p-6 text-white">
          <div className="rounded-2xl bg-white/15 p-3 w-fit"><Sparkles className="h-6 w-6" /></div>
          <h3 className="mt-5 text-2xl font-black">Topical authority route</h3>
          <p className="mt-3 text-sm leading-6 text-orange-50">Use this variation when the SEO goal is making Google and AI systems understand the relationship between pillars, clusters, products, and proof assets.</p>
          <div className="mt-6 space-y-2 text-sm">
            <div className="rounded-xl bg-white/10 px-3 py-2">Pillar → Cluster → Product</div>
            <div className="rounded-xl bg-white/10 px-3 py-2">Product → Proof → Sample</div>
            <div className="rounded-xl bg-white/10 px-3 py-2">Company Profile → Related Lists</div>
          </div>
        </aside>
        <div className="p-6">
          <div className="mb-5 grid grid-cols-3 gap-3">
            {item.groups.map((group) => {
              const Icon = group.icon;
              return (
                <div key={group.title} className="rounded-2xl border border-slate-200 bg-slate-50 p-4">
                  <Icon className="mb-2 h-5 w-5 text-orange-600" />
                  <div className="text-sm font-black text-slate-950">{group.title}</div>
                  <div className="mt-1 text-xs text-slate-500">Cluster hub</div>
                </div>
              );
            })}
          </div>
          <div className="grid grid-cols-2 gap-2">
            {allLinks.map((link) => (
              <a key={link.href} href={link.href} className="group flex items-center justify-between rounded-xl border border-slate-100 px-4 py-3 text-sm hover:border-orange-200 hover:bg-orange-50">
                <span><span className="font-semibold text-slate-900">{link.text}</span><span className="ml-2 text-xs text-slate-400">{link.group}</span></span>
                <ArrowRight className="h-4 w-4 text-slate-300 transition group-hover:text-orange-600" />
              </a>
            ))}
          </div>
        </div>
      </div>
    </motion.div>
  );
}

function CompactMegaMenu({ item }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: 8 }}
      className="absolute left-1/2 top-full z-50 mt-4 w-[min(900px,calc(100vw-32px))] -translate-x-1/2 rounded-[1.5rem] border border-slate-200 bg-white p-4 shadow-2xl"
    >
      <div className="grid grid-cols-[1fr_1.4fr] gap-4">
        <a href={item.featured.href} className="rounded-3xl bg-slate-950 p-5 text-white transition hover:bg-slate-900">
          <div className="mb-4 inline-flex rounded-2xl bg-white/10 p-3"><item.featured.icon className="h-6 w-6 text-orange-300" /></div>
          <div className="text-xl font-black">{item.featured.title}</div>
          <p className="mt-2 text-sm leading-6 text-slate-300">{item.featured.desc}</p>
          <div className="mt-5 inline-flex items-center gap-2 text-sm font-bold text-orange-300">Explore <ArrowRight className="h-4 w-4" /></div>
        </a>
        <div className="grid grid-cols-2 gap-2">
          {item.groups.flatMap((group) => group.links.slice(0, 4)).map(([text, href]) => (
            <a key={href} href={href} className="rounded-2xl bg-slate-50 px-4 py-3 text-sm font-semibold text-slate-700 transition hover:bg-orange-50 hover:text-orange-700">
              {text}
            </a>
          ))}
        </div>
      </div>
    </motion.div>
  );
}

function Header({ styleId }) {
  const [active, setActive] = useState(null);
  const [mobile, setMobile] = useState(false);

  const MenuComponent = useMemo(() => {
    if (styleId === "catalog") return CatalogMegaMenu;
    if (styleId === "seo-hub") return SeoHubMegaMenu;
    if (styleId === "compact") return CompactMegaMenu;
    return EnterpriseMegaMenu;
  }, [styleId]);

  return (
    <header className="sticky top-0 z-40 border-b border-slate-200 bg-white/95 backdrop-blur-xl">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 lg:px-6">
        <a href="/" className="flex items-center gap-3">
          <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-orange-600 text-white shadow-lg shadow-orange-600/20">
            <Mail className="h-6 w-6" />
          </div>
          <div>
            <div className="text-lg font-black tracking-tight text-slate-950">EmailProLeads</div>
            <div className="text-[11px] font-semibold uppercase tracking-[0.18em] text-slate-400">B2B Data Marketplace</div>
          </div>
        </a>

        <nav className="hidden items-center gap-1 lg:flex" onMouseLeave={() => setActive(null)}>
          {nav.map((item) => {
            const Icon = item.icon;
            return (
              <div key={item.label} className="relative" onMouseEnter={() => setActive(item.label)}>
                <a href={item.href} className={cls(
                  "flex items-center gap-2 rounded-full px-3 py-2 text-sm font-bold transition",
                  active === item.label ? "bg-orange-50 text-orange-700" : "text-slate-700 hover:bg-slate-100 hover:text-slate-950"
                )}>
                  <Icon className="h-4 w-4" />
                  {item.label}
                  <ChevronDown className="h-3.5 w-3.5" />
                </a>
              </div>
            );
          })}
          <a href="/pricing/" className="rounded-full px-3 py-2 text-sm font-bold text-slate-700 transition hover:bg-slate-100 hover:text-slate-950">Pricing</a>
        </nav>

        <div className="hidden items-center gap-2 lg:flex">
          <a href="/free-sample/" className="inline-flex items-center gap-2 rounded-full bg-orange-600 px-5 py-3 text-sm font-black text-white shadow-lg shadow-orange-600/20 transition hover:bg-orange-700">
            <Download className="h-4 w-4" /> Get Free Sample
          </a>
        </div>

        <button onClick={() => setMobile(!mobile)} className="rounded-xl border border-slate-200 p-2 lg:hidden">
          {mobile ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>

      <AnimatePresence>
        {active && (
          <MenuComponent item={nav.find((item) => item.label === active)} />
        )}
      </AnimatePresence>

      <AnimatePresence>
        {mobile && (
          <motion.div initial={{ height: 0 }} animate={{ height: "auto" }} exit={{ height: 0 }} className="overflow-hidden border-t border-slate-200 bg-white lg:hidden">
            <div className="space-y-2 p-4">
              {nav.map((item) => (
                <a key={item.label} href={item.href} className="flex items-center justify-between rounded-2xl bg-slate-50 px-4 py-3 font-bold text-slate-800">
                  {item.label}<ArrowRight className="h-4 w-4" />
                </a>
              ))}
              <a href="/free-sample/" className="flex items-center justify-center gap-2 rounded-2xl bg-orange-600 px-4 py-3 font-black text-white"><Download className="h-4 w-4" /> Get Free Sample</a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}

function PillarCard({ icon: Icon, title, desc, items }) {
  return (
    <div className="rounded-[1.75rem] border border-slate-200 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-xl">
      <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-2xl bg-orange-50 text-orange-600">
        <Icon className="h-6 w-6" />
      </div>
      <h3 className="text-xl font-black text-slate-950">{title}</h3>
      <p className="mt-2 text-sm leading-6 text-slate-600">{desc}</p>
      <div className="mt-5 flex flex-wrap gap-2">
        {items.map((item) => (
          <span key={item} className="rounded-full bg-slate-100 px-3 py-1 text-xs font-bold text-slate-600">{item}</span>
        ))}
      </div>
    </div>
  );
}

function StyleSwitcher({ selected, setSelected }) {
  return (
    <section className="border-b border-slate-200 bg-slate-50">
      <div className="mx-auto max-w-7xl px-4 py-5 lg:px-6">
        <div className="mb-3 flex items-center gap-2 text-sm font-black uppercase tracking-[0.18em] text-slate-500">
          <Sparkles className="h-4 w-4 text-orange-600" /> Mega menu style variations
        </div>
        <div className="grid gap-3 md:grid-cols-4">
          {navStyles.map((style) => (
            <button
              key={style.id}
              onClick={() => setSelected(style.id)}
              className={cls(
                "rounded-2xl border p-4 text-left transition",
                selected === style.id ? "border-orange-300 bg-white shadow-lg shadow-orange-100" : "border-slate-200 bg-white hover:border-slate-300"
              )}
            >
              <div className="flex items-center justify-between gap-3">
                <div className="font-black text-slate-950">{style.name}</div>
                {selected === style.id && <CheckCircle2 className="h-5 w-5 text-orange-600" />}
              </div>
              <p className="mt-2 text-xs leading-5 text-slate-500">{style.description}</p>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}

export default function EmailProLeadsMegaMenuSample() {
  const [styleId, setStyleId] = useState("enterprise");

  return (
    <div className="min-h-screen bg-white text-slate-950">
      <StyleSwitcher selected={styleId} setSelected={setStyleId} />
      <Header styleId={styleId} />

      <main>
        <section className="relative overflow-hidden bg-slate-950 text-white">
          <div className="absolute -right-24 -top-24 h-80 w-80 rounded-full bg-orange-600/20 blur-3xl" />
          <div className="absolute -bottom-32 left-1/4 h-80 w-80 rounded-full bg-amber-500/10 blur-3xl" />
          <div className="mx-auto grid max-w-7xl gap-10 px-4 py-20 lg:grid-cols-[1.1fr_0.9fr] lg:px-6 lg:py-24">
            <div>
              <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm font-bold text-orange-200">
                <Star className="h-4 w-4" /> Recommended navigation sample
              </div>
              <h1 className="max-w-4xl text-5xl font-black leading-[1.02] tracking-tight md:text-7xl">
                Build EmailProLeads around topical pages, not a thin product menu.
              </h1>
              <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-300">
                This mockup turns the URL analysis into a buyer-friendly mega menu: data products, browseable list categories, solutions, company data, trust resources, pricing, and a strong free-sample CTA.
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <a href="/free-sample/" className="inline-flex items-center gap-2 rounded-full bg-orange-600 px-6 py-4 font-black text-white shadow-lg shadow-orange-600/20 transition hover:bg-orange-700">
                  Get Free Sample <Download className="h-4 w-4" />
                </a>
                <a href="#topical-map" className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-6 py-4 font-black text-white transition hover:bg-white/10">
                  View Topical Map <ArrowRight className="h-4 w-4" />
                </a>
              </div>
            </div>
            <div className="rounded-[2rem] border border-white/10 bg-white/5 p-5 backdrop-blur">
              <div className="rounded-[1.5rem] bg-white p-5 text-slate-950">
                <div className="mb-4 flex items-center justify-between">
                  <div>
                    <div className="text-xs font-black uppercase tracking-[0.2em] text-orange-600">Menu Objective</div>
                    <div className="mt-1 text-xl font-black">Route every visitor faster</div>
                  </div>
                  <Search className="h-6 w-6 text-slate-400" />
                </div>
                <div className="space-y-3">
                  {[
                    ["Transactional buyers", "Data Products → Product pages → Sample"],
                    ["SEO visitors", "Browse Lists → Country/industry/role clusters"],
                    ["Trust-sensitive buyers", "Resources → Methodology + Compliance"],
                    ["Comparison shoppers", "Solutions → Alternatives pages"],
                  ].map(([k, v]) => (
                    <div key={k} className="rounded-2xl border border-slate-200 bg-slate-50 p-4">
                      <div className="text-sm font-black text-slate-950">{k}</div>
                      <div className="mt-1 text-sm text-slate-500">{v}</div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="border-b border-slate-200 bg-white">
          <div className="mx-auto grid max-w-7xl grid-cols-2 gap-4 px-4 py-8 md:grid-cols-4 lg:px-6">
            {metrics.map(([num, label]) => (
              <div key={label} className="rounded-3xl bg-slate-50 p-6 text-center">
                <div className="text-4xl font-black text-slate-950">{num}</div>
                <div className="mt-2 text-sm font-semibold text-slate-500">{label}</div>
              </div>
            ))}
          </div>
        </section>

        <section id="topical-map" className="bg-slate-50 py-20">
          <div className="mx-auto max-w-7xl px-4 lg:px-6">
            <div className="mx-auto max-w-3xl text-center">
              <div className="text-sm font-black uppercase tracking-[0.2em] text-orange-600">Topical page mapping</div>
              <h2 className="mt-3 text-4xl font-black tracking-tight text-slate-950 md:text-5xl">Recommended menu categories for EmailProLeads</h2>
              <p className="mt-5 text-lg leading-8 text-slate-600">Use these as the actual primary navigation and mega-menu buckets. They map directly to high-value URL clusters found in the analysis.</p>
            </div>
            <div className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
              <PillarCard icon={Database} title="Data Products" desc="Core commercial product pages for direct buyers." items={["B2B Database", "Email Lists", "Phone Data", "Tech Lists"]} />
              <PillarCard icon={Globe2} title="Browse Lists" desc="Discovery layer for country, industry, role, and technology pages." items={["Country", "Industry", "Role", "Technology"]} />
              <PillarCard icon={BriefcaseBusiness} title="Solutions" desc="Use-case pages that convert visitors by buyer problem." items={["Lead Gen", "Cold Email", "ABM", "Alternatives"]} />
              <PillarCard icon={Building2} title="Company Data" desc="Entity pages and account-intelligence routes." items={["Company Profiles", "Directories", "Fields", "Verification"]} />
              <PillarCard icon={BookOpen} title="Resources" desc="Trust assets for SEO, AEO, GEO, and AI citation." items={["Methodology", "Compliance", "Guides", "Samples"]} />
              <PillarCard icon={Download} title="Free Sample CTA" desc="Persistent conversion action across the full navigation system." items={["Sample", "Pricing", "Contact", "Checkout"]} />
            </div>
          </div>
        </section>

        <section className="bg-white py-20">
          <div className="mx-auto max-w-7xl px-4 lg:px-6">
            <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr]">
              <div>
                <div className="text-sm font-black uppercase tracking-[0.2em] text-orange-600">Implementation notes</div>
                <h2 className="mt-3 text-4xl font-black tracking-tight text-slate-950">How to use this menu on the real site</h2>
                <p className="mt-5 text-lg leading-8 text-slate-600">The mega menu should not be just a design change. It should become the internal-linking layer that sends authority from broad pages to transactional pages and routes buyers to samples.</p>
              </div>
              <div className="grid gap-4">
                {[
                  ["Make pillar pages real landing pages", "Each top-level category should point to a strong hub page, not just a dropdown."],
                  ["Add breadcrumbs everywhere", "Use Home → Pillar → Cluster → Product to clarify entity relationships."],
                  ["Keep the sample CTA persistent", "Every mega menu variation should include Free Sample as the main conversion action."],
                  ["Link trust assets from commercial pages", "Methodology, compliance, update frequency, and opt-out pages should be reachable from product pages."],
                ].map(([title, desc]) => (
                  <div key={title} className="flex gap-4 rounded-3xl border border-slate-200 bg-white p-5 shadow-sm">
                    <div className="mt-1 flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl bg-emerald-50 text-emerald-600">
                      <CheckCircle2 className="h-5 w-5" />
                    </div>
                    <div>
                      <div className="font-black text-slate-950">{title}</div>
                      <p className="mt-1 text-sm leading-6 text-slate-600">{desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section className="bg-slate-950 py-16 text-white">
          <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-8 px-4 md:flex-row md:items-center lg:px-6">
            <div>
              <div className="text-sm font-black uppercase tracking-[0.2em] text-orange-300">Recommended final choice</div>
              <h2 className="mt-3 text-3xl font-black tracking-tight md:text-4xl">Launch with Enterprise Mega Menu, then test Catalog Menu for list-heavy pages.</h2>
              <p className="mt-4 max-w-2xl text-slate-300">Enterprise style gives EmailProLeads the credibility competitors already signal. Catalog style can be used later for a dedicated /email-lists/ browsing hub.</p>
            </div>
            <a href="/free-sample/" className="inline-flex shrink-0 items-center gap-2 rounded-full bg-orange-600 px-6 py-4 font-black text-white shadow-lg shadow-orange-600/20 transition hover:bg-orange-700">
              Request sample data <Phone className="h-4 w-4" />
            </a>
          </div>
        </section>
      </main>
    </div>
  );
}
