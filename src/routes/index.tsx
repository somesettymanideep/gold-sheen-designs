import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useState, useCallback } from "react";

import {
  ArrowRight,
  Phone,
  CheckCircle2,
  Star,
  Award,
  ShieldCheck,
  Users,
  Sparkles,
  Truck,
  Wrench,
  Quote,
  MapPin,
  Calendar,
  Clock,
  Send,
  Volume2,
  VolumeX,
} from "lucide-react";
import { PageLayout } from "@/components/PageLayout";
import { BrandMarquee } from "@/components/BrandMarquee";
import { DecobondShowcase } from "@/components/DecobondShowcase";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { SITE, CATEGORIES } from "@/lib/site";
import { PLYWOOD_BRAND_LOGOS, HARDWARE_BRAND_LOGOS } from "@/lib/product-data";
import { addSubmission } from "@/lib/submissions";
import { sendEmail } from "@/lib/emailjs";
import heroShowroom from "@/assets/hero-showroom.jpg";
import heroKitchen from "@/assets/hero-kitchen.jpg";
import heroVeneer from "@/assets/hero-veneer.jpg";
import aboutStore from "@/assets/durga-storefront.webp.asset.json";
import whyusVideo from "@/assets/why-choose-us.mp4.asset.json";
import catPlywood from "@/assets/cat-plywood.jpg";
import catLaminates from "@/assets/cat-laminates.jpg";
import catHardware from "@/assets/cat-hardware.jpg";
import catVeneers from "@/assets/cat-veneers.jpg";
import catKitchen from "@/assets/beautiful-kitchen-interior-design.webp.asset.json";
import catDoors from "@/assets/profile-door-category.avif.asset.json";
import ctaBg from "@/assets/cta-bg-1.webp.asset.json";
import t1 from "@/assets/testimonial-1.jpg";
import t2 from "@/assets/testimonial-2.jpg";
import t3 from "@/assets/testimonial-3.jpg";
import t4 from "@/assets/testimonial-4.jpg";
import t5 from "@/assets/testimonial-5.jpg";
import t6 from "@/assets/testimonial-6.jpg";

const CAT_IMG: Record<string, string> = {
  plywood: catPlywood,
  laminates: catLaminates,
  hardware: catHardware,
  veneers: catVeneers,
  kitchen: catKitchen.url,
  doors: catDoors.url,
};

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Best Hardware and Plywood Shop in Vijayawada | Durga Hardware and Plywood" },
      {
        name: "description",
        content:
          "Looking for the best hardware and plywood shop in Vijayawada? Durga Hardware and Plywood offers premium plywood, laminates, veneers, modular kitchens, hardware & profile doors from trusted brands. Visit our Governor Peta showroom.",
      },
      {
        name: "keywords",
        content:
          "best hardware and plywood shop in vijayawada, plywood shop vijayawada, hardware shop vijayawada, laminates, modular kitchens, veneers",
      },
      {
        property: "og:title",
        content: "Best Hardware and Plywood Shop in Vijayawada | Durga Hardware and Plywood",
      },
      {
        property: "og:description",
        content:
          "Vijayawada's best hardware and plywood shop — premium plywood, laminates, veneers, modular kitchens & hardware from trusted brands. Visit our Governor Peta showroom.",
      },
      { property: "og:url", content: "https://durgahardwareandplywood.com/" },
    ],
    links: [
      { rel: "canonical", href: "https://durgahardwareandplywood.com/" },
      { rel: "preload", as: "image", href: heroShowroom, fetchpriority: "high" },
    ],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: FAQS.map((f) => ({
            "@type": "Question",
            name: f.q,
            acceptedAnswer: { "@type": "Answer", text: f.a },
          })),
        }),
      },
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "HardwareStore",
          name: "Bharat gilda",
          image:
            "https://gold-sheen-designs.lovable.app/__l5e/assets-v1/26ca5f6e-1042-4ccb-9e71-475099d84969/durga-logo.png",
          url: "https://durgahardwareandplywood.com/",
          telephone: "9164092272",
          address: {
            "@type": "PostalAddress",
            streetAddress:
              "27/37/11 M.G. ROAD, Gopala Reddy Rd, opposite Manorama Hotel, Governor Peta, Vijayawada, Andhra Pradesh 520002",
            addressLocality: "Vijayawada",
            postalCode: "520002",
            addressCountry: "IN",
          },
          geo: {
            "@type": "GeoCoordinates",
            latitude: 16.511754411982267,
            longitude: 80.62070026290147,
          },
          openingHoursSpecification: [
            "Monday",
            "Tuesday",
            "Wednesday",
            "Thursday",
            "Friday",
            "Saturday",
          ].map((dayOfWeek) => ({
            "@type": "OpeningHoursSpecification",
            dayOfWeek,
            opens: "10:00",
            closes: "21:30",
          })),
        }),
      },
    ],
  }),
  component: HomePage,
});

function WhatsAppIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M.057 24l1.687-6.163a11.867 11.867 0 0 1-1.587-5.946C.16 5.335 5.495 0 12.05 0a11.817 11.817 0 0 1 8.413 3.488 11.824 11.824 0 0 1 3.48 8.414c-.003 6.557-5.338 11.892-11.893 11.892a11.9 11.9 0 0 1-5.688-1.448L.057 24zm6.597-3.807c1.676.995 3.276 1.591 5.392 1.592 5.448 0 9.886-4.434 9.889-9.885.002-5.462-4.415-9.89-9.881-9.892-5.452 0-9.887 4.434-9.889 9.884a9.86 9.86 0 0 0 1.51 5.26l-.999 3.648 3.978-1.207zm11.387-5.464c-.074-.124-.272-.198-.57-.347-.297-.149-1.758-.868-2.031-.967-.272-.099-.47-.149-.669.149-.198.297-.768.967-.941 1.165-.173.198-.347.223-.644.074-.297-.149-1.255-.462-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.297-.347.446-.521.151-.172.2-.296.3-.495.099-.198.05-.372-.025-.521-.075-.148-.669-1.611-.916-2.206-.242-.579-.487-.501-.669-.51l-.57-.01c-.198 0-.52.074-.792.372s-1.04 1.016-1.04 2.479 1.065 2.876 1.213 3.074c.149.198 2.095 3.2 5.076 4.487.709.306 1.263.489 1.694.626.712.226 1.36.194 1.872.118.571-.085 1.758-.719 2.006-1.413.248-.695.248-1.29.173-1.414z" />
    </svg>
  );
}

const slides = [
  {
    img: heroShowroom,
    eyebrow: "Welcome to Durga Hardware and Plywood",
    title: "Premium Hardware & Plywood Solutions",
    sub: "Transform your interiors with high-quality plywood, laminates, veneers, modular kitchens, and hardware accessories.",
  },
  {
    img: heroKitchen,
    eyebrow: "Modular Living",
    title: "Complete Modular Kitchen Solutions",
    sub: "Stylish, durable, and customized kitchen solutions for modern homes.",
  },
  {
    img: heroVeneer,
    eyebrow: "Trusted Quality",
    title: "Trusted Brands. Superior Quality.",
    sub: "Bringing the finest brands and premium materials under one roof.",
  },
];

function Hero() {
  const [i, setI] = useState(0);
  useEffect(() => {
    const t = setInterval(() => setI((p) => (p + 1) % slides.length), 6000);
    return () => clearInterval(t);
  }, []);

  return (
    <section className="relative mt-20 h-[calc(100svh-5rem)] min-h-[560px] w-full overflow-hidden">
      {slides.map((s, idx) => (
        <div
          key={idx}
          className={`absolute inset-0 transition-opacity duration-1000 ${
            idx === i ? "opacity-100" : "opacity-0 pointer-events-none"
          }`}
        >
          <img
            src={s.img}
            alt={s.title}
            loading={idx === 0 ? "eager" : "lazy"}
            fetchPriority={idx === 0 ? "high" : "low"}
            decoding="async"
            className={`h-full w-full object-cover ${idx === i ? "animate-slow-zoom" : ""}`}
          />

          <div className="absolute inset-0" style={{ background: "var(--gradient-overlay)" }} />
        </div>
      ))}

      {/* Floating decorative shapes */}
      <div className="absolute top-1/4 right-[6%] w-32 h-32 rounded-full border border-gold/30 animate-float pointer-events-none hidden lg:block" />
      <div
        className="absolute bottom-1/4 left-[5%] w-20 h-20 rounded-full gradient-gold opacity-20 animate-float pointer-events-none hidden lg:block"
        style={{ animationDelay: "2s" }}
      />

      <div className="relative z-10 mx-auto max-w-7xl h-full px-4 sm:px-6 lg:px-8 flex flex-col justify-center">
        <div key={i} className="max-w-3xl animate-fade-up">
          <span className="eyebrow text-gold">{slides[i].eyebrow}</span>
          <h1 className="sr-only">
            Best Hardware and Plywood Shop in Vijayawada — Durga Hardware and Plywood
          </h1>
          <p className="mt-5 font-display text-4xl sm:text-6xl lg:text-7xl font-bold text-white leading-[1.05]">
            {slides[i].title}
          </p>

          <p className="mt-6 text-lg text-white/80 max-w-xl">{slides[i].sub}</p>
          <div className="mt-10 flex flex-wrap gap-3">
            <Link
              to="/products"
              className="inline-flex items-center gap-2 rounded-full gradient-gold px-7 py-4 text-sm font-semibold text-white shadow-gold hover:scale-105 transition"
            >
              Explore Products <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 rounded-full glass-dark px-7 py-4 text-sm font-semibold text-white hover:bg-white/10 transition"
            >
              Contact Us
            </Link>
          </div>

          <div className="mt-10 flex flex-wrap gap-3">
            <a
              href={SITE.phoneHref}
              className="inline-flex items-center gap-2 text-white/90 text-sm hover:text-gold"
            >
              <span className="grid h-10 w-10 place-items-center rounded-full bg-white/10 border border-white/20">
                <Phone className="h-4 w-4" />
              </span>
              {SITE.phone}
            </a>
            <a
              href={SITE.whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-white/90 text-sm hover:text-gold"
            >
              <span className="grid h-10 w-10 place-items-center rounded-full bg-[#25D366]/20 border border-[#25D366]/40">
                <WhatsAppIcon className="h-4 w-4 text-[#25D366]" />
              </span>
              WhatsApp Us
            </a>
          </div>
        </div>
      </div>

      {/* slide dots */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 flex gap-2">
        {slides.map((_, idx) => (
          <button
            key={idx}
            onClick={() => setI(idx)}
            aria-label={`Slide ${idx + 1}`}
            className={`h-1.5 rounded-full transition-all ${
              idx === i ? "w-10 gradient-gold" : "w-4 bg-white/40"
            }`}
          />
        ))}
      </div>
    </section>
  );
}

function About() {
  const features = [
    "Premium Quality Products",
    "Trusted Brands",
    "Competitive Pricing",
    "Expert Guidance",
  ];
  return (
    <section className="section-pad gradient-warm relative overflow-hidden">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 grid gap-14 lg:grid-cols-2 lg:gap-20 items-center">
        <div className="relative">
          <div className="absolute -top-6 -left-6 w-32 h-32 rounded-2xl gradient-gold opacity-20 hidden md:block" />
          <div className="absolute -bottom-6 -right-6 w-40 h-40 rounded-full border-2 border-gold/30 hidden md:block" />
          <div className="relative overflow-hidden rounded-2xl shadow-elevated">
            <img
              src={aboutStore.url}
              alt="Durga Hardware and Plywood storefront on M.G. Road, Vijayawada"
              loading="lazy"
              className="w-full h-[460px] object-cover hover:scale-105 transition duration-700"
            />
          </div>
          <div className="absolute -bottom-8 left-8 glass-card rounded-2xl px-6 py-4 shadow-soft hidden sm:flex items-center gap-3">
            <Award className="h-8 w-8 text-gold" />
            <div>
              <div className="text-2xl font-bold text-charcoal">10+</div>
              <div className="text-xs uppercase tracking-widest text-muted-foreground">
                Years of Trust
              </div>
            </div>
          </div>
        </div>

        <div>
          <span className="eyebrow">About Us</span>
          <h2 className="mt-4 font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-charcoal">
            Crafting Premium Interiors with{" "}
            <span className="text-gradient-gold">Quality You Can Trust</span>
          </h2>
          <p className="mt-6 text-base text-muted-foreground leading-relaxed">
            Durga Hardware and Plywood is Vijayawada's premium destination for plywood, laminates,
            veneers, modular kitchens, hardware accessories and profile doors. We partner with
            India's most trusted brands to bring world-class materials under one roof — backed by
            expert guidance and honest pricing.
          </p>
          <ul className="mt-8 grid sm:grid-cols-2 gap-4">
            {features.map((f) => (
              <li key={f} className="flex items-center gap-3 text-sm font-medium text-charcoal">
                <CheckCircle2 className="h-5 w-5 text-gold shrink-0" />
                {f}
              </li>
            ))}
          </ul>
          <Link
            to="/about"
            className="mt-10 inline-flex items-center gap-2 rounded-full bg-charcoal px-7 py-4 text-sm font-semibold text-white hover:gradient-gold transition"
          >
            Read More <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}

function Categories() {
  return (
    <section className="section-pad bg-background">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mx-auto text-center">
          <span className="eyebrow">Our Range</span>
          <h2 className="mt-4 font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-charcoal">
            Product <span className="text-gradient-gold">Categories</span>
          </h2>
          <p className="mt-5 text-muted-foreground">
            Everything you need for premium interiors — sourced from India's most trusted brands.
          </p>
        </div>

        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {CATEGORIES.map((c, idx) => (
            <Link
              key={c.slug}
              to="/products/$slug"
              params={{ slug: c.slug }}
              className="group relative overflow-hidden rounded-2xl bg-charcoal shadow-soft hover:shadow-elevated transition-all duration-500"
              style={{ animationDelay: `${idx * 60}ms` }}
            >
              <div className="aspect-[4/5] overflow-hidden">
                <img
                  src={CAT_IMG[c.img]}
                  alt={c.title}
                  loading="lazy"
                  className="h-full w-full object-cover opacity-90 group-hover:scale-110 group-hover:opacity-100 transition duration-700"
                />
              </div>
              <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/30 to-transparent" />
              <div className="absolute inset-x-0 bottom-0 p-6">
                <h3 className="font-display text-2xl font-bold text-white">{c.title}</h3>
                <p className="mt-2 text-sm text-white/75 line-clamp-2">{c.blurb}</p>
                <span className="mt-4 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-gold opacity-0 group-hover:opacity-100 translate-y-2 group-hover:translate-y-0 transition">
                  Learn More <ArrowRight className="h-3 w-3" />
                </span>
              </div>
              <div className="absolute top-4 right-4 grid h-10 w-10 place-items-center rounded-full glass-dark text-gold opacity-0 group-hover:opacity-100 transition">
                <ArrowRight className="h-4 w-4" />
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

function VideoPlayer() {
  const [muted, setMuted] = useState(true);
  return (
    <div className="relative w-full aspect-[9/16]">
      <video
        src={whyusVideo.url}
        autoPlay
        muted={muted}
        loop
        playsInline
        className="h-full w-full object-cover"
        aria-label="Premium interior solutions showcase"
      />
      <button
        type="button"
        onClick={() => setMuted((m) => !m)}
        className="absolute bottom-4 right-4 z-10 grid h-10 w-10 place-items-center rounded-full glass-dark text-white hover:bg-white/20 transition"
        aria-label={muted ? "Unmute video" : "Mute video"}
      >
        {muted ? <VolumeX className="h-5 w-5" /> : <Volume2 className="h-5 w-5" />}
      </button>
    </div>
  );
}

function WhyUs() {
  const items = [
    {
      icon: Award,
      prefix: "100%",
      title: " Premium Quality",
      desc: "Every sheet and fitting checked before it leaves the store",
    },
    {
      icon: ShieldCheck,
      prefix: "Verified",
      title: " Genuine",
      desc: "Authorised dealer stock only — no duplicates, ever",
    },
    {
      icon: Sparkles,
      prefix: "500+",
      title: " SKUs in Stock",
      desc: "From hinges to laminates — find it on one visit",
    },
    {
      icon: Star,
      prefix: "100+",
      title: " Trusted Brands",
      desc: "Shapes, Virgo and other names contractors ask for",
    },
    {
      icon: Truck,
      prefix: "Best Rates",
      title: " in Town",
      desc: "Bulk pricing for builders, fair pricing for everyone else",
    },
    {
      icon: Wrench,
      prefix: "10+ Yrs",
      title: " Expert Support",
      desc: "Honest advice on what actually suits your build",
    },
  ];
  return (
    <section className="section-pad bg-cream text-charcoal relative overflow-hidden">
      <div
        className="absolute inset-0 opacity-10"
        style={{
          backgroundImage:
            "radial-gradient(circle at 10% 20%, var(--gold) 0%, transparent 35%), radial-gradient(circle at 90% 80%, var(--brown) 0%, transparent 35%)",
        }}
      />
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mx-auto lg:mx-0 text-center lg:text-left">
          <span className="eyebrow justify-center lg:justify-start">Why Choose Us</span>
          <h2 className="mt-4 font-display text-3xl sm:text-4xl lg:text-5xl font-bold">
            Six reasons customers{" "}
            <span className="text-gradient-gold">choose Durga Hardware and Plywood</span>.
          </h2>
        </div>

        <div className="mt-14 grid gap-10 lg:grid-cols-12 lg:gap-16 items-start">
          <div className="relative order-2 lg:order-1 lg:col-span-5">
            <div className="relative overflow-hidden rounded-2xl shadow-elevated w-full">
              <VideoPlayer />
              <div className="absolute top-5 left-5 glass-dark rounded-full px-4 py-2 text-xs font-semibold uppercase tracking-widest text-white">
                One Stop Solution
              </div>
            </div>
          </div>

          <div className="order-1 lg:order-2 lg:col-span-7 flex flex-col">
            {items.map(({ icon: Icon, prefix, title, desc }, idx) => (
              <div
                key={title}
                className="group flex items-center gap-4 sm:gap-6 py-6 border-b border-charcoal/10 first:pt-0 last:border-b-0 hover:bg-white/60 hover:translate-x-1 transition-all duration-500 rounded-xl px-3 -mx-3"
              >
                <span className="grid h-14 w-14 sm:h-16 sm:w-16 place-items-center rounded-2xl bg-charcoal shrink-0 group-hover:scale-110 group-hover:rotate-6 transition-all duration-500">
                  <Icon className="h-6 w-6 sm:h-7 sm:w-7 text-gold" />
                </span>
                <div className="flex-1 min-w-0">
                  <div className="font-display text-xl sm:text-2xl font-bold">
                    <span className="text-gold">{prefix}</span>
                    <span className="text-charcoal">{title}</span>
                  </div>
                  <div className="mt-1 text-sm text-muted-foreground">{desc}</div>
                </div>
                <div className="font-display text-2xl sm:text-3xl font-bold text-charcoal/20 group-hover:text-gold/60 transition-colors duration-300">
                  {String(idx + 1).padStart(2, "0")}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

const testimonials = [
  {
    name: "Venkata Subbarao",
    role: "Homeowner, Benz Circle",
    text: "Bought plywood and laminates for my new flat here. Genuine Century products, billing was clear and Bharat garu personally helped us choose. Very happy with the quality.",
    rating: 5,
    img: t1,
  },
  {
    name: "Sai Priya Yalamanchili",
    role: "Interior Designer",
    text: "I source most of my materials from Durga Hardware. Huge range of veneers and the staff actually know their products. Delivery to my sites is always on time.",
    rating: 5,
    img: t2,
  },
  {
    name: "Mohan Krishna",
    role: "Civil Contractor",
    text: "Best hardware shop in Vijayawada for Hettich and Hafele fittings. Prices are fair and they never push you towards costly items. Been buying here for 3 years.",
    rating: 5,
    img: t3,
  },
  {
    name: "Sridevi Pillutla",
    role: "Homeowner, Patamata",
    text: "Got our modular kitchen accessories from here. The team patiently explained every option and helped us stay within budget. Highly recommend this store.",
    rating: 5,
    img: t4,
  },
  {
    name: "Rajesh Vutukuri",
    role: "Architect",
    text: "Reliable place for premium plywood and profile doors. Stock is always available and the brands are authentic. My clients are always satisfied with the finish.",
    rating: 4,
    img: t5,
  },
  {
    name: "Anusha Gadiraju",
    role: "Homeowner, Gunadala",
    text: "Friendly and honest staff. We compared a few shops in the city and Durga gave us the best rate on laminates with original brand bills. Will come back again.",
    rating: 5,
    img: t6,
  },
];

function Testimonials() {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <section
      className="section-pad gradient-warm overflow-hidden"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <span className="eyebrow">Testimonial</span>
          <h2 className="mt-4 font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-charcoal">
            What The People Thinks About Us
          </h2>
        </div>
      </div>

      <div className="mt-14 relative">
        <div className="absolute inset-y-0 left-0 w-16 sm:w-24 z-10 bg-gradient-to-r from-[#f0ebe5] to-transparent" />
        <div className="absolute inset-y-0 right-0 w-16 sm:w-24 z-10 bg-gradient-to-l from-[#f0ebe5] to-transparent" />
        <div
          className="flex gap-6 w-max animate-marquee-slow"
          style={{ animationPlayState: isHovered ? "paused" : "running" }}
        >
          {[...testimonials, ...testimonials].map((t, idx) => (
            <div
              key={idx}
              className="shrink-0 w-[340px] sm:w-[400px] bg-white rounded-2xl p-6 sm:p-8 shadow-soft"
            >
              <div className="flex items-center gap-4">
                <img
                  src={t.img}
                  alt={t.name}
                  className="h-14 w-14 rounded-full object-cover"
                  loading="lazy"
                />
                <div className="flex-1 min-w-0">
                  <div className="font-semibold text-charcoal text-base sm:text-lg truncate">
                    {t.name}
                  </div>
                  <div className="text-sm text-gold">{t.role}</div>
                </div>
                <Quote className="h-10 w-10 text-gold/30 flex-shrink-0" />
              </div>
              <div className="mt-4 flex gap-0.5">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star
                    key={i}
                    className={`h-4 w-4 ${i < t.rating ? "fill-gold text-gold" : "text-gold/25"}`}
                  />
                ))}
              </div>
              <p className="mt-3 text-charcoal/70 leading-relaxed text-sm sm:text-base">{t.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function QuoteForm({ onClose }: { onClose: () => void }) {
  const [products, setProducts] = useState<string[]>([]);

  const toggleProduct = (title: string) =>
    setProducts((prev) =>
      prev.includes(title) ? prev.filter((p) => p !== title) : [...prev, title],
    );

  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    const name = String(data.get("name") ?? "").trim();
    const phone = String(data.get("phone") ?? "").trim();
    const message = String(data.get("message") ?? "").trim();

    addSubmission({
      type: "quote",
      name,
      phone,
      products,
      message: message || undefined,
    });

    setSubmitting(true);
    try {
      await sendEmail({
        type: "Quote Request",
        name,
        phone,
        products: products.length ? products.join(", ") : "Not specified",
        message: message || "—",
      });
    } catch (err) {
      console.error("EmailJS send failed", err);
    } finally {
      setSubmitting(false);
    }

    onClose();
  };

  return (
    <form onSubmit={handleSubmit} className="grid gap-4">
      <input
        name="name"
        type="text"
        required
        maxLength={100}
        placeholder="Name"
        className="w-full rounded-xl border border-border bg-white px-4 py-3 text-sm text-charcoal placeholder:text-muted-foreground focus:border-gold focus:ring-2 focus:ring-gold/30 outline-none"
      />
      <input
        name="phone"
        type="tel"
        required
        maxLength={15}
        placeholder="Phone Number"
        className="w-full rounded-xl border border-border bg-white px-4 py-3 text-sm text-charcoal placeholder:text-muted-foreground focus:border-gold focus:ring-2 focus:ring-gold/30 outline-none"
      />
      <div>
        <p className="mb-2 text-xs font-semibold uppercase tracking-widest text-muted-foreground">
          Select Products
        </p>
        <div className="flex flex-wrap gap-2">
          {CATEGORIES.map((c) => {
            const active = products.includes(c.title);
            return (
              <button
                key={c.slug}
                type="button"
                onClick={() => toggleProduct(c.title)}
                aria-pressed={active}
                className={`rounded-full border px-3.5 py-1.5 text-xs font-medium transition ${
                  active
                    ? "gradient-gold border-transparent text-white shadow-gold"
                    : "border-border bg-white text-charcoal hover:border-gold/50"
                }`}
              >
                {c.title}
              </button>
            );
          })}
        </div>
      </div>
      <textarea
        name="message"
        rows={3}
        maxLength={1000}
        placeholder="Message"
        className="w-full rounded-xl border border-border bg-white px-4 py-3 text-sm text-charcoal placeholder:text-muted-foreground focus:border-gold focus:ring-2 focus:ring-gold/30 outline-none resize-none"
      />
      <button
        type="submit"
        disabled={submitting}
        className="mt-1 inline-flex items-center justify-center gap-2 rounded-xl gradient-gold px-6 py-3.5 text-sm font-semibold text-white shadow-gold hover:scale-[1.02] transition disabled:opacity-60 disabled:hover:scale-100"
      >
        {submitting ? "Sending…" : "Send Request"} <Send className="h-4 w-4" />
      </button>
    </form>
  );
}

const QUOTE_POPUP_KEY = "durga-quote-popup-dismissed";

function AutoQuotePopup() {
  const [open, setOpen] = useState(false);

  const dismiss = useCallback(() => {
    if (typeof window !== "undefined") {
      try {
        window.localStorage.setItem(QUOTE_POPUP_KEY, "1");
      } catch {
        // ignore storage errors
      }
    }
    setOpen(false);
  }, []);

  useEffect(() => {
    const alreadyDismissed =
      typeof window !== "undefined" && window.localStorage.getItem(QUOTE_POPUP_KEY) === "1";
    if (alreadyDismissed) return;

    const timer = setTimeout(() => setOpen(true), 4000);
    return () => clearTimeout(timer);
  }, []);

  return (
    <Dialog
      open={open}
      onOpenChange={(v) => {
        if (!v) dismiss();
        else setOpen(v);
      }}
    >
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle className="font-display text-2xl">Get a Quote</DialogTitle>
          <DialogDescription>
            Fill in your details and we'll reach out with the best pricing.
          </DialogDescription>
        </DialogHeader>
        <QuoteForm onClose={dismiss} />
      </DialogContent>
    </Dialog>
  );
}

const FAQS = [
  {
    q: "Which is the best hardware shop in Vijayawada?",
    a: "The best hardware shop in Vijayawada should offer quality furniture hardware, branded plywood, laminates, veneers, competitive pricing, reliable customer service and a wide selection of interior accessories.",
  },
  {
    q: "Where can I find a hardware shop near me in Vijayawada?",
    a: "Several hardware shops are located in Governor Peta, MG Road, Gopala Reddy Road and other commercial areas of Vijayawada. Customers can use Google Maps to compare nearby stores, product availability, reviews and opening hours.",
  },
  {
    q: "Which is a good plywood shop in Vijayawada?",
    a: "A good plywood shop should offer reputable brands, different plywood grades, multiple thickness options, transparent pricing and expert guidance for residential and commercial interior projects.",
  },
  {
    q: "Where can I find plywood and hardware under one roof in Vijayawada?",
    a: "Multi-brand hardware and plywood showrooms in Vijayawada offer plywood, furniture fittings, decorative laminates, veneers, cabinet accessories and architectural hardware under one roof.",
  },
  {
    q: "Where is Durga Hardware and Plywood located?",
    a: "The showroom is located at 27/37/11, MG Road, Gopala Reddy Road, opposite Manorama Hotel, Governor Peta, Vijayawada, Andhra Pradesh – 520002.",
  },
  {
    q: "Where can I compare local laminate suppliers on brand selection, pricing and availability?",
    a: "Customers can visit multi-brand laminate dealers in Vijayawada to compare designs, finishes, thicknesses, brand selection, pricing and product availability before making a purchase.",
  },
  {
    q: "Where can I find laminate dealers in Vijayawada that stock several reputable brands instead of just one?",
    a: "Multi-brand laminate showrooms and interior material suppliers in Vijayawada typically offer products from different manufacturers, allowing customers to compare quality, designs, finishes and prices.",
  },
];

function FAQ() {
  return (
    <section className="section-pad bg-background">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 grid gap-12 lg:grid-cols-2 lg:gap-16 items-center">
        <div className="relative">
          <div className="absolute -top-6 -left-6 w-32 h-32 rounded-2xl gradient-gold opacity-20 hidden md:block" />
          <div className="relative overflow-hidden rounded-2xl shadow-elevated">
            <img
              src={catKitchen.url}
              alt="Premium interiors crafted with Durga Hardware and Plywood products"
              loading="lazy"
              className="w-full h-[360px] lg:h-[520px] object-cover hover:scale-105 transition duration-700"
            />
          </div>
        </div>

        <div>
          <span className="eyebrow">FAQs</span>
          <h2 className="mt-4 font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-charcoal">
            Frequently Asked <span className="text-gradient-gold">Questions</span>
          </h2>
          <p className="mt-5 text-muted-foreground">
            Everything you need to know about our products, brands and services.
          </p>
          <Accordion type="single" collapsible className="mt-8">
            {FAQS.map((item, idx) => (
              <AccordionItem key={idx} value={`faq-${idx}`}>
                <AccordionTrigger className="text-left text-base font-semibold text-charcoal">
                  {item.q}
                </AccordionTrigger>
                <AccordionContent className="text-sm text-muted-foreground leading-relaxed">
                  {item.a}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </div>
    </section>
  );
}

function CallToAction() {
  return (
    <section className="relative py-24 overflow-hidden">
      <div className="absolute inset-0">
        <img src={ctaBg.url} alt="" className="h-full w-full object-cover" loading="lazy" />
        <div className="absolute inset-0 bg-charcoal/60" />
      </div>
      <div className="relative mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 text-center text-white">
        <span className="eyebrow text-gold">Visit Our Showroom</span>
        <h2 className="mt-4 font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-white">
          Looking for Premium Hardware &amp; Plywood Products?
        </h2>
        <p className="mt-5 text-white/75 max-w-2xl mx-auto">
          Visit our showroom today and get expert assistance for your project requirements.
        </p>
        <div className="mt-10 flex flex-wrap gap-4 justify-center">
          <a
            href={SITE.phoneHref}
            className="inline-flex items-center gap-2 rounded-full gradient-gold px-8 py-4 text-sm font-semibold text-white shadow-gold hover:scale-105 transition"
          >
            <Phone className="h-4 w-4" /> Call Now
          </a>
          <a
            href={SITE.mapsHref}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full glass-dark px-8 py-4 text-sm font-semibold text-white hover:bg-white/10 transition"
          >
            <MapPin className="h-4 w-4" /> Get Directions
          </a>
        </div>
        <div className="mt-12 flex flex-wrap justify-center gap-x-10 gap-y-4 text-xs uppercase tracking-widest text-white/60">
          <span className="flex items-center gap-2">
            <Users className="h-4 w-4 text-gold" /> 5000+ Customers
          </span>
          <span className="flex items-center gap-2">
            <Award className="h-4 w-4 text-gold" /> 100+ Brands
          </span>
          <span className="flex items-center gap-2">
            <ShieldCheck className="h-4 w-4 text-gold" /> 10+ Years
          </span>
        </div>
      </div>
    </section>
  );
}

function Blogs() {
  const posts = [
    {
      title: "How to Choose the Right Plywood for Furniture",
      excerpt:
        "Learn what makes marine, commercial and MR-grade plywood different — and which one suits your wardrobes, beds and kitchen cabinets.",
      img: catPlywood,
      date: "Oct 12, 2024",
      read: "4 min",
    },
    {
      title: "Top Modular Kitchen Trends This Year",
      excerpt:
        "From sleek handle-less cabinets to soft-close tandem boxes, explore the latest trends shaping modern kitchens in Vijayawada.",
      img: catKitchen.url,
      date: "Sep 28, 2024",
      read: "5 min",
    },
    {
      title: "Laminates vs Veneers: Which One to Pick?",
      excerpt:
        "A side-by-side guide on durability, maintenance, finish options and cost to help you decide the perfect surface for your interiors.",
      img: catLaminates,
      date: "Sep 15, 2024",
      read: "4 min",
    },
  ];

  return (
    <section className="section-pad bg-background">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-6">
          <div className="max-w-2xl">
            <span className="eyebrow">From Our Blog</span>
            <h2 className="mt-4 font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-charcoal">
              Expert Tips &amp; <span className="text-gradient-gold">Interior Ideas</span>
            </h2>
            <p className="mt-4 text-muted-foreground">
              Practical buying guides, maintenance tips and design inspiration for your next
              project.
            </p>
          </div>
          <Link
            to="/contact"
            className="inline-flex items-center gap-2 rounded-full bg-charcoal px-6 py-3 text-sm font-semibold text-white hover:gradient-gold transition shrink-0"
          >
            View All Posts <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {posts.map((post) => (
            <article
              key={post.title}
              className="group flex flex-col rounded-2xl bg-cream border border-border overflow-hidden shadow-soft hover:shadow-elevated hover:-translate-y-1 transition-all duration-500"
            >
              <div className="relative overflow-hidden aspect-[16/10]">
                <img
                  src={post.img}
                  alt={post.title}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <span className="pointer-events-none absolute inset-0 rounded-t-2xl ring-2 ring-gold/0 group-hover:ring-gold/40 transition duration-500" />
              </div>
              <div className="flex flex-col flex-1 p-6">
                <div className="flex items-center gap-4 text-xs text-muted-foreground">
                  <span className="inline-flex items-center gap-1.5">
                    <Calendar className="h-3.5 w-3.5 text-gold" /> {post.date}
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <Clock className="h-3.5 w-3.5 text-gold" /> {post.read}
                  </span>
                </div>
                <h3 className="mt-3 font-display text-xl font-bold text-charcoal leading-snug group-hover:text-gold transition">
                  {post.title}
                </h3>
                <p className="mt-3 text-sm text-muted-foreground leading-relaxed line-clamp-3 flex-1">
                  {post.excerpt}
                </p>
                <div className="mt-5 pt-4 border-t border-border/50">
                  <span className="inline-flex items-center gap-2 text-sm font-semibold text-gold">
                    Read More{" "}
                    <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                  </span>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function HomePage() {
  return (
    <PageLayout>
      <Hero />
      <About />
      <Categories />
      <WhyUs />
      <DecobondShowcase />
      <BrandMarquee title="Plywood Brands" logos={PLYWOOD_BRAND_LOGOS} />
      <BrandMarquee title="Hardware Brands" logos={HARDWARE_BRAND_LOGOS} variant="warm" />
      <AutoQuotePopup />
      <Testimonials />
      <FAQ />
      <CallToAction />
      <Blogs />
    </PageLayout>
  );
}
