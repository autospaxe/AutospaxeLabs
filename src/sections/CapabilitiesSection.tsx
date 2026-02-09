import { useRef, useLayoutEffect } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  Layers,
  Monitor,
  Code2,
  Lightbulb,
  FileText,
  Rocket,
} from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const capabilities = [
  {
    icon: Layers,
    title: 'Design Systems',
    description: 'Scalable components, tokens, and documentation.',
  },
  {
    icon: Monitor,
    title: 'Immersive UI',
    description: 'Scroll-driven experiences, 3D integration, motion.',
  },
  {
    icon: Code2,
    title: 'Frontend Engineering',
    description: 'React, performance, accessibility.',
  },
  {
    icon: Lightbulb,
    title: 'Prototyping',
    description: 'Rapid iterations, user testing, validation.',
  },
  {
    icon: FileText,
    title: 'Content Strategy',
    description: 'Messaging, structure, and clarity.',
  },
  {
    icon: Rocket,
    title: 'Launch Support',
    description: 'Hosting guidance, CI/CD, monitoring.',
  },
];

const CapabilitiesSection = () => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const headerRef = useRef<HTMLDivElement>(null);
  const cardsRef = useRef<(HTMLDivElement | null)[]>([]);

  useLayoutEffect(() => {
    const section = sectionRef.current;
    const header = headerRef.current;
    const cards = cardsRef.current.filter(Boolean);

    if (!section || !header) return;

    const ctx = gsap.context(() => {
      // Header animation
      gsap.fromTo(
        header,
        { y: 24, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.8,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: header,
            start: 'top 80%',
            end: 'top 55%',
            scrub: 1,
          },
        }
      );

      // Cards animation with stagger
      cards.forEach((card) => {
        gsap.fromTo(
          card,
          { y: '10vh', opacity: 0, scale: 0.98 },
          {
            y: 0,
            opacity: 1,
            scale: 1,
            duration: 0.8,
            ease: 'power2.out',
            scrollTrigger: {
              trigger: card,
              start: 'top 85%',
              end: 'top 60%',
              scrub: 1,
            },
          }
        );
      });
    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="capabilities"
      className="relative z-30 py-[10vh] px-[10vw]"
    >
      {/* Header */}
      <div ref={headerRef} className="mb-12 lg:mb-16">
        <h2 className="text-[clamp(32px,3.4vw,56px)] font-bold text-[#F2F5F9] mb-4">
          Capabilities
        </h2>
        <p className="text-[clamp(14px,1.1vw,18px)] text-[#A7B1C5] max-w-[600px] leading-relaxed">
          A small team with a wide orbit. We handle design, build, and launch—end to end.
        </p>
      </div>

      {/* Grid of capability cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
        {capabilities.map((capability, index) => {
          const Icon = capability.icon;
          return (
            <div
              key={capability.title}
              ref={(el) => { cardsRef.current[index] = el; }}
              className="capability-card group"
            >
              {/* Icon */}
              <div className="w-12 h-12 rounded-xl bg-[#29B9F6]/10 flex items-center justify-center mb-5 group-hover:bg-[#29B9F6]/20 transition-colors duration-300">
                <Icon className="w-6 h-6 text-[#29B9F6]" />
              </div>

              {/* Title */}
              <h3 className="text-lg font-semibold text-[#F2F5F9] mb-2">
                {capability.title}
              </h3>

              {/* Description */}
              <p className="text-sm text-[#A7B1C5] leading-relaxed">
                {capability.description}
              </p>

              {/* Hover glow effect */}
              <div className="absolute inset-0 rounded-[22px] bg-gradient-to-br from-[#29B9F6]/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />
            </div>
          );
        })}
      </div>

      {/* Decorative elements */}
      <div className="absolute top-[10%] right-[5%] w-24 h-24 border border-[#29B9F6]/10 rounded-full opacity-50" />
      <div className="absolute bottom-[15%] left-[3%] w-16 h-16 border border-[#29B9F6]/5 rounded-full opacity-30" />
    </section>
  );
};

export default CapabilitiesSection;
