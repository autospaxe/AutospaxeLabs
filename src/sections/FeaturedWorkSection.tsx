import { useRef, useLayoutEffect } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowUpRight, Layers, Box } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const FeaturedWorkSection = () => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const cardRef = useRef<HTMLDivElement>(null);
  const imageRef = useRef<HTMLImageElement>(null);
  const titleRef = useRef<HTMLDivElement>(null);
  const satelliteRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const section = sectionRef.current;
    const card = cardRef.current;
    const image = imageRef.current;
    const title = titleRef.current;
    const satellite = satelliteRef.current;
    const ring = ringRef.current;

    if (!section || !card || !image || !title || !satellite || !ring) return;

    const ctx = gsap.context(() => {
      const scrollTl = gsap.timeline({
        scrollTrigger: {
          trigger: section,
          start: 'top top',
          end: '+=140%',
          pin: true,
          scrub: 0.6,
        },
      });

      // Phase 1 (0% - 30%): Entrance
      scrollTl.fromTo(
        card,
        { y: '110vh', scale: 0.92, opacity: 0 },
        { y: 0, scale: 1, opacity: 1, ease: 'none' },
        0
      );

      scrollTl.fromTo(
        image,
        { scale: 1.08 },
        { scale: 1, ease: 'none' },
        0
      );

      scrollTl.fromTo(
        title,
        { x: '-12vw', opacity: 0 },
        { x: 0, opacity: 1, ease: 'none' },
        0.1
      );

      scrollTl.fromTo(
        satellite,
        { x: '30vw', y: '-20vh', opacity: 0 },
        { x: 0, y: 0, opacity: 1, ease: 'none' },
        0.12
      );

      scrollTl.fromTo(
        ring,
        { scale: 0.6, opacity: 0 },
        { scale: 1, opacity: 0.9, ease: 'none' },
        0.14
      );

      // Phase 2 (30% - 70%): Settle

      // Phase 3 (70% - 100%): Exit
      scrollTl.fromTo(
        card,
        { y: 0, opacity: 1 },
        { y: '-40vh', opacity: 0, ease: 'power2.in' },
        0.7
      );

      scrollTl.fromTo(
        satellite,
        { x: 0, y: 0, opacity: 1 },
        { x: '18vw', y: '-10vh', opacity: 0, ease: 'power2.in' },
        0.72
      );

      scrollTl.fromTo(
        title,
        { y: 0, opacity: 1 },
        { y: '10vh', opacity: 0, ease: 'power2.in' },
        0.74
      );
    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="featured-work"
      className="section-pinned flex items-center justify-center z-40"
    >
      {/* Large showcase card */}
      <div
        ref={cardRef}
        className="absolute left-1/2 top-[52%] -translate-x-1/2 -translate-y-1/2 w-[86vw] max-w-[1400px] h-[62vh] min-h-[500px] rounded-[22px] overflow-hidden"
        style={{
          boxShadow: '0 28px 80px rgba(0,0,0,0.55), 0 0 60px rgba(41,185,246,0.1)',
        }}
      >
        {/* Background image */}
        <img
          ref={imageRef}
          src="/space-station.jpg"
          alt="Space Station Interior"
          className="absolute inset-0 w-full h-full object-cover"
        />

        {/* Gradient overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#07080B] via-[#07080B]/60 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#07080B]/80 via-transparent to-transparent" />

        {/* Content */}
        <div
          ref={titleRef}
          className="absolute bottom-[14%] left-[5%] max-w-[500px]"
        >
          {/* Category label */}
          <p className="font-mono text-xs text-[#29B9F6] uppercase tracking-[0.2em] mb-3">
            Featured Project
          </p>

          {/* Title */}
          <h2 className="text-[clamp(28px,3vw,48px)] font-bold text-[#F2F5F9] mb-4">
            Orbit UI — Design System
          </h2>

          {/* Description */}
          <p className="text-[clamp(13px,1vw,16px)] text-[#A7B1C5] leading-relaxed mb-6">
            A modular interface kit for a space-tech platform. Built for speed, tested for readability.
          </p>

          {/* CTA Link */}
          <button className="group flex items-center gap-2 text-[#29B9F6] font-medium text-sm hover:underline underline-offset-4">
            View case study
            <ArrowUpRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </button>
        </div>

        {/* Decorative corner element */}
        <div className="absolute top-6 right-6 flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-[#29B9F6] animate-pulse" />
          <span className="font-mono text-xs text-[#A7B1C5]">LIVE</span>
        </div>
      </div>

      {/* Satellite info bubble */}
      <div
        ref={satelliteRef}
        className="absolute right-[6vw] top-[18vh] w-[220px] glass-card p-5"
      >
        <div className="space-y-4">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <Layers className="w-4 h-4 text-[#29B9F6]" />
              <span className="font-mono text-xs text-[#A7B1C5] uppercase tracking-wider">
                Stack
              </span>
            </div>
            <p className="text-sm text-[#F2F5F9]">React / Three.js / GSAP</p>
          </div>

          <div className="h-px bg-[rgba(242,245,249,0.08)]" />

          <div>
            <div className="flex items-center gap-2 mb-1">
              <Box className="w-4 h-4 text-[#29B9F6]" />
              <span className="font-mono text-xs text-[#A7B1C5] uppercase tracking-wider">
                Deliverables
              </span>
            </div>
            <p className="text-sm text-[#F2F5F9]">Components + Docs</p>
          </div>
        </div>

        {/* Decorative dot */}
        <div className="absolute -top-1 -right-1 w-3 h-3 rounded-full bg-[#29B9F6]" />
      </div>

      {/* Accent ring */}
      <div
        ref={ringRef}
        className="absolute right-[10vw] top-[26vh] w-[120px] h-[120px] border-2 border-[#29B9F6]/30 rounded-full slow-rotate"
      />
    </section>
  );
};

export default FeaturedWorkSection;
