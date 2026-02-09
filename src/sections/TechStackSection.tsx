import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const technologies = [
  { name: 'React', icon: '⚛️' },
  { name: 'Next.js', icon: '▲' },
  { name: 'TypeScript', icon: 'TS' },
  { name: 'Node.js', icon: '🟢' },
  { name: 'PostgreSQL', icon: '🐘' },
  { name: 'AWS', icon: '☁️' },
  { name: 'Vercel', icon: '▲' },
  { name: 'Figma', icon: 'F' },
  { name: 'GitHub', icon: '🐙' },
  { name: 'Stripe', icon: 'S' },
];

const TechStackSection = () => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const logosRef = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    const ctx = gsap.context(() => {
      logosRef.current.forEach((logo, index) => {
        if (logo) {
          gsap.fromTo(
            logo,
            { scale: 0.8, opacity: 0 },
            {
              scale: 1,
              opacity: 1,
              duration: 0.5,
              ease: 'back.out(1.7)',
              scrollTrigger: {
                trigger: sectionRef.current,
                start: 'top 70%',
                toggleActions: 'play none none reverse',
              },
              delay: index * 0.05,
            }
          );
        }
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="section-padding relative overflow-hidden"
    >
      <div className="container-custom">
        {/* Header */}
        <div className="text-center mb-16">
          <p className="font-mono text-sm text-[#8B5CF6] uppercase tracking-widest mb-4">
            Tech Stack
          </p>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white">
            Seamless <span className="text-gradient">Integrations</span>
          </h2>
        </div>

        {/* Tech Grid */}
        <div className="grid grid-cols-5 md:grid-cols-10 gap-4 md:gap-6">
          {technologies.map((tech, index) => (
            <div
              key={tech.name}
              ref={(el) => { logosRef.current[index] = el; }}
              className="group flex flex-col items-center gap-3"
            >
              <div className="w-14 h-14 md:w-16 md:h-16 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center transition-all duration-300 group-hover:bg-[#8B5CF6]/10 group-hover:border-[#8B5CF6]/30">
                <span className="text-xl md:text-2xl">{tech.icon}</span>
              </div>
              <span className="text-xs text-gray-500 group-hover:text-gray-300 transition-colors">
                {tech.name}
              </span>
            </div>
          ))}
        </div>

        {/* Bottom text */}
        <p className="text-center text-gray-500 mt-12 text-sm">
          And many more technologies to power your next big idea.
        </p>
      </div>
    </section>
  );
};

export default TechStackSection;
