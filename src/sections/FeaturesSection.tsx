import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  Plug,
  Shield,
  Mic,
  Zap,
  Cloud,
  BarChart3,
} from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const features = [
  {
    icon: Plug,
    title: 'Seamless API Integrations',
    description: 'Connect with any service effortlessly. Our solutions integrate smoothly with your existing stack.',
  },
  {
    icon: Shield,
    title: 'Trusted Authentication',
    description: 'Enterprise-grade security built-in. Protect your users and data with modern auth systems.',
  },
  {
    icon: Mic,
    title: 'AI Speech Recognition',
    description: 'Voice-enabled interfaces that understand and respond to natural language commands.',
  },
  {
    icon: Zap,
    title: 'Real-time Data',
    description: 'Live updates and synchronization across all connected clients and devices.',
  },
  {
    icon: Cloud,
    title: 'Cloud Infrastructure',
    description: 'Scalable, reliable hosting on world-class cloud platforms with 99.9% uptime.',
  },
  {
    icon: BarChart3,
    title: 'Performance Analytics',
    description: 'Track and optimize everything with detailed insights and actionable metrics.',
  },
];

const FeaturesSection = () => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const cardsRef = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    const ctx = gsap.context(() => {
      cardsRef.current.forEach((card, index) => {
        if (card) {
          gsap.fromTo(
            card,
            { y: 40, opacity: 0 },
            {
              y: 0,
              opacity: 1,
              duration: 0.6,
              ease: 'power2.out',
              scrollTrigger: {
                trigger: card,
                start: 'top 85%',
                toggleActions: 'play none none reverse',
              },
              delay: index * 0.1,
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
            Features
          </p>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white">
            Packed with <span className="text-gradient">Innovation</span>
          </h2>
        </div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <div
                key={feature.title}
                ref={(el) => { cardsRef.current[index] = el; }}
                className="glass-card glass-card-hover p-6 lg:p-8"
              >
                {/* Icon */}
                <div className="w-12 h-12 rounded-xl bg-[#8B5CF6]/10 flex items-center justify-center mb-5">
                  <Icon className="w-6 h-6 text-[#8B5CF6]" />
                </div>

                {/* Title */}
                <h3 className="text-lg font-semibold text-white mb-3">
                  {feature.title}
                </h3>

                {/* Description */}
                <p className="text-sm text-gray-400 leading-relaxed">
                  {feature.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default FeaturesSection;
