import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Search, PenTool, Rocket } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const steps = [
  {
    number: '01',
    title: 'Discover Insights',
    description: 'We analyze your goals, understand your audience, and identify opportunities for growth.',
    icon: Search,
  },
  {
    number: '02',
    title: 'Design Solutions',
    description: 'We craft the perfect architecture and design experiences that delight users.',
    icon: PenTool,
  },
  {
    number: '03',
    title: 'Deploy Success',
    description: 'We launch your product and provide ongoing support to ensure continued growth.',
    icon: Rocket,
  },
];

const ProcessSection = () => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const stepsRef = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    const ctx = gsap.context(() => {
      stepsRef.current.forEach((step, index) => {
        if (step) {
          gsap.fromTo(
            step,
            { y: 50, opacity: 0 },
            {
              y: 0,
              opacity: 1,
              duration: 0.7,
              ease: 'power2.out',
              scrollTrigger: {
                trigger: step,
                start: 'top 85%',
                toggleActions: 'play none none reverse',
              },
              delay: index * 0.15,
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
            Process
          </p>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-4">
            Our Proven Process for{' '}
            <span className="text-gradient">Cosmic Success</span>
          </h2>
          <p className="text-gray-400 max-w-2xl mx-auto">
            A streamlined approach that takes you from idea to launch and beyond.
          </p>
        </div>

        {/* Steps */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {steps.map((step, index) => {
            const Icon = step.icon;
            return (
              <div
                key={step.number}
                ref={(el) => { stepsRef.current[index] = el; }}
                className="relative"
              >
                {/* Connector line (hidden on mobile) */}
                {index < steps.length - 1 && (
                  <div className="hidden md:block absolute top-12 left-[60%] w-[80%] h-px bg-gradient-to-r from-[#8B5CF6]/50 to-transparent" />
                )}

                <div className="glass-card p-8 text-center">
                  {/* Number */}
                  <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-[#8B5CF6]/10 mb-6">
                    <Icon className="w-7 h-7 text-[#8B5CF6]" />
                  </div>

                  {/* Step number */}
                  <p className="font-mono text-sm text-[#8B5CF6] mb-3">
                    Step {step.number}
                  </p>

                  {/* Title */}
                  <h3 className="text-xl font-semibold text-white mb-4">
                    {step.title}
                  </h3>

                  {/* Description */}
                  <p className="text-gray-400 leading-relaxed">
                    {step.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default ProcessSection;
