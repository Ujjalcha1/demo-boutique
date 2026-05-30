"use client";

import { useGSAP } from "@gsap/react";
import { AnimatePresence, motion, useMotionValue, useSpring } from "framer-motion";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  ArrowRight,
  ChevronUp,
  Gem,
  Instagram,
  Mail,
  Menu,
  Moon,
  Play,
  Send,
  ShoppingBag,
  Sparkles,
  Star,
  Sun,
  X
} from "lucide-react";
import Image from "next/image";
import { ThemeProvider, useTheme } from "next-themes";
import { useEffect, useState } from "react";
import ReactPlayer from "react-player";
import { Autoplay, EffectCoverflow, Pagination } from "swiper/modules";
import { Swiper, SwiperSlide } from "swiper/react";

import "swiper/css";
import "swiper/css/effect-coverflow";
import "swiper/css/pagination";

import {
  collections,
  contactItems,
  galleryImages,
  mailtoLink,
  navItems,
  pricingPlans,
  showcases,
  stats,
  stylists,
  testimonials,
  videos
} from "@/data/boutique";
import { useLenis } from "@/hooks/use-lenis";
import { useScrollProgress } from "@/hooks/use-scroll-progress";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue
} from "@/components/ui/select";

gsap.registerPlugin(ScrollTrigger);

function Experience() {
  useLenis();
  const progress = useScrollProgress();
  const [menuOpen, setMenuOpen] = useState(false);
  const [loaded, setLoaded] = useState(false);
  const mouseX = useSpring(useMotionValue(-300), { stiffness: 60, damping: 18 });
  const mouseY = useSpring(useMotionValue(-300), { stiffness: 60, damping: 18 });

  useEffect(() => {
    const timer = window.setTimeout(() => setLoaded(true), 1350);
    const onMove = (event: MouseEvent) => {
      mouseX.set(event.clientX);
      mouseY.set(event.clientY);
    };
    window.addEventListener("mousemove", onMove);
    return () => {
      window.clearTimeout(timer);
      window.removeEventListener("mousemove", onMove);
    };
  }, [mouseX, mouseY]);

  useGSAP(() => {
    gsap.from(".hero-word", {
      yPercent: 115,
      opacity: 0,
      duration: 1.15,
      ease: "power4.out",
      stagger: 0.12,
      delay: 1.1
    });

    gsap.from(".hero-ornament", {
      scale: 0.7,
      opacity: 0,
      duration: 1.2,
      ease: "power3.out",
      stagger: 0.12,
      delay: 1.35
    });

    gsap.to(".hero-video", {
      scale: 1.13,
      yPercent: 8,
      ease: "none",
      scrollTrigger: {
        trigger: "#hero",
        start: "top top",
        end: "bottom top",
        scrub: true
      }
    });

    gsap.utils.toArray<HTMLElement>(".reveal-up").forEach((el) => {
      gsap.from(el, {
        y: 58,
        opacity: 0,
        duration: 0.9,
        ease: "power3.out",
        scrollTrigger: {
          trigger: el,
          start: "top 84%"
        }
      });
    });

    gsap.utils.toArray<HTMLElement>(".parallax-img").forEach((el) => {
      gsap.to(el, {
        yPercent: -12,
        ease: "none",
        scrollTrigger: {
          trigger: el,
          start: "top bottom",
          end: "bottom top",
          scrub: true
        }
      });
    });

    gsap.from(".stat-number", {
      textContent: 0,
      duration: 1.8,
      ease: "power2.out",
      snap: { textContent: 1 },
      stagger: 0.08,
      scrollTrigger: {
        trigger: "#about-stats",
        start: "top 82%"
      }
    });

    return () => {
      ScrollTrigger.getAll().forEach((trigger) => trigger.kill());
    };
  }, []);

  const scrollTop = () => window.scrollTo({ top: 0, behavior: "smooth" });

  return (
    <main className="relative min-h-screen overflow-hidden bg-boutique-radial">
      <AnimatePresence>
        {!loaded && (
          <motion.div
            className="fixed inset-0 z-[100] grid place-items-center bg-boutique-ink text-boutique-ivory"
            exit={{ opacity: 0, transition: { duration: 0.7, ease: "easeInOut" } }}
          >
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-center"
            >
              <Gem className="mx-auto mb-5 h-10 w-10 text-boutique-gold" />
              <p className="font-cinzel text-sm uppercase tracking-[0.45em]">
                Maison Elara
              </p>
              <div className="mx-auto mt-5 h-px w-52 overflow-hidden bg-white/10">
                <motion.div
                  className="h-full bg-boutique-gold"
                  initial={{ x: "-100%" }}
                  animate={{ x: "100%" }}
                  transition={{ duration: 1, repeat: Infinity, ease: "easeInOut" }}
                />
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <motion.div
        className="cursor-glow hidden md:block"
        style={{ left: mouseX, top: mouseY }}
      />

      <div
        className="fixed left-0 top-0 z-[70] h-1 bg-boutique-gold transition-[width]"
        style={{ width: `${progress}%` }}
      />

      <Navbar menuOpen={menuOpen} setMenuOpen={setMenuOpen} />
      <Hero />
      <About />
      <Collections />
      <Showcase />
      <VideoShowcase />
      <Pricing />
      <Stylists />
      <Testimonials />
      <Booking />
      <Gallery />
      <Contact />
      <FloatingActions onTop={scrollTop} />
    </main>
  );
}

function Navbar({
  menuOpen,
  setMenuOpen
}: {
  menuOpen: boolean;
  setMenuOpen: (open: boolean) => void;
}) {
  return (
    <header className="fixed inset-x-0 top-4 z-50 px-4">
      <nav className="mx-auto flex max-w-7xl items-center justify-between rounded-full border border-white/30 bg-boutique-ivory/[.65] px-4 py-3 shadow-blush backdrop-blur-2xl dark:border-white/10 dark:bg-boutique-ink/[.58]">
        <a href="#hero" className="flex items-center gap-3">
          <span className="grid h-10 w-10 place-items-center rounded-full bg-boutique-ink text-boutique-gold dark:bg-boutique-ivory">
            <Gem className="h-5 w-5" />
          </span>
          <span>
            <span className="block font-cinzel text-sm font-bold tracking-[0.24em]">
              Maison Elara
            </span>
            <span className="block text-[10px] uppercase tracking-[0.28em] text-muted-foreground">
              Boutique Shop
            </span>
          </span>
        </a>

        <div className="hidden items-center gap-1 lg:flex">
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="rounded-full px-4 py-2 text-sm font-semibold text-muted-foreground transition hover:bg-boutique-gold/[.12] hover:text-foreground"
            >
              {item.label}
            </a>
          ))}
        </div>

        <div className="flex items-center gap-2">
          <ThemeToggle />
          <Button asChild variant="gold" size="sm" className="hidden sm:inline-flex">
            <a href="#booking">
              Book Now <ArrowRight className="h-4 w-4" />
            </a>
          </Button>
          <Button
            variant="outline"
            size="icon"
            className="lg:hidden"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle navigation"
          >
            {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </Button>
        </div>
      </nav>

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="mx-auto mt-3 max-w-7xl rounded-lg border border-boutique-gold/20 bg-boutique-ivory/[.92] p-3 shadow-glow backdrop-blur-2xl dark:bg-boutique-ink/[.92] lg:hidden"
          >
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMenuOpen(false)}
                className="block rounded-md px-4 py-3 font-semibold text-muted-foreground hover:bg-boutique-gold/[.12] hover:text-foreground"
              >
                {item.label}
              </a>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}

function ThemeToggle() {
  const { theme, setTheme } = useTheme();
  const isDark = theme === "dark";

  return (
    <Button
      variant="outline"
      size="icon"
      onClick={() => setTheme(isDark ? "light" : "dark")}
      aria-label="Toggle color mode"
    >
      {isDark ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
    </Button>
  );
}

function Hero() {
  return (
    <section id="hero" className="relative min-h-screen overflow-hidden text-boutique-ivory">
      <video
        className="hero-video absolute inset-0 h-full w-full object-cover"
        autoPlay
        muted
        loop
        playsInline
        poster="https://images.unsplash.com/photo-1495385794356-15371f348c31?auto=format&fit=crop&w=1800&q=90"
      >
        <source
          src="https://videos.pexels.com/video-files/853919/853919-hd_1920_1080_25fps.mp4"
          type="video/mp4"
        />
      </video>
      <div className="absolute inset-0 bg-gradient-to-b from-boutique-ink/[.62] via-boutique-ink/[.32] to-boutique-ink/[.82]" />
      <div className="hero-ornament absolute left-[8%] top-[18%] h-40 w-40 rounded-full border border-boutique-gold/30 bg-boutique-gold/10 blur-sm" />
      <div className="hero-ornament absolute bottom-[18%] right-[10%] h-56 w-56 rounded-full bg-boutique-blush/[.18] blur-3xl" />

      <div className="container relative z-10 flex min-h-screen items-end pb-24 pt-36 md:items-center md:pb-0">
        <div className="max-w-5xl">
          <p className="hero-word eyebrow mb-5 text-boutique-champagne">
            Private Couture Atelier
          </p>
          <h1 className="font-display text-6xl font-bold leading-[0.9] md:text-8xl lg:text-[8.6rem]">
            <span className="hero-word inline-block overflow-hidden">Where</span>{" "}
            <span className="hero-word inline-block overflow-hidden">Fashion</span>
            <br />
            <span className="hero-word inline-block overflow-hidden">Meets</span>{" "}
            <span className="hero-word inline-block overflow-hidden text-boutique-champagne">
              Elegance
            </span>
          </h1>
          <p className="hero-word mt-7 max-w-2xl text-lg leading-8 text-white/[.82] md:text-xl">
            Discover cinematic collections, private styling rituals, and refined
            boutique pieces curated for ceremony, evening, travel, and everyday luxury.
          </p>
          <div className="hero-word mt-9 flex flex-col gap-3 sm:flex-row">
            <Button asChild variant="gold" size="lg">
              <a href="#collections">
                Explore Collection <ShoppingBag className="h-5 w-5" />
              </a>
            </Button>
            <Button asChild variant="outline" size="lg" className="text-boutique-ivory">
              <a href="#booking">
                Book Styling Session <Sparkles className="h-5 w-5" />
              </a>
            </Button>
          </div>
        </div>
      </div>

      <div className="absolute bottom-7 left-1/2 z-10 -translate-x-1/2 text-center">
        <div className="mx-auto h-14 w-px overflow-hidden bg-white/25">
          <motion.div
            className="h-8 w-px bg-boutique-gold"
            animate={{ y: [0, 56] }}
            transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
          />
        </div>
        <span className="mt-2 block font-cinzel text-[10px] uppercase tracking-[0.34em] text-white/[.65]">
          Scroll
        </span>
      </div>
    </section>
  );
}

function About() {
  return (
    <section id="about" className="section-shell">
      <div className="grid gap-12 lg:grid-cols-[0.92fr_1.08fr] lg:items-center">
        <div className="reveal-up">
          <p className="eyebrow">Our Philosophy</p>
          <h2 className="display-title mt-4">A boutique built around presence, craft, and poise.</h2>
          <p className="mt-6 text-lg leading-8 text-muted-foreground">
            Maison Elara blends couture-level attention with a luxury shop experience. Every
            appointment is treated as a visual story: textile, proportion, movement,
            occasion, personality, and the feeling you want to carry into the room.
          </p>
          <div id="about-stats" className="mt-10 grid grid-cols-2 gap-4">
            {stats.map((stat) => (
              <Card key={stat.label} className="gold-line">
                <CardContent>
                  <p className="stat-number font-display text-4xl font-bold text-boutique-gold">
                    {stat.value}
                  </p>
                  <p className="mt-2 text-sm uppercase tracking-[0.2em] text-muted-foreground">
                    {stat.label}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
        <div className="reveal-up grid gap-4 sm:grid-cols-2">
          <div className="parallax-img relative h-[30rem] overflow-hidden rounded-lg">
            <Image
              src="https://images.unsplash.com/photo-1529139574466-a303027c1d8b?auto=format&fit=crop&w=1000&q=88"
              alt="Boutique shop styling moment"
              fill
              sizes="(max-width: 768px) 100vw, 40vw"
              className="object-cover"
            />
          </div>
          <div className="space-y-4 pt-12">
            <div className="parallax-img relative h-64 overflow-hidden rounded-lg">
              <Image
                src="https://images.unsplash.com/photo-1558769132-cb1aea458c5e?auto=format&fit=crop&w=1000&q=88"
                alt="Luxury boutique clothing rail"
                fill
                sizes="(max-width: 768px) 100vw, 30vw"
                className="object-cover"
              />
            </div>
            <div className="glass-panel rounded-lg p-6">
              <p className="font-display text-2xl">Private fittings, quiet luxury, memorable entrances.</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Collections() {
  return (
    <section id="collections" className="bg-boutique-ink py-20 text-boutique-ivory md:py-28">
      <div className="container">
        <div className="reveal-up max-w-3xl">
          <p className="eyebrow">Signature Collections</p>
          <h2 className="display-title mt-4">A curated wardrobe for every beautiful arrival.</h2>
        </div>
        <div className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {collections.map((collection, index) => (
            <motion.article
              key={collection.title}
              className="reveal-up group relative min-h-[28rem] overflow-hidden rounded-lg border border-white/10 bg-white/5"
              whileHover={{ y: -8 }}
              transition={{ type: "spring", stiffness: 220, damping: 20 }}
            >
              <Image
                src={collection.image}
                alt={collection.title}
                fill
                sizes="(max-width: 768px) 100vw, 33vw"
                className="object-cover transition duration-700 group-hover:scale-110"
                priority={index < 3}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-boutique-ink via-boutique-ink/[.34] to-transparent" />
              <div className="absolute inset-x-5 bottom-5 rounded-lg border border-boutique-gold/20 bg-boutique-ink/[.46] p-5 backdrop-blur-xl transition group-hover:border-boutique-gold/70 group-hover:shadow-glow">
                <p className="text-xs uppercase tracking-[0.26em] text-boutique-champagne">
                  {collection.accent}
                </p>
                <h3 className="mt-2 font-display text-3xl">{collection.title}</h3>
                <p className="mt-3 text-sm leading-6 text-white/[.72]">{collection.description}</p>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}

function Showcase() {
  return (
    <section id="showcase" className="section-shell">
      <div className="reveal-up flex flex-col justify-between gap-5 md:flex-row md:items-end">
        <div>
          <p className="eyebrow">Featured Showcase</p>
          <h2 className="display-title mt-4">Fashion scenes with cinematic rhythm.</h2>
        </div>
        <p className="max-w-md text-muted-foreground">
          Editorial banners scale and drift as you scroll, creating a refined gallery
          experience without slowing the shopping journey.
        </p>
      </div>
      <div className="mt-12 grid gap-5 lg:grid-cols-3">
        {showcases.map((item, index) => (
          <motion.article
            key={item.title}
            className={cn(
              "reveal-up group relative overflow-hidden rounded-lg",
              index === 0 ? "min-h-[36rem] lg:col-span-2" : "min-h-[28rem]"
            )}
            whileHover={{ scale: 0.99 }}
          >
            <Image
              src={item.image}
              alt={item.title}
              fill
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="parallax-img object-cover transition duration-700 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-boutique-ink/[.82] to-transparent" />
            <div className="absolute bottom-7 left-7 right-7 text-boutique-ivory">
              <p className="eyebrow text-boutique-champagne">{item.eyebrow}</p>
              <h3 className="mt-2 font-display text-4xl">{item.title}</h3>
            </div>
          </motion.article>
        ))}
      </div>
    </section>
  );
}

function VideoShowcase() {
  return (
    <section className="bg-boutique-pearl py-20 dark:bg-boutique-charcoal md:py-28">
      <div className="container">
        <div className="reveal-up text-center">
          <p className="eyebrow">Runway Film</p>
          <h2 className="display-title mx-auto mt-4 max-w-4xl">Movement, mood, and modern styling in motion.</h2>
        </div>
        <div className="mt-12 grid gap-6 lg:grid-cols-3">
          {videos.map((video) => (
            <Card key={video.title} className="reveal-up overflow-hidden">
              <div className="relative aspect-video overflow-hidden bg-boutique-ink">
                <ReactPlayer
                  src={video.url}
                  width="100%"
                  height="100%"
                  controls
                  light
                  playIcon={
                    <span className="grid h-16 w-16 place-items-center rounded-full bg-boutique-gold text-boutique-ink shadow-glow">
                      <Play className="h-7 w-7 fill-current" />
                    </span>
                  }
                />
              </div>
              <CardContent>
                <h3 className="font-display text-2xl">{video.title}</h3>
                <p className="mt-2 text-sm leading-6 text-muted-foreground">{video.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}

function Pricing() {
  return (
    <section id="pricing" className="section-shell">
      <div className="reveal-up text-center">
        <p className="eyebrow">Custom Styling</p>
        <h2 className="display-title mx-auto mt-4 max-w-4xl">Packages made for considered fashion decisions.</h2>
      </div>
      <div className="mt-12 grid gap-6 lg:grid-cols-3">
        {pricingPlans.map((plan) => (
          <Card
            key={plan.title}
            className={cn(
              "reveal-up relative overflow-hidden transition hover:-translate-y-2 hover:shadow-glow",
              plan.popular && "border-boutique-gold bg-boutique-ink text-boutique-ivory"
            )}
          >
            {plan.popular && (
              <span className="absolute right-5 top-5 rounded-full bg-boutique-gold px-3 py-1 text-xs font-bold uppercase tracking-[0.18em] text-boutique-ink">
                Popular
              </span>
            )}
            <CardContent className="p-8">
              <h3 className="font-display text-3xl">{plan.title}</h3>
              <p className={cn("mt-3 text-sm leading-6", plan.popular ? "text-white/70" : "text-muted-foreground")}>
                {plan.description}
              </p>
              <p className="mt-7 font-display text-5xl text-boutique-gold">{plan.price}</p>
              <ul className="mt-7 space-y-4">
                {plan.features.map((feature) => (
                  <li key={feature} className="flex gap-3 text-sm">
                    <Sparkles className="mt-0.5 h-4 w-4 shrink-0 text-boutique-gold" />
                    {feature}
                  </li>
                ))}
              </ul>
              <Button asChild variant={plan.popular ? "gold" : "default"} className="mt-8 w-full">
                <a href="#booking">Reserve Package</a>
              </Button>
            </CardContent>
          </Card>
        ))}
      </div>
    </section>
  );
}

function Stylists() {
  return (
    <section className="bg-boutique-ink py-20 text-boutique-ivory md:py-28">
      <div className="container">
        <div className="reveal-up max-w-3xl">
          <p className="eyebrow">The Stylists</p>
          <h2 className="display-title mt-4">Tasteful guidance from first moodboard to final fitting.</h2>
        </div>
        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {stylists.map((stylist) => (
            <article key={stylist.name} className="reveal-up group">
              <div className="relative h-[30rem] overflow-hidden rounded-lg">
                <Image
                  src={stylist.image}
                  alt={stylist.name}
                  fill
                  sizes="(max-width: 768px) 100vw, 33vw"
                  className="object-cover transition duration-700 group-hover:scale-105"
                />
              </div>
              <div className="-mt-16 ml-4 mr-4 relative rounded-lg border border-white/10 bg-boutique-ink/[.72] p-5 backdrop-blur-xl">
                <h3 className="font-display text-3xl">{stylist.name}</h3>
                <p className="mt-1 text-boutique-champagne">{stylist.role}</p>
                <p className="mt-3 text-sm text-white/[.68]">{stylist.specialty}</p>
                <div className="mt-4 flex items-center justify-between text-sm">
                  <span>{stylist.experience}</span>
                  <span className="flex gap-3 text-boutique-gold">
                    <Instagram className="h-4 w-4" />
                    <Mail className="h-4 w-4" />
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

function Testimonials() {
  return (
    <section className="section-shell">
      <div className="reveal-up text-center">
        <p className="eyebrow">Client Notes</p>
        <h2 className="display-title mx-auto mt-4 max-w-4xl">Reviews with the glow of a perfect fit.</h2>
      </div>
      <Swiper
        className="reveal-up mt-12 !pb-14"
        modules={[Autoplay, EffectCoverflow, Pagination]}
        pagination={{ clickable: true }}
        autoplay={{ delay: 3200 }}
        effect="coverflow"
        coverflowEffect={{ rotate: 0, stretch: 0, depth: 120, modifier: 1.4, slideShadows: false }}
        breakpoints={{
          0: { slidesPerView: 1 },
          768: { slidesPerView: 2 },
          1024: { slidesPerView: 3 }
        }}
        spaceBetween={24}
      >
        {testimonials.map((item) => (
          <SwiperSlide key={item.name}>
            <Card className="min-h-72">
              <CardContent>
                <div className="flex gap-1 text-boutique-gold">
                  {Array.from({ length: item.rating }).map((_, index) => (
                    <Star key={index} className="h-4 w-4 fill-current" />
                  ))}
                </div>
                <p className="mt-6 font-display text-2xl leading-8">
                  &ldquo;{item.quote}&rdquo;
                </p>
                <div className="mt-8 flex items-center justify-between">
                  <div>
                    <p className="font-bold">{item.name}</p>
                    <p className="text-sm text-muted-foreground">{item.service}</p>
                  </div>
                  <div className="grid h-12 w-12 place-items-center rounded-full bg-boutique-gold/[.18] text-boutique-gold">
                    <Play className="h-5 w-5 fill-current" />
                  </div>
                </div>
              </CardContent>
            </Card>
          </SwiperSlide>
        ))}
      </Swiper>
    </section>
  );
}

function Booking() {
  const [booking, setBooking] = useState({
    name: "",
    phone: "",
    service: "",
    date: "",
    time: "",
    message: ""
  });

  const updateBooking = (field: keyof typeof booking, value: string) => {
    setBooking((current) => ({ ...current, [field]: value }));
  };

  const openBookingEmail = () => {
    const body = [
      "Hello Boutique,",
      "",
      "I would like to request a boutique shopping appointment.",
      "",
      `Name: ${booking.name}`,
      `Phone: ${booking.phone}`,
      `Selected Service: ${booking.service}`,
      `Preferred Date: ${booking.date}`,
      `Preferred Time: ${booking.time}`,
      `Message: ${booking.message}`
    ].join("\n");

    window.location.href = `mailto:boutique@email.com?subject=${encodeURIComponent(
      "Boutique Appointment Request"
    )}&body=${encodeURIComponent(body)}`;
  };

  return (
    <section id="booking" className="bg-boutique-pearl py-20 dark:bg-boutique-charcoal md:py-28">
      <div className="container grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
        <div className="reveal-up">
          <p className="eyebrow">Private Shopping Appointment</p>
          <h2 className="display-title mt-4">Reserve a boutique visit with concierge-level attention.</h2>
          <p className="mt-6 text-lg leading-8 text-muted-foreground">
            Select your service, preferred day, and arrival window. The shop will
            prepare a curated rail before you arrive.
          </p>
        </div>
        <Card className="reveal-up">
          <CardContent className="grid gap-5 p-6 md:p-8">
            <div className="grid gap-4 md:grid-cols-2">
              <input
                className="h-12 rounded-full border border-boutique-gold/25 bg-white/[.65] px-4 outline-none focus:ring-2 focus:ring-boutique-gold/50 dark:bg-white/10"
                placeholder="Full name"
                value={booking.name}
                onChange={(event) => updateBooking("name", event.target.value)}
              />
              <input
                className="h-12 rounded-full border border-boutique-gold/25 bg-white/[.65] px-4 outline-none focus:ring-2 focus:ring-boutique-gold/50 dark:bg-white/10"
                placeholder="Phone number"
                value={booking.phone}
                onChange={(event) => updateBooking("phone", event.target.value)}
              />
            </div>
            <Select
              value={booking.service}
              onValueChange={(value) => updateBooking("service", value)}
            >
              <SelectTrigger>
                <SelectValue placeholder="Choose styling service" />
              </SelectTrigger>
              <SelectContent>
                {pricingPlans.map((plan) => (
                  <SelectItem key={plan.title} value={plan.title}>
                    {plan.title}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
            <div className="grid gap-4 md:grid-cols-2">
              <input
                type="date"
                className="h-12 rounded-full border border-boutique-gold/25 bg-white/[.65] px-4 outline-none focus:ring-2 focus:ring-boutique-gold/50 dark:bg-white/10"
                value={booking.date}
                onChange={(event) => updateBooking("date", event.target.value)}
              />
              <Select
                value={booking.time}
                onValueChange={(value) => updateBooking("time", value)}
              >
                <SelectTrigger>
                  <SelectValue placeholder="Preferred time" />
                </SelectTrigger>
                <SelectContent>
                  {["10:00 AM", "12:30 PM", "3:00 PM", "5:30 PM"].map((time) => (
                    <SelectItem key={time} value={time}>
                      {time}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <textarea
              className="min-h-32 rounded-lg border border-boutique-gold/25 bg-white/[.65] p-4 outline-none focus:ring-2 focus:ring-boutique-gold/50 dark:bg-white/10"
              placeholder="Occasion, style mood, preferred colors"
              value={booking.message}
              onChange={(event) => updateBooking("message", event.target.value)}
            />
            <Button variant="gold" size="lg" onClick={openBookingEmail}>
              Submit Appointment Request <Send className="h-5 w-5" />
            </Button>
          </CardContent>
        </Card>
      </div>
    </section>
  );
}

function Gallery() {
  return (
    <section className="section-shell">
      <div className="reveal-up flex flex-col justify-between gap-5 md:flex-row md:items-end">
        <div>
          <p className="eyebrow">Instagram Gallery</p>
          <h2 className="display-title mt-4">Fashion photography with a polished boutique pulse.</h2>
        </div>
        <Button variant="outline">
          <Instagram className="h-4 w-4" /> Follow the Shop
        </Button>
      </div>
      <div className="masonry mt-12">
        {galleryImages.map((image, index) => (
          <motion.div
            key={image}
            className="reveal-up group mb-4 break-inside-avoid overflow-hidden rounded-lg"
            whileHover={{ y: -5 }}
          >
            <div className={cn("relative", index % 3 === 0 ? "h-96" : "h-72")}>
              <Image
                src={image}
                alt="Boutique fashion gallery"
                fill
                sizes="(max-width: 768px) 100vw, 25vw"
                className="object-cover transition duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-boutique-ink/0 transition group-hover:bg-boutique-ink/[.24]" />
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}

function Contact() {
  return (
    <section id="contact" className="bg-boutique-ink py-20 text-boutique-ivory md:py-28">
      <div className="container grid gap-10 lg:grid-cols-[0.9fr_1.1fr]">
        <div className="reveal-up">
          <p className="eyebrow">Visit Maison Elara</p>
          <h2 className="display-title mt-4">A calm, elegant shop for personal fashion moments.</h2>
          <div className="mt-8 grid gap-4">
            {contactItems.map((item) => (
              <div key={item.label} className="flex gap-4 rounded-lg border border-white/10 bg-white/5 p-4">
                <item.icon className="h-5 w-5 shrink-0 text-boutique-gold" />
                <div>
                  <p className="text-sm uppercase tracking-[0.18em] text-white/[.42]">{item.label}</p>
                  <p className="mt-1">{item.value}</p>
                </div>
              </div>
            ))}
          </div>
          <Button asChild variant="gold" size="lg" className="mt-8">
            <a href={mailtoLink}>
              Contact via Email <Mail className="h-5 w-5" />
            </a>
          </Button>
        </div>
        <div className="reveal-up min-h-[34rem] overflow-hidden rounded-lg border border-white/10">
          <iframe
            title="Boutique location map"
            src="https://www.google.com/maps?q=Fashion%20District%20New%20York&output=embed"
            className="h-full w-full grayscale-[35%] invert-0"
            loading="lazy"
          />
        </div>
      </div>
    </section>
  );
}

function FloatingActions({ onTop }: { onTop: () => void }) {
  return (
    <div className="fixed bottom-5 right-5 z-50 flex flex-col gap-3">
      <Button asChild variant="gold" size="icon" aria-label="WhatsApp">
        <a href="https://wa.me/12125550148" target="_blank" rel="noreferrer">
          <Send className="h-5 w-5" />
        </a>
      </Button>
      <Button variant="outline" size="icon" onClick={onTop} aria-label="Scroll to top">
        <ChevronUp className="h-5 w-5" />
      </Button>
    </div>
  );
}

export default function BoutiqueExperience() {
  return (
    <ThemeProvider attribute="class" defaultTheme="light" enableSystem>
      <Experience />
    </ThemeProvider>
  );
}
