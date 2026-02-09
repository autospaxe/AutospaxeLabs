import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const AboutSection = () => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        contentRef.current,
        { y: 50, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.8,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 70%',
            toggleActions: 'play none none reverse',
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="section-padding relative overflow-hidden"
    >
      {/* Floating shapes */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-20 left-10 w-20 h-20 border border-[#8B5CF6]/20 rounded-full float-slow" />
        <div className="absolute bottom-20 right-10 w-16 h-16 border border-[#8B5CF6]/10 rounded-full float-medium" />
        <div className="absolute top-1/2 right-1/4 w-3 h-3 bg-[#8B5CF6]/30 rounded-full float-fast" />
      </div>

      <div className="container-custom relative z-10">
        <div
          ref={contentRef}
          className="max-w-4xl mx-auto text-center"
        >
          {/* Label */}
          <p className="font-mono text-sm text-[#8B5CF6] uppercase tracking-widest mb-6">
            About Us
          </p>

          {/* Headline */}
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-8 leading-tight">
            Built on creativity, collaboration, and{' '}
            <span className="text-gradient">cosmic precision</span>.
          </h2>

          {/* Description */}
          <p className="text-lg text-gray-400 leading-relaxed max-w-3xl mx-auto">
          AutoSpaxe Labs is a team of industry experts committed to achieving exceptional 
            digital experiences. We combine cutting-edge technology with artistic vision to 
            create websites that don't just look good—they perform at stellar levels.
          </p>

          {/* Decorative line */}
          <div className="mt-12 flex items-center justify-center gap-4">
            <div className="w-12 h-px bg-gradient-to-r from-transparent to-[#8B5CF6]/50" />
            <div className="w-2 h-2 bg-[#8B5CF6] rounded-full" />
            <div className="w-12 h-px bg-gradient-to-l from-transparent to-[#8B5CF6]/50" />
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
