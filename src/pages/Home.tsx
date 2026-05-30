import { useState, useEffect } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import {
  Globe,
  AppWindow,
  CreditCard,
  Truck,
  Target,
  ShieldCheck,
  ArrowUpRight,
  Menu,
  X,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Logo } from "@/components/Logo";

const DOT_GRID =
  "bg-[url('data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSI0MCIgaGVpZ2h0PSI0MCI+PGNpcmNsZSBjeD0iMSIgY3k9IjEiIHI9IjEiIGZpbGw9InJnYmEoMjU1LDI1NSwyNTUsMC4wNSkiLz48L3N2Zz4=')]";

const NAV_LINKS = [
  { label: "Infrastructure", href: "#infrastructure" },
  { label: "Services", href: "#services" },
  { label: "Engineering", href: "#engineering" },
  { label: "Contact", href: "#contact" },
];

/* -------------------------------------------------------------------------- */
/* Navbar                                                                      */
/* -------------------------------------------------------------------------- */
function Navbar() {
  const [open, setOpen] = useState(false);
  return (
    <nav className="fixed top-0 inset-x-0 z-50 backdrop-blur-md bg-background/80 border-b border-border">
      <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
        <a href="#" className="flex items-center gap-2.5 font-mono font-bold tracking-tight">
          <Logo className="h-7 w-auto text-primary" />
          <span>SYNAB</span>
          <span className="text-muted-foreground text-xs">LLC</span>
        </a>
        <div className="hidden md:flex items-center gap-8 font-mono text-sm">
          {NAV_LINKS.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="text-muted-foreground hover:text-primary transition-colors"
            >
              {l.label}
            </a>
          ))}
          <Button asChild size="sm">
            <a href="#contact">Initialize_Contact</a>
          </Button>
        </div>
        <button
          className="md:hidden text-foreground"
          onClick={() => setOpen((v) => !v)}
          aria-label="Toggle menu"
        >
          {open ? <X /> : <Menu />}
        </button>
      </div>
      {open && (
        <div className="md:hidden border-t border-border bg-background px-6 py-4 flex flex-col gap-4 font-mono text-sm">
          {NAV_LINKS.map((l) => (
            <a
              key={l.href}
              href={l.href}
              onClick={() => setOpen(false)}
              className="text-muted-foreground hover:text-primary transition-colors"
            >
              {l.label}
            </a>
          ))}
          <Button asChild size="sm">
            <a href="#contact" onClick={() => setOpen(false)}>
              Initialize_Contact
            </a>
          </Button>
        </div>
      )}
    </nav>
  );
}

/* -------------------------------------------------------------------------- */
/* Hero                                                                        */
/* -------------------------------------------------------------------------- */
function Hero() {
  const { scrollYProgress } = useScroll();
  const y = useTransform(scrollYProgress, [0, 1], ["0%", "50%"]);

  return (
    <section className="relative overflow-hidden pt-40 pb-28 px-6">
      <motion.div
        style={{ y }}
        className={`absolute inset-0 ${DOT_GRID} bg-[radial-gradient(circle_at_top_right,rgba(0,240,255,0.05),transparent_50%)]`}
      />
      <div className="relative max-w-5xl mx-auto text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-primary/20 bg-primary/5 text-primary text-xs font-mono mb-8"
        >
          <span className="w-2 h-2 rounded-full bg-primary animate-pulse" />
          SYSTEM_ONLINE // DEPLOYING GLOBAL COMMERCE
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.1, ease: "easeOut" }}
          className="text-4xl md:text-6xl lg:text-7xl font-bold tracking-tight leading-[1.05]"
        >
          We build the{" "}
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-blue-600">
            engineering backbone
          </span>{" "}
          for cross-border commerce.
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
          className="mt-8 text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto"
        >
          Storefronts, private-domain web apps, payment rails, and logistics
          networks for independent merchants who sell across borders. Not an
          agency. A technical partner in the trenches.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3, ease: "easeOut" }}
          className="mt-10 flex flex-col sm:flex-row gap-4 justify-center"
        >
          <Button asChild size="lg">
            <a href="#services">
              Deploy_Architecture <ArrowUpRight />
            </a>
          </Button>
          <Button asChild size="lg" variant="outline">
            <a href="#engineering">View_Engineering</a>
          </Button>
        </motion.div>
      </div>
    </section>
  );
}

/* -------------------------------------------------------------------------- */
/* Who We Are / Target                                                         */
/* -------------------------------------------------------------------------- */
const TARGETS = [
  {
    icon: Globe,
    title: "Independent merchants",
    body: "Sellers scaling into new countries without an in-house engineering org.",
  },
  {
    icon: ShieldCheck,
    title: "Private business owners",
    body: "Operators who need to own their stack, data, and customer relationship.",
  },
  {
    icon: CreditCard,
    title: "Payment-sensitive sellers",
    body: "Merchants navigating multi-currency settlement and gateway compliance.",
  },
  {
    icon: Truck,
    title: "Logistics-heavy stores",
    body: "Businesses moving physical goods that need real shipment visibility.",
  },
];

function Infrastructure() {
  return (
    <section id="infrastructure" className={`relative py-28 px-6 ${DOT_GRID}`}>
      <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-16 items-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <p className="font-mono text-primary text-sm mb-4">// WHO WE BUILD FOR</p>
          <h2 className="text-3xl md:text-5xl font-bold tracking-tight mb-6">
            Infrastructure for operators, not enterprises.
          </h2>
          <p className="text-muted-foreground text-lg leading-relaxed">
            SYNAB is a technical services firm. We engineer the systems that let
            independent sellers compete internationally: the storefront, the web
            app behind it, the money movement, the freight tracking, and the ad
            pipeline that fills the funnel.
          </p>
          <p className="text-muted-foreground text-lg leading-relaxed mt-4">
            We write the code. We own the architecture decisions with you. No
            account managers between you and the people shipping.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {TARGETS.map((t, i) => {
            const Icon = t.icon;
            return (
              <motion.div
                key={t.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="group relative overflow-hidden border border-border bg-card rounded-none p-6"
              >
                <div className="absolute inset-0 bg-primary/5 translate-y-[100%] group-hover:translate-y-0 transition-transform duration-500 ease-out" />
                <div className="relative">
                  <Icon className="text-primary/30 group-hover:text-primary transition-colors mb-4 size-7" />
                  <h3 className="font-semibold mb-2">{t.title}</h3>
                  <p className="text-sm text-muted-foreground">{t.body}</p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

/* -------------------------------------------------------------------------- */
/* Core Service Pillars                                                        */
/* -------------------------------------------------------------------------- */
const SERVICES = [
  {
    icon: Globe,
    title: "Cross-border storefront deployment",
    body: "Localized, fast-loading storefronts provisioned for the regions you sell into.",
  },
  {
    icon: AppWindow,
    title: "Private-domain web apps",
    body: "Custom applications on your own domain — full control of data and UX.",
  },
  {
    icon: CreditCard,
    title: "Payment gateway integration",
    body: "Multi-currency checkout, settlement, and reconciliation wired into your stack.",
  },
  {
    icon: Truck,
    title: "Logistics tracking networks",
    body: "Carrier integrations and shipment visibility surfaced to you and your buyers.",
  },
  {
    icon: Target,
    title: "Ad acquisition pipelines",
    body: "Instrumented acquisition flows optimized for cost-per-conversion at scale.",
  },
  {
    icon: ShieldCheck,
    title: "Architecture & ownership",
    body: "We hand over systems you own outright — code, infrastructure, and docs.",
  },
];

function Services() {
  return (
    <section id="services" className="py-28 px-6">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="mb-16"
        >
          <p className="font-mono text-primary text-sm mb-4">// OUR SERVICE PILLARS</p>
          <h2 className="text-3xl md:text-5xl font-bold tracking-tight max-w-2xl">
            Six systems. One integrated commerce backbone.
          </h2>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-px bg-border">
          {SERVICES.map((s, i) => {
            const Icon = s.icon;
            return (
              <motion.div
                key={s.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="group relative overflow-hidden bg-card p-8"
              >
                <div className="absolute inset-0 bg-primary/5 translate-y-[100%] group-hover:translate-y-0 transition-transform duration-500 ease-out" />
                <div className="relative">
                  <div className="flex items-center justify-between mb-6">
                    <Icon className="text-primary/30 group-hover:text-primary transition-colors size-8" />
                    <span className="font-mono text-xs text-muted-foreground">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                  </div>
                  <h3 className="text-lg font-semibold mb-3">{s.title}</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    {s.body}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

/* -------------------------------------------------------------------------- */
/* Engineering Depth + Terminal                                                */
/* -------------------------------------------------------------------------- */
const METRICS = [
  { value: "<50ms", label: "Edge response target" },
  { value: "99.99%", label: "Uptime objective" },
  { value: "100%", label: "Code ownership transfer" },
];

const TERMINAL_LINES: { text: string; delay: number; cls?: string }[] = [
  { text: "$ synab deploy --region global", delay: 0.2 },
  { text: "  resolving storefront topology...", delay: 0.6, cls: "text-muted-foreground" },
  { text: "  provisioning payment gateway [ok]", delay: 1.0, cls: "text-muted-foreground" },
  { text: "  wiring logistics tracking [ok]", delay: 1.4, cls: "text-muted-foreground" },
  { text: "  optimizing ad pipeline [ok]", delay: 1.8, cls: "text-muted-foreground" },
  { text: "deploy complete in 4.2s", delay: 2.2, cls: "text-primary" },
];

function Engineering() {
  return (
    <section
      id="engineering"
      className={`relative bg-primary text-primary-foreground py-28 px-6 ${DOT_GRID}`}
    >
      <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-16 items-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <p className="font-mono text-sm mb-4 opacity-70">// ENGINEERING DEPTH</p>
          <h2 className="text-3xl md:text-5xl font-bold tracking-tight mb-6">
            We write the code. Then we hand you the keys.
          </h2>
          <p className="text-lg opacity-80 leading-relaxed mb-10">
            Every system is built to be measured, owned, and operated by you.
            Performance budgets, uptime targets, and a clean transfer of the
            entire codebase are part of the contract — not an upsell.
          </p>
          <div className="grid grid-cols-3 gap-6">
            {METRICS.map((m) => (
              <div key={m.label}>
                <div className="font-mono text-2xl md:text-3xl font-bold">
                  {m.value}
                </div>
                <div className="text-xs opacity-70 mt-1">{m.label}</div>
              </div>
            ))}
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="bg-background text-foreground rounded-none border border-border shadow-2xl"
        >
          <div className="flex items-center gap-2 px-4 py-3 border-b border-border">
            <span className="w-3 h-3 rounded-full bg-foreground/20" />
            <span className="w-3 h-3 rounded-full bg-foreground/20" />
            <span className="w-3 h-3 rounded-full bg-foreground/20" />
            <span className="ml-3 font-mono text-xs text-muted-foreground">
              sys@synab: ~
            </span>
          </div>
          <div className="p-5 font-mono text-sm space-y-2 min-h-[16rem]">
            {TERMINAL_LINES.map((line, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ delay: line.delay, duration: 0.3 }}
                className={line.cls}
              >
                {line.text}
              </motion.div>
            ))}
            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 2.4, duration: 0.3 }}
              className="text-foreground"
            >
              {"$ "}
              <span className="animate-pulse">{"█"}</span>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

/* -------------------------------------------------------------------------- */
/* Execution Protocol                                                          */
/* -------------------------------------------------------------------------- */
const STEPS = [
  { n: "01", title: "Scope", body: "We map your commerce flows and define the architecture." },
  { n: "02", title: "Build", body: "We engineer storefront, app, payments, and logistics in parallel." },
  { n: "03", title: "Deploy", body: "We ship to your regions with performance and uptime targets." },
  { n: "04", title: "Transfer", body: "We hand over the full codebase, docs, and operational control." },
];

function Process() {
  return (
    <section className="py-28 px-6">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <p className="font-mono text-primary text-sm mb-4">// HOW WE DEPLOY</p>
          <h2 className="text-3xl md:text-5xl font-bold tracking-tight">
            A four-step execution protocol.
          </h2>
        </motion.div>

        <div className="grid md:grid-cols-4 gap-8 relative">
          {STEPS.map((step, i) => (
            <motion.div
              key={step.n}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="relative text-center md:text-left"
            >
              <div className="font-mono text-primary text-sm mb-4">{step.n}</div>
              <h3 className="text-xl font-semibold mb-2">{step.title}</h3>
              <p className="text-sm text-muted-foreground">{step.body}</p>
              {i !== 3 && (
                <div className="hidden md:block absolute top-8 -right-4 w-8 h-[1px] bg-border" />
              )}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* -------------------------------------------------------------------------- */
/* CTA / Contact                                                               */
/* -------------------------------------------------------------------------- */
function Contact() {
  return (
    <section id="contact" className="py-28 px-6">
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
        className="max-w-3xl mx-auto border border-border bg-card text-center p-12 md:p-16"
        style={{ borderRadius: "var(--radius)" }}
      >
        <p className="font-mono text-primary text-sm mb-4">// READY TO SHIP</p>
        <h2 className="text-3xl md:text-5xl font-bold tracking-tight mb-6">
          Let's architect your commerce backbone.
        </h2>
        <p className="text-muted-foreground text-lg mb-10 max-w-xl mx-auto">
          Tell us what you're selling and where. We'll come back with an
          engineering plan, not a sales pitch.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Button asChild size="lg">
            <a href="mailto:hello@synab.io">
              INITIATE_CONTACT <ArrowUpRight />
            </a>
          </Button>
          <Button asChild size="lg" variant="outline">
            <a href="#services">Review_Services</a>
          </Button>
        </div>
      </motion.div>
    </section>
  );
}

/* -------------------------------------------------------------------------- */
/* Footer                                                                      */
/* -------------------------------------------------------------------------- */
function Footer() {
  return (
    <footer className="border-t border-border py-12 px-6 font-mono text-sm">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="flex items-center gap-2.5 font-bold">
          <Logo className="h-6 w-auto text-primary" />
          <span>SYNAB LLC</span>
        </div>
        <div className="flex flex-wrap items-center justify-center gap-6 text-muted-foreground">
          {NAV_LINKS.map((l) => (
            <a key={l.href} href={l.href} className="hover:text-primary transition-colors">
              {l.label}
            </a>
          ))}
        </div>
        <div className="text-muted-foreground text-xs">
          {`© ${new Date().getFullYear()} SYNAB LLC // ALL_SYSTEMS_OPERATIONAL`}
        </div>
      </div>
    </footer>
  );
}

/* -------------------------------------------------------------------------- */
/* Page                                                                        */
/* -------------------------------------------------------------------------- */
export default function Home() {
  // Belt-and-suspenders dark enforcement on this route.
  useEffect(() => {
    document.documentElement.classList.add("dark");
  }, []);

  return (
    <div className="text-foreground min-h-screen">
      <Navbar />
      <Hero />
      <Infrastructure />
      <Services />
      <Engineering />
      <Process />
      <Contact />
      <Footer />
    </div>
  );
}
