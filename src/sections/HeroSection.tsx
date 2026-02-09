import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ArrowRight, Sparkles } from 'lucide-react';

const HeroSection = () => {
  const heroRef = useRef<HTMLDivElement>(null);
  const headlineRef = useRef<HTMLHeadingElement>(null);
  const subheadlineRef = useRef<HTMLParagraphElement>(null);
  const ctaRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Headline animation
      gsap.fromTo(
        headlineRef.current,
        { y: 40, opacity: 0 },
        { y: 0, opacity: 1, duration: 1, ease: 'power2.out', delay: 0.3 }
      );

      // Subheadline animation
      gsap.fromTo(
        subheadlineRef.current,
        { y: 30, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.8, ease: 'power2.out', delay: 0.5 }
      );

      // CTA animation
      gsap.fromTo(
        ctaRef.current,
        { y: 20, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.8, ease: 'power2.out', delay: 0.7 }
      );

      // Floating elements parallax
      gsap.to('.float-element', {
        y: -30,
        scrollTrigger: {
          trigger: heroRef.current,
          start: 'top top',
          end: 'bottom top',
          scrub: 1,
        },
      });
    }, heroRef);

    return () => ctx.revert();
  }, []);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section
      ref={heroRef}
      className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20"
    >
      {/* Floating 3D Elements */}
      <div className="absolute inset-0 pointer-events-none">
        {/* Astronaut */}
        <div className="float-element absolute left-[5%] top-[20%] w-32 md:w-48 lg:w-64 float-slow">
          <img
            src="/hero-astronaut.png"
            alt="Floating Astronaut"
            className="w-full h-auto drop-shadow-2xl"
          />
        </div>

        {/* Planet */}
        <div className="float-element absolute right-[8%] top-[15%] w-24 md:w-36 lg:w-48 float-medium">
          <img
            src="/hero-planet.png"
            alt="Planet"
            className="w-full h-auto drop-shadow-2xl"
          />
        </div>

        {/* Satellite */}
        <div className="float-element absolute right-[15%] bottom-[25%] w-20 md:w-28 lg:w-36 float-fast">
          <img
            src="/hero-satellite.png"
            alt="Satellite"
            className="w-full h-auto drop-shadow-2xl"
          />
        </div>

        {/* Code Block */}
        <div className="float-element absolute left-[10%] bottom-[20%] w-16 md:w-24 lg:w-32 float-medium" style={{ animationDelay: '1s' }}>
          <img
            src="/hero-code.png"
            alt="Code Block"
            className="w-full h-auto drop-shadow-2xl"
          />
        </div>

        {/* Gradient Orbs */}
        <div className="absolute top-1/4 left-1/4 w-96 h-96 gradient-orb rounded-full blur-3xl opacity-30" />
        <div className="absolute bottom-1/4 right-1/4 w-80 h-80 gradient-orb rounded-full blur-3xl opacity-20" />
      </div>

      {/* Content */}
      <div className="container-custom relative z-10 text-center">
        {/* Badge */}
        <div className="inline-flex items-center gap-2 px-4 py-2 bg-white/5 border border-white/10 rounded-full mb-8">
          <Sparkles className="w-4 h-4 text-[#8B5CF6]" />
          <span className="text-sm text-gray-300">Welcome to AutoSpaxe Labs</span>
        </div>

        {/* Headline */}
        <h1
          ref={headlineRef}
          className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-bold text-white mb-6 leading-tight"
        >
          Coding Beyond{' '}
          <span className="text-gradient">Gravity</span>
        </h1>

        {/* Subheadline */}
        <p
          ref={subheadlineRef}
          className="text-lg md:text-xl text-gray-400 max-w-2xl mx-auto mb-10 leading-relaxed"
        >
          We build websites where no developer has built before. Elite teams crafting 
          digital experiences from lunar base alpha.
        </p>

        {/* CTAs */}
        <div ref={ctaRef} className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <button
            onClick={() => scrollToSection('cta')}
            className="btn-primary flex items-center gap-2 group"
          >
            <Sparkles className="w-4 h-4" />
            Start Your Mission
            <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
          </button>
          <button
            onClick={() => scrollToSection('portfolio')}
            className="btn-secondary"
          >
            View Our Work
          </button>
        </div>

        {/* Stats */}
        <div className="mt-16 grid grid-cols-3 gap-8 max-w-lg mx-auto">
          <div className="text-center">
            <p className="text-3xl md:text-4xl font-bold text-gradient">150+</p>
            <p className="text-sm text-gray-500 mt-1">Projects Launched</p>
          </div>
          <div className="text-center">
            <p className="text-3xl md:text-4xl font-bold text-gradient">50+</p>
            <p className="text-sm text-gray-500 mt-1">Happy Clients</p>
          </div>
          <div className="text-center">
            <p className="text-3xl md:text-4xl font-bold text-gradient">99%</p>
            <p className="text-sm text-gray-500 mt-1">Success Rate</p>
          </div>
        </div>
      </div>

      {/* Bottom gradient fade */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-[#050507] to-transparent" />
    </section>
  );
};

export default HeroSection;
