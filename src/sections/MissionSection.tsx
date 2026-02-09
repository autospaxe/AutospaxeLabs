import { useRef, useLayoutEffect } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Quote } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const MissionSection = () => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const cardRef = useRef<HTMLDivElement>(null);
  const labelRef = useRef<HTMLParagraphElement>(null);
  const quoteRef = useRef<HTMLParagraphElement>(null);
  const supportRef = useRef<HTMLParagraphElement>(null);

  useLayoutEffect(() => {
    const section = sectionRef.current;
    const card = cardRef.current;
    const label = labelRef.current;
    const quote = quoteRef.current;
    const support = supportRef.current;

    if (!section || !card || !label || !quote || !support) return;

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
        { y: '100vh', opacity: 0 },
        { y: 0, opacity: 1, ease: 'none' },
        0
      );

      scrollTl.fromTo(
        label,
        { y: -20, opacity: 0 },
        { y: 0, opacity: 1, ease: 'none' },
        0.08
      );

      scrollTl.fromTo(
        quote,
        { y: 40, opacity: 0 },
        { y: 0, opacity: 1, ease: 'none' },
        0.12
      );

      scrollTl.fromTo(
        support,
        { y: 20, opacity: 0 },
        { y: 0, opacity: 1, ease: 'none' },
        0.18
      );

      // Phase 2 (30% - 70%): Settle - hold positions

      // Phase 3 (70% - 100%): Exit
      scrollTl.fromTo(
        card,
        { y: 0, opacity: 1 },
        { y: '-35vh', opacity: 0, ease: 'power2.in' },
        0.7
      );

      scrollTl.fromTo(
        quote,
        { x: 0, opacity: 1 },
        { x: '10vw', opacity: 0, ease: 'power2.in' },
        0.72
      );
    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="section-pinned flex items-center justify-center z-20"
    >
      {/* Center Statement Card */}
      <div
        ref={cardRef}
        className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[72vw] max-w-[1000px] h-[44vh] min-h-[350px] glass-card flex flex-col items-center justify-center px-8 lg:px-16"
      >
        {/* Label */}
        <p
          ref={labelRef}
          className="font-mono text-xs text-[#29B9F6] uppercase tracking-[0.2em] mb-8"
        >
          Mission Statement
        </p>

        {/* Quote icon */}
        <Quote className="w-8 h-8 text-[#29B9F6]/30 mb-6" />

        {/* Quote text */}
        <p
          ref={quoteRef}
          className="text-[clamp(20px,2.5vw,36px)] font-medium text-[#F2F5F9] text-center leading-[1.4] max-w-[800px] mb-6"
        >
          We turn complex ideas into calm, confident digital experiences—built to perform under pressure.
        </p>

        {/* Supporting line */}
        <p
          ref={supportRef}
          className="text-[clamp(13px,1vw,16px)] text-[#A7B1C5] text-center max-w-[600px]"
        >
          From landing pages to product UI, we design with precision and ship with intent.
        </p>

        {/* Decorative line */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 w-16 h-px bg-gradient-to-r from-transparent via-[#29B9F6]/50 to-transparent" />
      </div>

      {/* Background starfield enhancement */}
      <div className="absolute inset-0 opacity-30">
        <div className="absolute top-[20%] left-[15%] w-1 h-1 bg-white rounded-full animate-pulse" />
        <div className="absolute top-[30%] right-[20%] w-1.5 h-1.5 bg-white rounded-full animate-pulse" style={{ animationDelay: '0.5s' }} />
        <div className="absolute bottom-[25%] left-[25%] w-1 h-1 bg-white rounded-full animate-pulse" style={{ animationDelay: '1s' }} />
        <div className="absolute top-[60%] right-[15%] w-1 h-1 bg-[#29B9F6] rounded-full animate-pulse" style={{ animationDelay: '1.5s' }} />
      </div>
    </section>
  );
};

export default MissionSection;
