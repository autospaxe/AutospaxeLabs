import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Star } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const testimonials = [
  {
    name: 'Jennifer Walsh',
    role: 'CEO, TechStart',
    content: 'AutoSpaxe Labs transformed our vision into reality. Their attention to detail and cosmic-level creativity exceeded all expectations.',
    rating: 5,
  },
  {
    name: 'Michael Torres',
    role: 'Founder, Orbit Inc',
    content: 'Working with this team felt like having an extension of our own company. They truly understand what it takes to build great products.',
    rating: 5,
  },
  {
    name: 'Amanda Foster',
    role: 'CTO, Nebula AI',
    content: 'The performance and scalability of our new platform is incredible. Our users love the experience, and so do we.',
    rating: 5,
  },
  {
    name: 'Robert Kim',
    role: 'Director, Stellar Finance',
    content: 'From concept to launch in record time. The team at AutoSpaxe Labs delivers quality that speaks for itself.',
    rating: 5,
  },
  {
    name: 'Lisa Chang',
    role: 'Product Manager, Cosmos',
    content: 'Their process is smooth, communication is excellent, and the results are always stellar. Highly recommended!',
    rating: 5,
  },
  {
    name: 'James Wilson',
    role: 'CEO, Galaxy Commerce',
    content: 'Our e-commerce revenue increased by 150% after the redesign. The ROI on working with AutoSpaxe Labs was phenomenal.',
    rating: 5,
  },
];

const TestimonialsSection = () => {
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
                trigger: sectionRef.current,
                start: 'top 70%',
                toggleActions: 'play none none reverse',
              },
              delay: index * 0.08,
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
            Testimonials
          </p>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-4">
            What Our Clients Say About{' '}
            <span className="text-gradient">AutoSpaxe Excellence</span>
          </h2>
        </div>

        {/* Testimonials Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {testimonials.map((testimonial, index) => (
            <div
              key={testimonial.name}
              ref={(el) => { cardsRef.current[index] = el; }}
              className="glass-card p-6"
            >
              {/* Rating */}
              <div className="flex gap-1 mb-4">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star
                    key={i}
                    className="w-4 h-4 fill-[#8B5CF6] text-[#8B5CF6]"
                  />
                ))}
              </div>

              {/* Content */}
              <p className="text-gray-300 leading-relaxed mb-6">
                "{testimonial.content}"
              </p>

              {/* Author */}
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-gradient-to-br from-[#8B5CF6] to-[#A855F7] flex items-center justify-center text-white font-semibold">
                  {testimonial.name.charAt(0)}
                </div>
                <div>
                  <p className="text-white font-medium">{testimonial.name}</p>
                  <p className="text-sm text-gray-500">{testimonial.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TestimonialsSection;
