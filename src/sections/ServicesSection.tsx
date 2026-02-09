import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Code2, ShoppingCart, Layers, Smartphone } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const services = [
  {
    icon: Code2,
    title: 'Custom Web Applications',
    description: 'Tailored solutions for your unique needs. We build scalable, maintainable applications that grow with your business.',
    tags: ['React', 'Next.js', 'TypeScript'],
    color: 'from-blue-500/20 to-purple-500/20',
  },
  {
    icon: ShoppingCart,
    title: 'E-commerce Platforms',
    description: 'Convert visitors into customers with seamless shopping experiences and powerful checkout flows.',
    tags: ['Stripe', 'Shopify', 'Custom'],
    color: 'from-green-500/20 to-emerald-500/20',
  },
  {
    icon: Layers,
    title: 'SaaS Products',
    description: 'Build subscription-based businesses with multi-tenant architectures and robust billing systems.',
    tags: ['Multi-tenant', 'Auth', 'Billing'],
    color: 'from-orange-500/20 to-red-500/20',
  },
  {
    icon: Smartphone,
    title: 'Mobile-First Design',
    description: 'Responsive experiences for all devices. Every pixel perfected for touch, tap, and swipe.',
    tags: ['PWA', 'Responsive', 'Touch'],
    color: 'from-pink-500/20 to-rose-500/20',
  },
];

const ServicesSection = () => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const cardsRef = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    const ctx = gsap.context(() => {
      cardsRef.current.forEach((card, index) => {
        if (card) {
          gsap.fromTo(
            card,
            { y: 50, opacity: 0 },
            {
              y: 0,
              opacity: 1,
              duration: 0.7,
              ease: 'power2.out',
              scrollTrigger: {
                trigger: card,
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
      id="services"
      className="section-padding relative overflow-hidden"
    >
      <div className="container-custom">
        {/* Header */}
        <div className="text-center mb-16">
          <p className="font-mono text-sm text-[#8B5CF6] uppercase tracking-widest mb-4">
            Services
          </p>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-4">
            AI-Powered <span className="text-gradient">Development</span>
          </h2>
          <p className="text-gray-400 max-w-2xl mx-auto">
            From concept to launch, we handle every aspect of your digital transformation.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {services.map((service, index) => {
            const Icon = service.icon;
            return (
              <div
                key={service.title}
                ref={(el) => { cardsRef.current[index] = el; }}
                className="glass-card glass-card-hover p-8 relative overflow-hidden group"
              >
                {/* Gradient background */}
                <div className={`absolute inset-0 bg-gradient-to-br ${service.color} opacity-0 group-hover:opacity-100 transition-opacity duration-500`} />
                
                {/* Content */}
                <div className="relative z-10">
                  {/* Icon */}
                  <div className="w-14 h-14 rounded-xl bg-[#8B5CF6]/10 flex items-center justify-center mb-6">
                    <Icon className="w-7 h-7 text-[#8B5CF6]" />
                  </div>

                  {/* Title */}
                  <h3 className="text-xl font-semibold text-white mb-3">
                    {service.title}
                  </h3>

                  {/* Description */}
                  <p className="text-gray-400 leading-relaxed mb-6">
                    {service.description}
                  </p>

                  {/* Tags */}
                  <div className="flex flex-wrap gap-2">
                    {service.tags.map((tag) => (
                      <span
                        key={tag}
                        className="px-3 py-1 text-xs font-medium text-[#8B5CF6] bg-[#8B5CF6]/10 rounded-full"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default ServicesSection;
