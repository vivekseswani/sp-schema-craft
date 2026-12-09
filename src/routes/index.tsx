import { createFileRoute } from "@tanstack/react-router";
import {
  ArrowRight,
  Braces,
  CheckCircle2,
  Code2,
  FileJson2,
  MousePointerClick,
  ShieldCheck,
  Zap,
} from "lucide-react";

import { SchemaGenerator } from "@/components/schema/SchemaGenerator";
import { Button } from "@/components/ui/button";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "SchemaCraft — Free JSON-LD Schema Generator" },
      {
        name: "description",
        content: "Generate valid JSON-LD structured data for organizations, products, articles, local businesses, and more. Free, instant, and no sign-up required.",
      },
      { property: "og:title", content: "SchemaCraft — Free JSON-LD Schema Generator" },
      { property: "og:description", content: "Create accurate Schema.org markup in minutes with a free, easy-to-use JSON-LD generator." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

const steps = [
  {
    icon: MousePointerClick,
    number: "01",
    title: "Choose your schema",
    description: "Select from seven commonly used Schema.org types for your page or business.",
  },
  {
    icon: FileJson2,
    number: "02",
    title: "Add your details",
    description: "Fill in the relevant fields. Helpful checks catch missing or invalid information.",
  },
  {
    icon: Code2,
    number: "03",
    title: "Use your JSON-LD",
    description: "Copy the ready-to-use code or download a JSON file and add it to your website.",
  },
];

function Header() {
  return (
    <header className="sticky top-0 z-40 border-b bg-background/95 backdrop-blur-sm">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        <a href="#top" className="flex shrink-0 items-center gap-2.5" aria-label="SchemaCraft home">
          <span className="flex size-8 items-center justify-center rounded-lg bg-primary text-primary-foreground">
            <Braces className="size-5" strokeWidth={2.2} />
          </span>
          <span className="text-lg font-extrabold tracking-tight text-primary">SchemaCraft</span>
        </a>
        <nav className="flex items-center gap-4 sm:gap-7" aria-label="Main navigation">
          <a href="#generator" className="whitespace-nowrap text-xs font-semibold text-muted-foreground transition-colors hover:text-primary sm:text-sm">Generator</a>
          <a href="#how-it-works" className="whitespace-nowrap text-xs font-semibold text-muted-foreground transition-colors hover:text-primary sm:text-sm">How It Works</a>
          <a href="#about" className="whitespace-nowrap text-xs font-semibold text-muted-foreground transition-colors hover:text-primary sm:text-sm">About</a>
        </nav>
        <span className="hidden shrink-0 rounded-full border border-accent/30 bg-accent/10 px-3 py-1 text-xs font-bold text-accent-foreground sm:inline-flex">Free Tool</span>
      </div>
    </header>
  );
}

function Hero() {
  return (
    <section id="top" className="scroll-mt-20 bg-background">
      <div className="mx-auto max-w-4xl px-4 py-20 text-center sm:px-6 sm:py-24 lg:px-8">
        <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-accent/30 bg-accent/10 px-3.5 py-1.5 text-xs font-bold text-accent-foreground">
          <Zap className="size-3.5 text-accent" />
          Free forever. No sign-up required.
        </div>
        <h1 className="text-balance text-4xl font-extrabold leading-[1.12] tracking-[-0.035em] text-primary sm:text-5xl lg:text-6xl">
          Generate Structured Data Without Writing Code.
        </h1>
        <p className="mx-auto mt-6 max-w-2xl text-base leading-8 text-muted-foreground sm:text-lg">
          Create accurate JSON-LD schema markup for your website in minutes. Select a schema type, fill in the details and generate ready-to-use structured data.
        </p>
        <Button asChild size="lg" className="mt-8 min-h-12 px-6 text-base font-semibold">
          <a href="#generator">Start Generating <ArrowRight /></a>
        </Button>
        <div className="mt-9 flex flex-wrap items-center justify-center gap-x-6 gap-y-3 text-sm text-muted-foreground">
          <span className="flex items-center gap-2"><CheckCircle2 className="size-4 text-accent" /> 7 schema types</span>
          <span className="flex items-center gap-2"><CheckCircle2 className="size-4 text-accent" /> Instant JSON-LD</span>
          <span className="flex items-center gap-2"><CheckCircle2 className="size-4 text-accent" /> 100% free</span>
        </div>
      </div>
    </section>
  );
}

function HowItWorks() {
  return (
    <section id="how-it-works" className="scroll-mt-20 bg-background py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto mb-10 max-w-2xl text-center">
          <p className="mb-3 text-xs font-bold uppercase tracking-[0.18em] text-accent-foreground">How it works</p>
          <h2 className="text-3xl font-bold tracking-tight text-primary sm:text-4xl">From details to structured data</h2>
          <p className="mt-3 leading-7 text-muted-foreground">Three straightforward steps. No technical knowledge or account needed.</p>
        </div>
        <div className="grid gap-5 md:grid-cols-3">
          {steps.map((step) => (
            <article key={step.number} className="rounded-xl border bg-card p-6 sm:p-7">
              <div className="flex items-center justify-between">
                <span className="flex size-11 items-center justify-center rounded-lg bg-accent/12 text-accent-foreground"><step.icon className="size-5" /></span>
                <span className="font-mono text-sm font-semibold text-accent">{step.number}</span>
              </div>
              <h3 className="mt-6 text-lg font-bold text-primary">{step.title}</h3>
              <p className="mt-2 text-sm leading-6 text-muted-foreground">{step.description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function About() {
  return (
    <section id="about" className="scroll-mt-20 border-t bg-secondary/55 py-16 sm:py-20">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 sm:px-6 lg:grid-cols-2 lg:items-center lg:px-8">
        <div>
          <p className="mb-3 text-xs font-bold uppercase tracking-[0.18em] text-accent-foreground">About SchemaCraft</p>
          <h2 className="text-3xl font-bold tracking-tight text-primary sm:text-4xl">Structured data, made simple.</h2>
          <p className="mt-4 max-w-xl leading-7 text-muted-foreground">
            SchemaCraft helps SEO professionals, developers, and website owners create clear, consistent Schema.org markup without starting from a blank file. Everything runs right in your browser.
          </p>
        </div>
        <div className="grid gap-4 sm:grid-cols-2">
          <div className="rounded-xl border bg-card p-5">
            <ShieldCheck className="size-6 text-accent" />
            <h3 className="mt-4 font-bold text-primary">Private by design</h3>
            <p className="mt-2 text-sm leading-6 text-muted-foreground">Your details are never uploaded or stored on a server.</p>
          </div>
          <div className="rounded-xl border bg-card p-5">
            <Zap className="size-6 text-accent" />
            <h3 className="mt-4 font-bold text-primary">Fast and accessible</h3>
            <p className="mt-2 text-sm leading-6 text-muted-foreground">No accounts, usage limits, or unnecessary extras.</p>
          </div>
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="border-t bg-background">
      <div className="mx-auto flex max-w-7xl flex-col gap-5 px-4 py-8 sm:flex-row sm:items-center sm:justify-between sm:px-6 lg:px-8">
        <a href="#top" className="flex items-center gap-2 font-extrabold text-primary"><Braces className="size-5 text-accent" /> SchemaCraft</a>
        <p className="text-sm text-muted-foreground">Free structured data tools for a more understandable web.</p>
        <div className="flex gap-5 text-sm font-medium text-muted-foreground">
          <a href="https://schema.org/" target="_blank" rel="noreferrer" className="hover:text-primary">Schema.org</a>
          <a href="https://developers.google.com/search/docs/appearance/structured-data/intro-structured-data" target="_blank" rel="noreferrer" className="hover:text-primary">Google guide</a>
        </div>
      </div>
    </footer>
  );
}

function Index() {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main>
        <Hero />
        <SchemaGenerator />
        <HowItWorks />
        <About />
      </main>
      <Footer />
    </div>
  );
}
