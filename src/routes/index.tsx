import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import {
  Phone, Mail, MapPin, Menu, X, Star, Check, ArrowRight, MessageCircle,
  Music, Palette, BookOpen, Sun, Heart, Shield, GraduationCap, Users,
  Sparkles, Bus, Calendar, ChevronDown, Facebook, Instagram, Youtube,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { toast } from "sonner";
import { Toaster } from "@/components/ui/sonner";

import hero from "@/assets/hero.jpg";
import facPlay from "@/assets/facility-play.jpg";
import facActivity from "@/assets/facility-activity.jpg";
import facLibrary from "@/assets/facility-library.jpg";
import facClassroom from "@/assets/facility-classroom.jpg";
import facOutdoor from "@/assets/facility-outdoor.jpg";
import facTransport from "@/assets/facility-transport.jpg";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Sample Site - Where Learning Begins with Joy" },
      { name: "description", content: "A premium kindergarten for Nursery, LKG and UKG. Play-based learning, qualified teachers, safe smart campus. Schedule a visit or enroll today." },
      { property: "og:title", content: "Sample Site" },
      { property: "og:description", content: "Where Learning Begins with Joy and Creativity." },
      { property: "og:url", content: "/" },
    ],
    links: [{ rel: "canonical", href: "/" }],
    scripts: [{
      type: "application/ld+json",
      children: JSON.stringify({
        "@context": "https://schema.org",
        "@type": "School",
        name: "Sample Site",
        description: "Premium kindergarten offering Nursery, LKG and UKG programs with play-based learning.",
        url: "/",
      }),
    }],
  }),
  component: Home,
});

const NAV = [
  { label: "About", href: "#about" },
  { label: "Programs", href: "#programs" },
  { label: "Facilities", href: "#facilities" },
  { label: "Activities", href: "#activities" },
  { label: "Admissions", href: "#admissions" },
  { label: "Contact", href: "#contact" },
];

function Home() {
  const [open, setOpen] = useState(false);

  return (
    <div className="relative overflow-x-hidden bg-background text-foreground">
      <Toaster richColors position="top-center" />
      <Nav open={open} setOpen={setOpen} />
      <Hero />
      <About />
      <Programs />
      <WhyUs />
      <Facilities />
      <Activities />
      <Testimonials />
      <Admissions />
      <FAQ />
      <Contact />
      <Footer />
      <WhatsApp />
    </div>
  );
}

/* ---------- NAV ---------- */
function Nav({ open, setOpen }: { open: boolean; setOpen: (v: boolean) => void }) {
  return (
    <header className="sticky top-0 z-50 backdrop-blur-md bg-background/80 border-b border-border/60">
      <div className="mx-auto max-w-7xl px-5 lg:px-8 h-16 md:h-20 flex items-center justify-between gap-4">
        <a href="#top" className="flex items-center gap-2 min-w-0">
          <span className="grid h-10 w-10 shrink-0 place-items-center rounded-2xl bg-primary text-primary-foreground font-display text-lg shadow-soft">
            S
          </span>
          <span className="font-display font-bold text-base sm:text-lg truncate">
            Sample Site
          </span>
        </a>
        <nav className="hidden lg:flex items-center gap-7 text-sm font-semibold">
          {NAV.map((n) => (
            <a key={n.href} href={n.href} className="text-foreground/70 hover:text-primary transition-colors">
              {n.label}
            </a>
          ))}
        </nav>
        <div className="hidden lg:flex items-center gap-3">
          <Button asChild variant="outline" className="rounded-full border-2">
            <a href="#contact">Schedule Visit</a>
          </Button>
          <Button asChild className="rounded-full bg-coral text-coral-foreground hover:bg-coral/90 shadow-pop">
            <a href="#admissions">Enroll Now</a>
          </Button>
        </div>
        <button
          className="lg:hidden grid h-10 w-10 place-items-center rounded-xl border border-border"
          onClick={() => setOpen(!open)}
          aria-label="Toggle menu"
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>
      {open && (
        <div className="lg:hidden border-t border-border bg-background animate-fade-in">
          <div className="px-5 py-4 flex flex-col gap-1">
            {NAV.map((n) => (
              <a
                key={n.href}
                href={n.href}
                onClick={() => setOpen(false)}
                className="px-3 py-3 rounded-xl hover:bg-secondary font-semibold"
              >
                {n.label}
              </a>
            ))}
            <div className="flex gap-2 pt-3">
              <Button asChild variant="outline" className="flex-1 rounded-full">
                <a href="#contact" onClick={() => setOpen(false)}>Visit</a>
              </Button>
              <Button asChild className="flex-1 rounded-full bg-coral text-coral-foreground hover:bg-coral/90">
                <a href="#admissions" onClick={() => setOpen(false)}>Enroll</a>
              </Button>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}

/* ---------- HERO ---------- */
function Hero() {
  return (
    <section id="top" className="relative section-pad pt-12 md:pt-20">
      <div className="blob bg-sky h-72 w-72 -top-10 -left-20" />
      <div className="blob bg-sunny h-80 w-80 top-40 -right-20" />
      <div className="blob bg-leaf h-72 w-72 bottom-0 left-1/3" />

      <div className="relative mx-auto max-w-7xl px-5 lg:px-8 grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
        <div className="animate-fade-in">
          <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-secondary text-secondary-foreground text-sm font-semibold">
            <Sparkles className="h-4 w-4" /> Admissions Open 2025-26
          </span>
          <h1 className="mt-5 text-4xl sm:text-5xl lg:text-6xl font-bold leading-[1.05]">
            Where Learning Begins with{" "}
            <span className="text-primary">Joy</span> &amp;{" "}
            <span className="text-coral">Creativity</span>
          </h1>
          <p className="mt-5 text-lg text-muted-foreground max-w-xl">
            Sample Site nurtures curious little minds through music,
            stories and play — a safe, smart, and joyful place to grow.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Button asChild size="lg" className="rounded-full h-12 px-7 bg-coral text-coral-foreground hover:bg-coral/90 shadow-pop">
              <a href="#admissions">Enroll Now <ArrowRight className="ml-1 h-4 w-4" /></a>
            </Button>
            <Button asChild size="lg" variant="outline" className="rounded-full h-12 px-7 border-2">
              <a href="#contact"><Calendar className="mr-2 h-4 w-4" /> Schedule a Visit</a>
            </Button>
          </div>
          <div className="mt-10 grid grid-cols-3 gap-4 max-w-md">
            {[
              { n: "15+", l: "Years of Joy" },
              { n: "1200+", l: "Happy Kids" },
              { n: "30+", l: "Loving Teachers" },
            ].map((s) => (
              <div key={s.l} className="text-center">
                <div className="font-display font-bold text-2xl sm:text-3xl text-primary">{s.n}</div>
                <div className="text-xs sm:text-sm text-muted-foreground mt-1">{s.l}</div>
              </div>
            ))}
          </div>
        </div>

        <div className="relative animate-fade-in">
          <div className="absolute -inset-4 rounded-[2.5rem] bg-gradient-to-br from-sky via-sunny to-leaf opacity-40 blur-2xl" />
          <div className="relative rounded-[2rem] overflow-hidden border-4 border-white shadow-soft">
            <img src={hero} alt="Happy kindergarten children playing" width={1536} height={1024} className="w-full h-auto" />
          </div>
          <div className="absolute -bottom-5 -left-5 bg-card rounded-2xl shadow-soft p-4 flex items-center gap-3 border border-border">
            <div className="grid h-10 w-10 place-items-center rounded-xl bg-leaf"><Shield className="h-5 w-5" /></div>
            <div>
              <div className="font-bold text-sm">100% Safe Campus</div>
              <div className="text-xs text-muted-foreground">CCTV &amp; trained staff</div>
            </div>
          </div>
          <div className="absolute -top-5 -right-5 bg-card rounded-2xl shadow-soft p-4 flex items-center gap-3 border border-border">
            <div className="flex -space-x-2">
              {[1,2,3].map(i => <div key={i} className="h-8 w-8 rounded-full border-2 border-white bg-gradient-to-br from-sky to-coral" />)}
            </div>
            <div>
              <div className="flex text-coral"><Star className="h-3 w-3 fill-current" /><Star className="h-3 w-3 fill-current" /><Star className="h-3 w-3 fill-current" /><Star className="h-3 w-3 fill-current" /><Star className="h-3 w-3 fill-current" /></div>
              <div className="text-xs text-muted-foreground">Loved by parents</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---------- ABOUT ---------- */
function About() {
  return (
    <section id="about" className="section-pad bg-secondary/40">
      <div className="mx-auto max-w-7xl px-5 lg:px-8 grid lg:grid-cols-2 gap-12 items-center">
        <div>
          <SectionEyebrow>About Us</SectionEyebrow>
          <h2 className="mt-3 text-3xl sm:text-4xl lg:text-5xl font-bold">A joyful start for every little learner.</h2>
          <p className="mt-5 text-muted-foreground text-lg leading-relaxed">
            At Sample Site, we believe early childhood should be filled with wonder.
            Our warm, modern campus blends play, music and structured learning so every
            child grows confident, curious and kind.
          </p>
          <div className="mt-8 grid sm:grid-cols-2 gap-5">
            <Pill icon={<Heart className="h-5 w-5" />} title="Our Mission" text="Nurture confident, kind and creative children." />
            <Pill icon={<Sun className="h-5 w-5" />} title="Our Vision" text="Make every morning at school feel like joy." />
          </div>
        </div>
        <div className="grid grid-cols-2 gap-4">
          {[
            { c: "bg-sky", t: "Play-based" },
            { c: "bg-sunny", t: "Music & rhyme" },
            { c: "bg-leaf", t: "Smart classrooms" },
            { c: "bg-coral/80", t: "Safe campus" },
          ].map((b, i) => (
            <div key={b.t} className={`rounded-3xl p-6 ${b.c} ${i % 2 ? "mt-8" : ""}`}>
              <div className="h-10 w-10 rounded-2xl bg-white/70 grid place-items-center mb-4">
                <Sparkles className="h-5 w-5" />
              </div>
              <div className="font-display font-bold text-xl">{b.t}</div>
              <p className="text-sm mt-2 opacity-80">Crafted for ages 2 to 6 with love and care.</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------- PROGRAMS ---------- */
function Programs() {
  const items = [
    { name: "Nursery", age: "2 – 3 yrs", color: "bg-sky", desc: "Sensory play, songs and gentle routines that build comfort and confidence." },
    { name: "LKG", age: "3 – 4 yrs", color: "bg-sunny", desc: "Phonics, numbers and creative expression through stories and activities." },
    { name: "UKG", age: "4 – 6 yrs", color: "bg-leaf", desc: "Reading, writing and early math with hands-on, theme-based learning." },
  ];
  return (
    <section id="programs" className="section-pad">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <div className="max-w-2xl">
          <SectionEyebrow>Programs &amp; Curriculum</SectionEyebrow>
          <h2 className="mt-3 text-3xl sm:text-4xl lg:text-5xl font-bold">Designed for every stage of growing up.</h2>
          <p className="mt-4 text-muted-foreground text-lg">Activity-based learning blended with music, storytelling, arts and creativity.</p>
        </div>
        <div className="mt-12 grid md:grid-cols-3 gap-6">
          {items.map((p) => (
            <div key={p.name} className="group rounded-3xl bg-card border border-border p-7 hover:shadow-soft transition-all hover:-translate-y-1">
              <div className={`h-14 w-14 rounded-2xl ${p.color} grid place-items-center mb-5 group-hover:scale-110 transition-transform`}>
                <GraduationCap className="h-7 w-7" />
              </div>
              <div className="flex items-baseline justify-between">
                <h3 className="font-display font-bold text-2xl">{p.name}</h3>
                <span className="text-sm font-semibold text-muted-foreground">{p.age}</span>
              </div>
              <p className="mt-3 text-muted-foreground">{p.desc}</p>
              <a href="#admissions" className="mt-5 inline-flex items-center gap-1 text-primary font-semibold text-sm">
                Learn more <ArrowRight className="h-4 w-4" />
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------- WHY US ---------- */
function WhyUs() {
  const items = [
    { i: GraduationCap, t: "Qualified Teachers", d: "Trained, vetted and full of warmth." },
    { i: Shield, t: "Safe Campus", d: "CCTV, secure entry and child-first design." },
    { i: Sparkles, t: "Smart Classrooms", d: "Interactive boards and modern tools." },
    { i: Heart, t: "Play-based Learning", d: "Joy is the best teacher." },
    { i: Users, t: "Individual Attention", d: "Small class sizes, big care." },
    { i: MessageCircle, t: "Parent Updates", d: "Daily updates via our app." },
  ];
  return (
    <section className="section-pad bg-gradient-to-b from-sky/20 via-background to-sunny/20">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <div className="text-center max-w-2xl mx-auto">
          <SectionEyebrow>Why Choose Us</SectionEyebrow>
          <h2 className="mt-3 text-3xl sm:text-4xl lg:text-5xl font-bold">A school parents truly trust.</h2>
        </div>
        <div className="mt-12 grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {items.map(({ i: Icon, t, d }) => (
            <div key={t} className="rounded-3xl bg-card p-6 border border-border flex gap-4 hover:shadow-soft transition-shadow">
              <div className="h-12 w-12 shrink-0 rounded-2xl bg-primary/10 text-primary grid place-items-center">
                <Icon className="h-6 w-6" />
              </div>
              <div className="min-w-0">
                <h3 className="font-display font-bold text-lg">{t}</h3>
                <p className="text-sm text-muted-foreground mt-1">{d}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------- FACILITIES ---------- */
function Facilities() {
  const items = [
    { img: facPlay, t: "Play Area" },
    { img: facActivity, t: "Activity Room" },
    { img: facClassroom, t: "Smart Classroom" },
    { img: facLibrary, t: "Library" },
    { img: facOutdoor, t: "Outdoor Play" },
    { img: facTransport, t: "Transport" },
  ];
  return (
    <section id="facilities" className="section-pad">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div className="max-w-2xl">
            <SectionEyebrow>Our Facilities</SectionEyebrow>
            <h2 className="mt-3 text-3xl sm:text-4xl lg:text-5xl font-bold">Spaces built for curiosity.</h2>
          </div>
          <p className="text-muted-foreground max-w-md">A modern campus thoughtfully designed for safety, comfort and discovery.</p>
        </div>
        <div className="mt-12 grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {items.map((f, idx) => (
            <figure key={f.t} className={`group relative overflow-hidden rounded-3xl border border-border shadow-soft ${idx === 0 ? "sm:col-span-2 lg:col-span-2 lg:row-span-2" : ""}`}>
              <img
                src={f.img}
                alt={f.t}
                loading="lazy"
                width={800}
                height={600}
                className="w-full h-full object-cover aspect-[4/3] group-hover:scale-105 transition-transform duration-500"
              />
              <figcaption className="absolute inset-x-0 bottom-0 p-5 bg-gradient-to-t from-black/70 to-transparent">
                <div className="font-display font-bold text-white text-xl">{f.t}</div>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------- ACTIVITIES ---------- */
function Activities() {
  const items = [
    { i: Music, t: "Music & Rhyme", c: "bg-sky" },
    { i: Palette, t: "Art & Craft", c: "bg-sunny" },
    { i: Sun, t: "Outdoor Play", c: "bg-leaf" },
    { i: BookOpen, t: "Storytelling", c: "bg-coral/80" },
    { i: Sparkles, t: "Dance & Movement", c: "bg-sky" },
    { i: GraduationCap, t: "Educational Games", c: "bg-sunny" },
  ];
  return (
    <section id="activities" className="section-pad bg-secondary/40">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <div className="text-center max-w-2xl mx-auto">
          <SectionEyebrow>Daily Activities</SectionEyebrow>
          <h2 className="mt-3 text-3xl sm:text-4xl lg:text-5xl font-bold">A day full of little adventures.</h2>
        </div>
        <div className="mt-12 grid grid-cols-2 md:grid-cols-3 gap-5">
          {items.map(({ i: Icon, t, c }) => (
            <div key={t} className="rounded-3xl p-6 bg-card border border-border text-center hover:-translate-y-1 transition-transform">
              <div className={`mx-auto h-14 w-14 rounded-2xl ${c} grid place-items-center mb-4`}>
                <Icon className="h-7 w-7" />
              </div>
              <div className="font-display font-bold">{t}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------- TESTIMONIALS ---------- */
function Testimonials() {
  const items = [
    { n: "Priya Sharma", r: "Parent of Aarav (LKG)", t: "My son runs into school every morning. The teachers are warm and the updates we get make us feel involved." },
    { n: "Rahul Mehta", r: "Parent of Ira (UKG)", t: "Ira blossomed here — from shy toddler to confident little reader. The play-based approach truly works." },
    { n: "Anita Verma", r: "Parent of Vivaan (Nursery)", t: "Safe, joyful and modern. The campus feels like a second home for our child." },
  ];
  return (
    <section className="section-pad">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <div className="text-center max-w-2xl mx-auto">
          <SectionEyebrow>Parent Stories</SectionEyebrow>
          <h2 className="mt-3 text-3xl sm:text-4xl lg:text-5xl font-bold">Loved by little ones &amp; their families.</h2>
        </div>
        <div className="mt-12 grid md:grid-cols-3 gap-6">
          {items.map((tm) => (
            <div key={tm.n} className="rounded-3xl bg-card border border-border p-7 shadow-soft">
              <div className="flex text-coral mb-4">
                {[...Array(5)].map((_, i) => <Star key={i} className="h-4 w-4 fill-current" />)}
              </div>
              <p className="text-foreground/90 leading-relaxed">"{tm.t}"</p>
              <div className="mt-6 flex items-center gap-3">
                <div className="h-11 w-11 rounded-full bg-gradient-to-br from-sky to-coral" />
                <div className="min-w-0">
                  <div className="font-bold truncate">{tm.n}</div>
                  <div className="text-sm text-muted-foreground truncate">{tm.r}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------- ADMISSIONS ---------- */
function Admissions() {
  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    toast.success("Thanks! We'll be in touch within 24 hours.");
    form.reset();
  }
  return (
    <section id="admissions" className="section-pad bg-gradient-to-br from-sky/30 via-sunny/20 to-leaf/30">
      <div className="mx-auto max-w-7xl px-5 lg:px-8 grid lg:grid-cols-2 gap-12">
        <div>
          <SectionEyebrow>Admissions Open</SectionEyebrow>
          <h2 className="mt-3 text-3xl sm:text-4xl lg:text-5xl font-bold">Three simple steps to join us.</h2>
          <p className="mt-4 text-muted-foreground text-lg">Open for the 2025-26 academic year. Limited seats per class to ensure personal attention.</p>
          <ol className="mt-8 space-y-5">
            {[
              { t: "Inquire Online", d: "Fill the form and we'll share the details." },
              { t: "Campus Visit", d: "Tour our facilities and meet our teachers." },
              { t: "Submit Documents", d: "Birth certificate, photos and address proof." },
            ].map((s, i) => (
              <li key={s.t} className="flex gap-4">
                <div className="h-10 w-10 shrink-0 rounded-2xl bg-primary text-primary-foreground grid place-items-center font-bold">{i+1}</div>
                <div>
                  <div className="font-display font-bold text-lg">{s.t}</div>
                  <div className="text-muted-foreground text-sm">{s.d}</div>
                </div>
              </li>
            ))}
          </ol>
          <div className="mt-8 rounded-2xl bg-card p-5 border border-border">
            <div className="font-bold mb-2">Eligibility</div>
            <ul className="space-y-1.5 text-sm text-muted-foreground">
              <li className="flex gap-2"><Check className="h-4 w-4 text-leaf mt-0.5 shrink-0" /> Nursery: 2 – 3 years</li>
              <li className="flex gap-2"><Check className="h-4 w-4 text-leaf mt-0.5 shrink-0" /> LKG: 3 – 4 years</li>
              <li className="flex gap-2"><Check className="h-4 w-4 text-leaf mt-0.5 shrink-0" /> UKG: 4 – 6 years</li>
            </ul>
          </div>
        </div>
        <form onSubmit={handleSubmit} className="rounded-3xl bg-card border border-border p-7 shadow-soft self-start">
          <h3 className="font-display font-bold text-2xl">Admission Inquiry</h3>
          <p className="text-sm text-muted-foreground mt-1">We'll respond within 24 hours.</p>
          <div className="mt-6 grid gap-4">
            <Field label="Parent's Name"><Input required placeholder="Your name" /></Field>
            <Field label="Child's Name"><Input required placeholder="Child's full name" /></Field>
            <div className="grid grid-cols-2 gap-4">
              <Field label="Phone"><Input required type="tel" placeholder="+91" /></Field>
              <Field label="Email"><Input required type="email" placeholder="you@email.com" /></Field>
            </div>
            <Field label="Applying for">
              <select required className="h-10 rounded-md border border-input bg-background px-3 text-sm">
                <option value="">Select program</option>
                <option>Nursery</option><option>LKG</option><option>UKG</option>
              </select>
            </Field>
            <Field label="Message (optional)"><Textarea rows={3} placeholder="Tell us about your child" /></Field>
            <Button type="submit" size="lg" className="rounded-full bg-coral text-coral-foreground hover:bg-coral/90 shadow-pop">
              Apply Now <ArrowRight className="ml-1 h-4 w-4" />
            </Button>
          </div>
        </form>
      </div>
    </section>
  );
}

/* ---------- FAQ ---------- */
function FAQ() {
  const items = [
    { q: "What are the school timings?", a: "Nursery: 9:00 AM – 12:00 PM. LKG & UKG: 9:00 AM – 1:30 PM, Monday to Friday." },
    { q: "What is the fee structure?", a: "Fees vary by program. Please contact admissions for the latest fee brochure and payment options." },
    { q: "Do you provide transportation?", a: "Yes, GPS-enabled buses with trained attendants cover most areas across the city." },
    { q: "How do you ensure child safety?", a: "Secure entry, CCTV across the campus, trained staff and strict pickup protocols keep your child safe." },
    { q: "What curriculum do you follow?", a: "An activity-based, play-led curriculum aligned with NEP guidelines, blended with music, art and storytelling." },
  ];
  return (
    <section className="section-pad">
      <div className="mx-auto max-w-3xl px-5 lg:px-8">
        <div className="text-center">
          <SectionEyebrow>FAQ</SectionEyebrow>
          <h2 className="mt-3 text-3xl sm:text-4xl lg:text-5xl font-bold">Questions parents often ask.</h2>
        </div>
        <Accordion type="single" collapsible className="mt-10">
          {items.map((f, i) => (
            <AccordionItem key={i} value={`i-${i}`} className="border-b border-border">
              <AccordionTrigger className="text-left font-display font-semibold text-lg hover:no-underline py-5">
                {f.q}
              </AccordionTrigger>
              <AccordionContent className="text-muted-foreground text-base pb-5">{f.a}</AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </section>
  );
}

/* ---------- CONTACT ---------- */
function Contact() {
  function handle(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    (e.currentTarget as HTMLFormElement).reset();
    toast.success("Message sent! We'll reply soon.");
  }
  return (
    <section id="contact" className="section-pad bg-secondary/40">
      <div className="mx-auto max-w-7xl px-5 lg:px-8 grid lg:grid-cols-2 gap-10">
        <div>
          <SectionEyebrow>Get in Touch</SectionEyebrow>
          <h2 className="mt-3 text-3xl sm:text-4xl lg:text-5xl font-bold">Come say hello.</h2>
          <p className="mt-4 text-muted-foreground text-lg">We'd love to show you around. Book a campus visit or drop us a message.</p>
          <div className="mt-8 space-y-4">
            <ContactRow icon={<Phone className="h-5 w-5" />} label="Call" value="+91 98765 43210" />
            <ContactRow icon={<Mail className="h-5 w-5" />} label="Email" value="hello@samplesite.school" />
            <ContactRow icon={<MapPin className="h-5 w-5" />} label="Visit" value="12 Sunshine Lane, Bengaluru 560001" />
          </div>
          <div className="mt-6 rounded-3xl overflow-hidden border border-border shadow-soft aspect-[16/9]">
            <iframe
              title="School location"
              src="https://www.google.com/maps?q=Bengaluru&output=embed"
              className="w-full h-full"
              loading="lazy"
            />
          </div>
        </div>
        <form onSubmit={handle} className="rounded-3xl bg-card border border-border p-7 shadow-soft self-start">
          <h3 className="font-display font-bold text-2xl">Send a Message</h3>
          <div className="mt-6 grid gap-4">
            <Field label="Name"><Input required placeholder="Your name" /></Field>
            <Field label="Email"><Input required type="email" placeholder="you@email.com" /></Field>
            <Field label="Subject"><Input placeholder="How can we help?" /></Field>
            <Field label="Message"><Textarea required rows={4} placeholder="Your message" /></Field>
            <Button type="submit" size="lg" className="rounded-full">Send Message</Button>
          </div>
        </form>
      </div>
    </section>
  );
}

/* ---------- FOOTER ---------- */
function Footer() {
  function subscribe(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    (e.currentTarget as HTMLFormElement).reset();
    toast.success("Subscribed! Welcome to our newsletter.");
  }
  return (
    <footer className="bg-foreground text-background pt-16 pb-8">
      <div className="mx-auto max-w-7xl px-5 lg:px-8 grid md:grid-cols-2 lg:grid-cols-4 gap-10">
        <div>
          <div className="flex items-center gap-2">
            <span className="grid h-10 w-10 place-items-center rounded-2xl bg-primary text-primary-foreground font-display text-lg">S</span>
            <span className="font-display font-bold text-lg">Sample Site</span>
          </div>
          <p className="mt-4 text-sm text-background/70">Where learning begins with joy and creativity.</p>
          <div className="mt-5 flex gap-3">
            {[Facebook, Instagram, Youtube].map((Icon, i) => (
              <a key={i} href="#" className="h-10 w-10 grid place-items-center rounded-full bg-background/10 hover:bg-primary transition-colors">
                <Icon className="h-4 w-4" />
              </a>
            ))}
          </div>
        </div>
        <div>
          <h4 className="font-display font-bold mb-4">Quick Links</h4>
          <ul className="space-y-2 text-sm text-background/70">
            {NAV.map(n => <li key={n.href}><a href={n.href} className="hover:text-background">{n.label}</a></li>)}
          </ul>
        </div>
        <div>
          <h4 className="font-display font-bold mb-4">Contact</h4>
          <ul className="space-y-2 text-sm text-background/70">
            <li>+91 98765 43210</li>
            <li>hello@samplesite.school</li>
            <li>12 Sunshine Lane,<br/>Bengaluru 560001</li>
          </ul>
        </div>
        <div>
          <h4 className="font-display font-bold mb-4">Newsletter</h4>
          <p className="text-sm text-background/70 mb-3">Monthly tips for happy parenting.</p>
          <form onSubmit={subscribe} className="flex gap-2">
            <Input required type="email" placeholder="Your email" className="bg-background/10 border-background/20 text-background placeholder:text-background/50" />
            <Button type="submit" className="rounded-full bg-coral text-coral-foreground hover:bg-coral/90 shrink-0">Join</Button>
          </form>
        </div>
      </div>
      <div className="mx-auto max-w-7xl px-5 lg:px-8 mt-12 pt-6 border-t border-background/10 text-xs text-background/60 flex flex-wrap justify-between gap-2">
        <span>© {new Date().getFullYear()} Sample Site. All rights reserved.</span>
        <span>Crafted with <Heart className="inline h-3 w-3 text-coral" /> for little learners.</span>
      </div>
    </footer>
  );
}

/* ---------- WHATSAPP ---------- */
function WhatsApp() {
  return (
    <a
      href="https://wa.me/919876543210"
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-6 right-6 z-40 h-14 w-14 grid place-items-center rounded-full bg-[#25D366] text-white shadow-pop hover:scale-110 transition-transform"
      aria-label="Chat on WhatsApp"
    >
      <MessageCircle className="h-6 w-6" />
    </a>
  );
}

/* ---------- helpers ---------- */
function SectionEyebrow({ children }: { children: React.ReactNode }) {
  return (
    <span className="inline-flex items-center gap-2 text-sm font-bold uppercase tracking-wider text-primary">
      <span className="h-1.5 w-1.5 rounded-full bg-primary" /> {children}
    </span>
  );
}
function Pill({ icon, title, text }: { icon: React.ReactNode; title: string; text: string }) {
  return (
    <div className="rounded-2xl bg-card border border-border p-5">
      <div className="h-10 w-10 rounded-xl bg-primary/10 text-primary grid place-items-center mb-3">{icon}</div>
      <div className="font-display font-bold">{title}</div>
      <p className="text-sm text-muted-foreground mt-1">{text}</p>
    </div>
  );
}
function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <label className="grid gap-1.5">
      <span className="text-sm font-semibold">{label}</span>
      {children}
    </label>
  );
}
function ContactRow({ icon, label, value }: { icon: React.ReactNode; label: string; value: string }) {
  return (
    <div className="flex items-center gap-4">
      <div className="h-12 w-12 shrink-0 rounded-2xl bg-primary/10 text-primary grid place-items-center">{icon}</div>
      <div className="min-w-0">
        <div className="text-xs uppercase tracking-wider text-muted-foreground font-bold">{label}</div>
        <div className="font-semibold truncate">{value}</div>
      </div>
    </div>
  );
}
