'use client';

import Image from 'next/image';
import { useEffect, useRef, useState } from 'react';

function IconLawn() {
  return (
    <svg viewBox="0 0 24 24" fill="none" className="w-6 h-6" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
      <path d="M4 19c3-6 6-9 10-9s5 2 6 4" />
      <path d="M4 21h16" />
      <path d="M9 15c0-3 2-5 2-5" />
    </svg>
  );
}

function IconDesign() {
  return (
    <svg viewBox="0 0 24 24" fill="none" className="w-6 h-6" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
      <path d="M4 20h16" />
      <path d="M7 17l10-10 3 3-10 10H7v-3z" />
      <path d="M14 6l3 3" />
    </svg>
  );
}

function IconCleanup() {
  return (
    <svg viewBox="0 0 24 24" fill="none" className="w-6 h-6" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
      <path d="M6 20l3-14" />
      <path d="M15 6c2 2 3 4 3 6 0 4-3 8-7 8-2 0-4-1-5-3" />
      <path d="M10 7c1-2 3-3 5-3" />
    </svg>
  );
}

function IconLighting() {
  return (
    <svg viewBox="0 0 24 24" fill="none" className="w-6 h-6" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
      <path d="M9 21h6" />
      <path d="M12 3a6 6 0 00-4 10.6V16h8v-2.4A6 6 0 0012 3z" />
      <path d="M9 16h6" />
    </svg>
  );
}

function IconPhone() {
  return (
    <svg viewBox="0 0 24 24" fill="none" className="w-5 h-5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07 19.5 19.5 0 01-6-6A19.79 19.79 0 012.12 4.18 2 2 0 014.11 2h3a2 2 0 012 1.72c.127.96.361 1.903.7 2.81a2 2 0 01-.45 2.11L8.09 9.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0122 16.92z" />
    </svg>
  );
}

function IconMail() {
  return (
    <svg viewBox="0 0 24 24" fill="none" className="w-5 h-5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
      <polyline points="22,6 12,13 2,6" />
    </svg>
  );
}

function IconPin() {
  return (
    <svg viewBox="0 0 24 24" fill="none" className="w-5 h-5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M21 10c0 7-9 13-9 13S3 17 3 10a9 9 0 0118 0z" />
      <circle cx="12" cy="10" r="3" />
    </svg>
  );
}

function IconCheck() {
  return (
    <svg viewBox="0 0 24 24" fill="none" className="w-5 h-5" stroke="currentColor" strokeWidth="2.25" strokeLinecap="round" strokeLinejoin="round">
      <path d="M20 6L9 17l-5-5" />
    </svg>
  );
}

function useReveal() {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          el.classList.add('revealed');
          observer.disconnect();
        }
      },
      { threshold: 0.12 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return ref;
}

function RevealSection({
  id,
  className,
  children,
}: {
  id?: string;
  className?: string;
  children: React.ReactNode;
}) {
  const ref = useReveal();
  return (
    <section ref={ref as React.Ref<HTMLElement>} id={id} className={`reveal ${className ?? ''}`}>
      {children}
    </section>
  );
}

const services = [
  {
    title: 'Lawn Maintenance',
    description: 'Reliable mowing, edging, trimming, and routine care to keep your yard sharp week after week.',
    Icon: IconLawn,
  },
  {
    title: 'Landscape Design',
    description: 'Clean flower beds, planting, and layout improvements that elevate curb appeal without overcomplicating the yard.',
    Icon: IconDesign,
  },
  {
    title: 'Seasonal Cleanup',
    description: 'Leaf removal, mulching, debris haul-off, and reset work that makes properties feel fresh again.',
    Icon: IconCleanup,
  },
  {
    title: 'Holiday Lighting',
    description: 'Festive, polished holiday lighting for homes and businesses with a professional install and take-down.',
    Icon: IconLighting,
  },
];

const proofPoints = [
  { value: '10+', label: 'Years Serving' },
  { value: '500+', label: 'Happy Customers' },
  { value: '100%', label: 'Focus on Quality' },
];

const lawnGallery = [
  { src: '/gallery/landscaping-1.jpg', caption: 'Suburban Lawn Maintenance' },
  { src: '/gallery/landscaping-2.jpg', caption: 'Commercial Lawn Work' },
  { src: '/gallery/landscaping-3.jpg', caption: 'Mowed Lawn & Landscape Beds' },
];

const lightingGallery = [
  { src: '/gallery/lighting-commercial-1.jpg', caption: 'Commercial Holiday Display' },
  { src: '/gallery/lighting-commercial-2.jpg', caption: 'Business Entrance Lighting' },
  { src: '/gallery/lighting-building.jpg', caption: 'Corporate Holiday Decor' },
  { src: '/gallery/lighting-residential-1.jpg', caption: 'Residential Holiday Lights' },
  { src: '/gallery/lighting-residential-3.jpg', caption: 'Multi-Color Home Display' },
  { src: '/gallery/lighting-landscape.jpg', caption: 'Outdoor Holiday Scene' },
];

const steps = [
  {
    title: 'Request a quote',
    text: 'Call or email us with your address, service need, and timeframe. We keep it simple and responsive.',
  },
  {
    title: 'Get a clear plan',
    text: 'We recommend the right service package and schedule it around your property goals and budget.',
  },
  {
    title: 'Enjoy the result',
    text: 'We show up, complete the work carefully, and leave your yard looking clean and professionally finished.',
  },
];

export default function HomePage() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeTab, setActiveTab] = useState<'lawn' | 'lighting'>('lawn');
  const heroVideoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 56);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (heroVideoRef.current) {
      heroVideoRef.current.playbackRate = 0.78;
    }
  }, []);

  return (
    <div className="min-h-screen bg-[#07150f] text-white selection:bg-amber-400/30 selection:text-white">
      <nav
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled ? 'bg-white/95 text-stone-900 backdrop-blur-xl shadow-lg border-b border-stone-200/70' : 'bg-transparent text-white'
        }`}
      >
        <div className="max-w-6xl mx-auto px-4 h-16 flex items-center justify-between">
          <a href="#top" className="flex items-center gap-3">
            <Image
              src="/cota-logo.jpg"
              alt="Total Lawn Care logo"
              width={52}
              height={52}
              className="h-10 w-10 rounded-2xl border border-amber-400/80 object-contain bg-white/5 p-1 shadow-sm"
            />
            <div className="hidden sm:block leading-tight">
              <div className="font-display font-bold text-sm">Total Lawn Care</div>
              <div className="text-[11px] uppercase tracking-[0.22em] opacity-70">Walker, LA</div>
            </div>
          </a>

          <div className="hidden md:flex items-center gap-7">
            {['Services', 'Gallery', 'Process', 'Contact'].map((item) => (
              <a
                key={item}
                href={`#${item.toLowerCase()}`}
                className={`text-sm font-medium transition-colors ${scrolled ? 'text-stone-700 hover:text-amber-600' : 'text-white/85 hover:text-amber-300'}`}
              >
                {item}
              </a>
            ))}
            <a
              href="tel:2253043842"
              className="inline-flex items-center gap-2 rounded-full bg-amber-500 px-4 py-2 text-sm font-semibold text-white shadow-lg shadow-amber-900/20 transition hover:bg-amber-400"
            >
              <IconPhone />
              (225) 304-3842
            </a>
          </div>

          <button
            onClick={() => setMenuOpen((v) => !v)}
            className={`md:hidden transition-colors ${scrolled ? 'text-stone-900' : 'text-white'}`}
            aria-label="Toggle menu"
          >
            <svg viewBox="0 0 24 24" fill="none" className="w-6 h-6" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
              {menuOpen ? (
                <>
                  <line x1="6" y1="6" x2="18" y2="18" />
                  <line x1="18" y1="6" x2="6" y2="18" />
                </>
              ) : (
                <>
                  <line x1="3" y1="6" x2="21" y2="6" />
                  <line x1="3" y1="12" x2="21" y2="12" />
                  <line x1="3" y1="18" x2="21" y2="18" />
                </>
              )}
            </svg>
          </button>
        </div>

        {menuOpen && (
          <div className="md:hidden bg-white text-stone-900 border-t border-stone-200 shadow-xl">
            <div className="flex flex-col px-4 py-4 gap-3">
              {['Services', 'Gallery', 'Process', 'Contact'].map((item) => (
                <a
                  key={item}
                  href={`#${item.toLowerCase()}`}
                  onClick={() => setMenuOpen(false)}
                  className="text-stone-700 font-medium hover:text-amber-600 transition-colors"
                >
                  {item}
                </a>
              ))}
              <a
                href="tel:2253043842"
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-amber-500 px-4 py-3 font-semibold text-white"
              >
                <IconPhone />
                Call (225) 304-3842
              </a>
            </div>
          </div>
        )}
      </nav>

      <main id="top">
        <section className="relative min-h-[100svh] overflow-hidden pt-14 sm:pt-16">
          <video
            ref={heroVideoRef}
            autoPlay
            loop
            muted
            playsInline
            className="absolute inset-0 h-full w-full object-cover"
          >
            <source src="/hero-video-slow.mp4" type="video/mp4" />
          </video>
          <div className="absolute inset-0 bg-[#050d09]/72 sm:bg-[#050d09]/62" />
          <div className="absolute inset-0 bg-gradient-to-b from-black/55 via-black/30 to-[#07150f]/90 sm:from-[#09170f]/35 sm:via-transparent sm:to-[#07150f]/90" />

          <div className="hero-ambient">
            <div className="hero-orb one" />
            <div className="hero-orb two" />
            <div className="hero-orb three" />
            <div className="hero-sheen" />
          </div>

          <div className="relative z-10 max-w-6xl mx-auto px-4 py-14 sm:py-16 lg:py-20">
            <div className="grid lg:grid-cols-[1.15fr_0.85fr] gap-8 lg:gap-10 items-center min-h-[calc(100svh-7rem)]">
              <div className="max-w-2xl flex flex-col items-center text-center sm:items-start sm:text-left rounded-[2rem] border border-white/10 bg-black/30 p-4 sm:p-5 backdrop-blur-lg shadow-2xl sm:rounded-none sm:border-0 sm:bg-transparent sm:p-0 sm:backdrop-blur-0 sm:shadow-none">
                <div className="inline-flex w-fit items-center justify-center gap-2 self-center mx-auto sm:mx-0 rounded-full border border-white/15 bg-white/10 backdrop-blur-md px-3 py-1.5 text-[10px] sm:text-[11px] uppercase tracking-[0.22em] text-white/80 shadow-lg mb-5 sm:mb-6">
                  <span className="h-2 w-2 rounded-full bg-amber-400 shadow-[0_0_16px_rgba(245,158,11,0.8)]" />
                  Premium local service, done right
                </div>

                <p className="text-amber-300 font-semibold tracking-[0.3em] uppercase text-[11px] sm:text-xs mb-4">
                  Walker, LA
                </p>
                <h1 className="font-display text-4xl sm:text-6xl md:text-7xl font-bold leading-[1.05] drop-shadow-2xl">
                  Total Lawn Care
                </h1>
                <p className="mt-5 text-base sm:text-lg md:text-xl text-white/84 max-w-xl leading-relaxed">
                  Premium lawn care, landscaping, cleanup, and lighting — done right, every time.
                </p>

                <div className="mt-7 grid grid-cols-2 gap-2 text-[10px] font-semibold uppercase tracking-[0.12em] text-white/85 sm:flex sm:flex-wrap sm:gap-3 sm:text-[13px] sm:tracking-[0.18em]">
                  {['Mowing', 'Cleanup', 'Design', 'Lighting'].map((item) => (
                    <span key={item} className="rounded-full border border-white/15 bg-white/8 px-3 py-2 text-center leading-none backdrop-blur-md shadow-sm sm:px-4 sm:py-2">
                      {item}
                    </span>
                  ))}
                </div>

                <div className="mt-8 flex flex-col sm:flex-row gap-4">
                  <a
                    href="tel:2253043842"
                    className="inline-flex items-center justify-center gap-3 rounded-xl bg-amber-500 px-7 py-4 text-base font-semibold text-white shadow-xl shadow-amber-900/20 transition hover:-translate-y-0.5 hover:bg-amber-400"
                  >
                    <IconPhone />
                    Call (225) 304-3842
                  </a>
                  <a
                    href="#contact"
                    className="inline-flex items-center justify-center rounded-xl border border-white/28 bg-white/8 px-7 py-4 text-base font-semibold text-white backdrop-blur-md transition hover:bg-white/12 hover:border-white/45"
                  >
                    Get Free Estimate
                  </a>
                </div>
              </div>

              <div className="relative lg:justify-self-end">
                <div className="rounded-[2rem] border border-white/15 bg-white/10 p-5 shadow-2xl backdrop-blur-xl lg:w-[430px]">
                  <div className="rounded-[1.5rem] bg-[#06110b]/70 p-5 sm:p-6 border border-white/8">
                    <div className="flex items-center gap-3 mb-5">
                      <Image
                        src="/cota-logo.jpg"
                        alt="Total Lawn Care logo"
                        width={72}
                        height={72}
                        className="h-14 w-14 rounded-2xl border border-amber-400/70 object-contain bg-white/5 p-1"
                      />
                      <div>
                        <div className="text-sm uppercase tracking-[0.24em] text-amber-300/90">Why customers call</div>
                        <div className="text-xl font-display font-bold">Reliable, clean, and local</div>
                      </div>
                    </div>

                    <div className="space-y-3 text-sm text-white/82">
                      {[
                        'Friendly service with fast response times',
                        'Clean edges, crisp lines, professional finish',
                        'Great fit for homes and small businesses',
                      ].map((item) => (
                        <div key={item} className="flex items-start gap-3 rounded-xl border border-white/8 bg-white/5 px-4 py-3">
                          <span className="mt-0.5 inline-flex h-5 w-5 items-center justify-center rounded-full bg-amber-400/15 text-amber-300">
                            <IconCheck />
                          </span>
                          <span>{item}</span>
                        </div>
                      ))}
                    </div>

                    <div className="mt-5 grid grid-cols-3 gap-3">
                      {proofPoints.map((point) => (
                        <div key={point.label} className="rounded-2xl border border-white/8 bg-white/5 px-3 py-4 text-center">
                          <div className="font-display text-2xl font-bold text-amber-300">{point.value}</div>
                          <div className="mt-1 text-[11px] uppercase tracking-[0.16em] text-white/55 leading-tight">{point.label}</div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="absolute -bottom-6 -left-4 hidden sm:block rounded-2xl border border-white/15 bg-white/10 px-4 py-3 text-sm text-white/85 shadow-xl backdrop-blur-md">
                  Fast quotes for Walker and surrounding areas
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="bg-[#0d1f15] border-y border-white/8">
          <div className="max-w-6xl mx-auto px-4 py-8 grid grid-cols-1 sm:grid-cols-3 gap-4">
            {proofPoints.map((point) => (
              <div key={point.label} className="rounded-2xl border border-white/10 bg-white/5 px-5 py-5 text-center backdrop-blur-sm">
                <div className="font-display text-4xl font-bold text-amber-300">{point.value}</div>
                <div className="mt-2 text-sm uppercase tracking-[0.18em] text-white/65">{point.label}</div>
              </div>
            ))}
          </div>
        </section>

        <RevealSection id="services" className="bg-[#f7f4ee] text-stone-900 px-4 py-24">
          <div className="max-w-6xl mx-auto">
            <div className="text-center max-w-2xl mx-auto mb-14">
              <p className="text-amber-600 font-semibold uppercase tracking-[0.24em] text-xs mb-3">Services</p>
              <h2 className="font-display text-4xl sm:text-5xl font-bold text-forest-950">A tighter, more premium service presentation</h2>
              <p className="mt-4 text-stone-600 leading-relaxed">
                Keep the offer clear: four services, short descriptions, and a design that feels polished instead of crowded.
              </p>
            </div>

            <div className="grid md:grid-cols-2 xl:grid-cols-4 gap-6 stagger-children reveal revealed">
              {services.map(({ title, description, Icon }) => (
                <div key={title} className="rounded-3xl bg-white p-7 shadow-[0_10px_30px_rgba(10,40,25,0.08)] border border-stone-100 hover:-translate-y-1 hover:shadow-[0_16px_40px_rgba(10,40,25,0.12)] transition-all">
                  <div className="mb-5 inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-forest-900 text-white shadow-lg shadow-forest-950/10">
                    <Icon />
                  </div>
                  <h3 className="font-display text-2xl font-bold text-forest-950 mb-3">{title}</h3>
                  <p className="text-stone-600 leading-relaxed text-sm">{description}</p>
                </div>
              ))}
            </div>
          </div>
        </RevealSection>

        <RevealSection id="gallery" className="bg-white text-stone-900 px-4 py-24">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-10">
              <p className="text-amber-600 font-semibold uppercase tracking-[0.24em] text-xs mb-3">Gallery</p>
              <h2 className="font-display text-4xl sm:text-5xl font-bold text-forest-950">Curated work, not oversized clutter</h2>
              <p className="mt-4 text-stone-600 max-w-2xl mx-auto leading-relaxed">
                Smaller, stronger image blocks make the site feel more premium and easier to scan on mobile.
              </p>
            </div>

            <div className="mx-auto inline-flex rounded-2xl border border-stone-200 bg-stone-50 p-1 shadow-sm mb-8">
              <button
                onClick={() => setActiveTab('lawn')}
                className={`rounded-xl px-5 py-2.5 text-sm font-semibold transition-all ${activeTab === 'lawn' ? 'bg-forest-900 text-white shadow' : 'text-stone-600 hover:text-stone-900'}`}
              >
                Lawn & Landscaping
              </button>
              <button
                onClick={() => setActiveTab('lighting')}
                className={`rounded-xl px-5 py-2.5 text-sm font-semibold transition-all ${activeTab === 'lighting' ? 'bg-forest-900 text-white shadow' : 'text-stone-600 hover:text-stone-900'}`}
              >
                Holiday Lighting
              </button>
            </div>

            {activeTab === 'lawn' ? (
              <div className="grid md:grid-cols-3 gap-5">
                {lawnGallery.map((item) => (
                  <div key={item.src} className="group overflow-hidden rounded-3xl shadow-[0_12px_30px_rgba(10,40,25,0.12)] border border-stone-100">
                    <Image src={item.src} alt={item.caption} width={700} height={500} className="h-72 w-full object-cover transition-transform duration-500 group-hover:scale-[1.04]" />
                    <div className="bg-forest-950 px-5 py-4 text-white">
                      <div className="text-xs uppercase tracking-[0.18em] text-amber-300/90 mb-1">Project</div>
                      <div className="font-medium">{item.caption}</div>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-5">
                {lightingGallery.map((item) => (
                  <div key={item.src} className="group overflow-hidden rounded-3xl shadow-[0_12px_30px_rgba(10,40,25,0.12)] border border-stone-100">
                    <Image src={item.src} alt={item.caption} width={700} height={500} className="h-72 w-full object-cover transition-transform duration-500 group-hover:scale-[1.04]" />
                    <div className="bg-forest-950 px-5 py-4 text-white">
                      <div className="text-xs uppercase tracking-[0.18em] text-amber-300/90 mb-1">Holiday</div>
                      <div className="font-medium">{item.caption}</div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </RevealSection>

        <RevealSection id="process" className="bg-[#0f2418] px-4 py-24">
          <div className="max-w-6xl mx-auto">
            <div className="grid lg:grid-cols-[0.8fr_1.2fr] gap-10 items-start">
              <div>
                <p className="text-amber-300 font-semibold uppercase tracking-[0.24em] text-xs mb-3">Process</p>
                <h2 className="font-display text-4xl sm:text-5xl font-bold leading-tight">Simple to understand. Easy to hire.</h2>
                <p className="mt-4 text-white/75 leading-relaxed max-w-xl">
                  For a local service site, clarity beats spectacle. This section is built to make the next step obvious.
                </p>
              </div>

              <div className="grid gap-4">
                {steps.map((step, index) => (
                  <div key={step.title} className="rounded-3xl border border-white/10 bg-white/6 p-6 backdrop-blur-sm shadow-[0_14px_36px_rgba(0,0,0,0.12)]">
                    <div className="flex items-start gap-4">
                      <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-amber-400 text-forest-950 font-display font-bold">
                        {index + 1}
                      </div>
                      <div>
                        <h3 className="font-display text-2xl font-bold text-white">{step.title}</h3>
                        <p className="mt-2 text-white/72 leading-relaxed">{step.text}</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </RevealSection>

        <RevealSection id="contact" className="bg-[#f7f4ee] text-stone-900 px-4 py-24">
          <div className="max-w-6xl mx-auto">
            <div className="text-center max-w-2xl mx-auto mb-14">
              <p className="text-amber-600 font-semibold uppercase tracking-[0.24em] text-xs mb-3">Contact</p>
              <h2 className="font-display text-4xl sm:text-5xl font-bold text-forest-950">Ready to make it real?</h2>
              <p className="mt-4 text-stone-600 leading-relaxed">
                Designed to feel like a premium local brand and convert better on phone and desktop.
              </p>
            </div>

            <div className="grid lg:grid-cols-2 gap-6">
              <div className="rounded-3xl bg-forest-950 p-8 sm:p-10 text-white shadow-[0_20px_50px_rgba(10,40,25,0.18)]">
                <h3 className="font-display text-3xl font-bold text-amber-300 mb-6">Contact Information</h3>
                <div className="space-y-4 text-white/86">
                  <a href="tel:2253043842" className="flex items-center gap-4 rounded-2xl border border-white/8 bg-white/5 px-4 py-4 transition hover:bg-white/8">
                    <span className="rounded-xl bg-white/10 p-2"><IconPhone /></span>
                    <span className="text-base font-medium">(225) 304-3842</span>
                  </a>
                  <a href="mailto:justin.total@yahoo.com" className="flex items-center gap-4 rounded-2xl border border-white/8 bg-white/5 px-4 py-4 transition hover:bg-white/8">
                    <span className="rounded-xl bg-white/10 p-2"><IconMail /></span>
                    <span className="text-base font-medium">justin.total@yahoo.com</span>
                  </a>
                  <div className="flex items-center gap-4 rounded-2xl border border-white/8 bg-white/5 px-4 py-4">
                    <span className="rounded-xl bg-white/10 p-2"><IconPin /></span>
                    <span className="text-base font-medium">Walker, LA</span>
                  </div>
                </div>
              </div>

              <div className="rounded-3xl bg-white p-8 sm:p-10 shadow-[0_12px_35px_rgba(10,40,25,0.12)] border border-stone-100">
                <h3 className="font-display text-3xl font-bold text-forest-950 mb-5">Service Area</h3>
                <ul className="space-y-3 text-stone-600">
                  {['Walker, LA', 'Denham Springs', 'Livingston Parish', 'East Baton Rouge Parish', 'Surrounding Areas'].map((area) => (
                    <li key={area} className="flex items-center gap-3">
                      <span className="inline-flex h-5 w-5 items-center justify-center rounded-full bg-amber-400/15 text-amber-600">
                        <IconCheck />
                      </span>
                      <span>{area}</span>
                    </li>
                  ))}
                </ul>
                <a
                  href="tel:2253043842"
                  className="mt-8 inline-flex items-center gap-3 rounded-xl bg-amber-500 px-7 py-4 text-base font-semibold text-white shadow-lg shadow-amber-900/15 transition hover:bg-amber-400"
                >
                  <IconPhone />
                  Call for a Free Estimate
                </a>
              </div>
            </div>
          </div>
        </RevealSection>
      </main>

      <footer className="bg-[#07150f] text-white border-t border-white/8 px-4 py-14">
        <div className="max-w-6xl mx-auto grid md:grid-cols-3 gap-10">
          <div>
            <div className="flex items-center gap-3 mb-4">
              <Image src="/cota-logo.jpg" alt="Total Lawn Care logo" width={48} height={48} className="h-12 w-12 rounded-2xl border border-amber-400/70 object-contain bg-white/5 p-1" />
              <div>
                <div className="font-display font-bold text-lg text-amber-300">Total Lawn Care</div>
                <div className="text-xs uppercase tracking-[0.2em] text-white/55">Walker, LA</div>
              </div>
            </div>
            <p className="text-sm text-white/65 leading-relaxed">
              Professional lawn care, landscaping, cleanup, and holiday lighting in Walker and nearby areas.
            </p>
            <a
              href="https://nexgenlabs.dev/"
              target="_blank"
              rel="noreferrer"
              className="mt-5 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-2 text-xs font-semibold tracking-wide text-stone-300 transition-all hover:border-cyan-400/40 hover:bg-white/8 hover:text-white"
            >
              <span className="inline-flex h-5 w-5 items-center justify-center rounded-md bg-gradient-to-br from-cyan-400 via-blue-500 to-purple-500 text-[10px] text-white shadow-sm">✦</span>
              <span>Powered by</span>
              <span className="bg-gradient-to-r from-cyan-300 via-blue-400 to-purple-400 bg-clip-text text-transparent">NexGen Labs</span>
            </a>
          </div>

          <div>
            <h4 className="font-display font-semibold text-white mb-4 text-sm uppercase tracking-widest">Quick Links</h4>
            <ul className="space-y-2 text-sm text-white/65">
              {['Services', 'Gallery', 'Process', 'Contact'].map((item) => (
                <li key={item}>
                  <a href={`#${item.toLowerCase()}`} className="hover:text-amber-300 transition-colors">
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-display font-semibold text-white mb-4 text-sm uppercase tracking-widest">Contact</h4>
            <div className="space-y-2 text-sm text-white/65">
              <a href="tel:2253043842" className="block hover:text-amber-300 transition-colors">(225) 304-3842</a>
              <a href="mailto:justin.total@yahoo.com" className="block hover:text-amber-300 transition-colors">justin.total@yahoo.com</a>
              <p>Walker, LA</p>
            </div>
          </div>
        </div>

        <div className="max-w-6xl mx-auto mt-10 pt-6 border-t border-white/8 text-center text-white/45 text-xs">
          &copy; 2026 Total Lawn Care &amp; Landscaping LLC. All rights reserved.
        </div>
      </footer>
    </div>
  );
}
