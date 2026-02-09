import { useRef, useLayoutEffect } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Users, Globe } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const StudioSection = () => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const cardRef = useRef<HTMLDivElement>(null);
  const imageRef = useRef<HTMLImageElement>(null);
  const textRef = useRef<HTMLDivElement>(null);
  const badgeRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const section = sectionRef.current;
    const card = cardRef.current;
    const image = imageRef.current;
    const text = textRef.current;
    const badge = badgeRef.current;

    if (!section || !card || !image || !text || !badge) return;

    const ctx = gsap.context(() => {
      const scrollTl = gsap.timeline({
        scrollTrigger: {
          trigger: section,
          start: 'top top',
          end: '+=130%',
          pin: true,
          scrub: 0.6,
        },
      });

      // Phase 1 (0% - 30%): Entrance
      scrollTl.fromTo(
        card,
        { y: '110vh', scale: 0.94, opacity: 0 },
        { y: 0, scale: 1, opacity: 1, ease: 'none' },
        0
      );

      scrollTl.fromTo(
        image,
        { scale: 1.06 },
        { scale: 1, ease: 'none' },
        0
      );

      scrollTl.fromTo(
        text,
        { y: '10vh', opacity: 0 },
        { y: 0, opacity: 1, ease: 'none' },
        0.14
      );

      scrollTl.fromTo(
        badge,
        { x: '20vw', opacity: 0 },
        { x: 0, opacity: 1, ease: 'none' },
        0.16
      );

      // Phase 2 (30% - 70%): Settle

      // Phase 3 (70% - 100%): Exit
      scrollTl.fromTo(
        card,
        { y: 0, opacity: 1 },
        { y: '-30vh', opacity: 0, ease: 'power2.in' },
        0.7
      );

      scrollTl.fromTo(
        badge,
        { y: 0, opacity: 1 },
        { y: '-10vh', opacity: 0, ease: 'power2.in' },
        0.72
      );
    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="studio"
      className="section-pinned flex items-center justify-center z-[60]"
    >
      {/* Large photo card */}
      <div
        ref={cardRef}
        className="absolute left-1/2 top-[52%] -translate-x-1/2 -translate-y-1/2 w-[86vw] max-w-[1400px] h-[62vh] min-h-[500px] rounded-[22px] overflow-hidden"
        style={{
          boxShadow: '0 28px 80px rgba(0,0,0,0.55), 0 0 60px rgba(41,185,246,0.08)',
        }}
      >
        {/* Background image */}
        <img
          ref={imageRef}
          src="/astronaut-workspace.jpg"
          alt="Astronaut in workspace"
          className="absolute inset-0 w-full h-full object-cover"
        />

        {/* Gradient overlays */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#07080B] via-[#07080B]/50 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#07080B]/90 via-[#07080B]/40 to-transparent" />

        {/* Text overlay */}
        <div
          ref={textRef}
          className="absolute bottom-[18%] left-[5%] max-w-[500px]"
        >
          <h2 className="text-[clamp(28px,3vw,48px)] font-bold text-[#F2F5F9] mb-4">
            Small team. Big orbit.
          </h2>
          <p className="text-[clamp(13px,1vw,16px)] text-[#A7B1C5] leading-relaxed">
            Designers and engineers who care about details—typography, motion, performance, and clarity.
          </p>
        </div>

        {/* Decorative element */}
        <div className="absolute top-6 left-6 flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-[#29B9F6]" />
          <span className="font-mono text-xs text-[#A7B1C5]">LUNAR BASE ALPHA</span>
        </div>
      </div>

      {/* Floating badge */}
      <div
        ref={badgeRef}
        className="absolute right-[6vw] top-[18vh] w-[180px] glass-card p-4"
      >
        <div className="space-y-3">
          <div className="flex items-center gap-2">
            <Users className="w-4 h-4 text-[#29B9F6]" />
            <div>
              <p className="font-mono text-xs text-[#A7B1C5]">Team</p>
              <p className="text-sm text-[#F2F5F9]">4 people</p>
            </div>
          </div>

          <div className="h-px bg-[rgba(242,245,249,0.08)]" />

          <div className="flex items-center gap-2">
            <Globe className="w-4 h-4 text-[#29B9F6]" />
            <div>
              <p className="font-mono text-xs text-[#A7B1C5]">Timezone</p>
              <p className="text-sm text-[#F2F5F9]">UTC±0 friendly</p>
            </div>
          </div>
        </div>
      </div>

      {/* Decorative rings */}
      <div className="absolute left-[8%] top-[30%] w-20 h-20 border border-[#29B9F6]/10 rounded-full slow-rotate" />
      <div className="absolute right-[15%] bottom-[20%] w-12 h-12 border border-[#29B9F6]/5 rounded-full slow-rotate" style={{ animationDirection: 'reverse' }} />
    </section>
  );
};

export default StudioSection;
