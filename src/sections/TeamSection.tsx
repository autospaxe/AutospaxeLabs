import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Twitter, Linkedin, Github } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const team = [
  {
    name: 'P6anav',
    role: 'Lead Designer',
    image: '/team-2.png',
    socials: { twitter: '#', linkedin: '#', github: '#' },
  },
  {
    name: 'Marcus Johnson',
    role: 'Tech Lead',
    image: '/team-2.png',
    socials: { twitter: '#', linkedin: '#', github: '#' },
  },
  {
    name: 'Elena Rodriguez',
    role: 'Full Stack Dev',
    image: '/team-3.png',
    socials: { twitter: '#', linkedin: '#', github: '#' },
  },
  {
    name: 'David Park',
    role: 'DevOps Engineer',
    image: '/team-4.png',
    socials: { twitter: '#', linkedin: '#', github: '#' },
  },
];

const TeamSection = () => {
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
              duration: 0.6,
              ease: 'power2.out',
              scrollTrigger: {
                trigger: sectionRef.current,
                start: 'top 70%',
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
      id="team"
      className="section-padding relative overflow-hidden"
    >
      <div className="container-custom">
        {/* Header */}
        <div className="text-center mb-16">
          <p className="font-mono text-sm text-[#8B5CF6] uppercase tracking-widest mb-4">
            Team
          </p>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-4">
            Meet the Team —{' '}
            <span className="text-gradient">Things Happen Every Day</span>
          </h2>
          <p className="text-gray-400 max-w-2xl mx-auto">
            The brilliant minds behind every successful mission from lunar base alpha.
          </p>
        </div>

        {/* Team Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {team.map((member, index) => (
            <div
              key={member.name}
              ref={(el) => { cardsRef.current[index] = el; }}
              className="group text-center"
            >
              {/* Avatar */}
              <div className="relative mb-4 mx-auto w-32 h-32 md:w-40 md:h-40">
                <div className="absolute inset-0 rounded-full bg-gradient-to-br from-[#8B5CF6]/30 to-[#A855F7]/30 blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                <img
                  src={member.image}
                  alt={member.name}
                  className="relative w-full h-full object-cover rounded-full border-2 border-white/10 group-hover:border-[#8B5CF6]/50 transition-colors duration-300"
                />
              </div>

              {/* Info */}
              <h3 className="text-lg font-semibold text-white mb-1">
                {member.name}
              </h3>
              <p className="text-sm text-gray-400 mb-3">{member.role}</p>

              {/* Socials */}
              <div className="flex items-center justify-center gap-3 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <a
                  href={member.socials.twitter}
                  className="text-gray-500 hover:text-[#8B5CF6] transition-colors"
                >
                  <Twitter className="w-4 h-4" />
                </a>
                <a
                  href={member.socials.linkedin}
                  className="text-gray-500 hover:text-[#8B5CF6] transition-colors"
                >
                  <Linkedin className="w-4 h-4" />
                </a>
                <a
                  href={member.socials.github}
                  className="text-gray-500 hover:text-[#8B5CF6] transition-colors"
                >
                  <Github className="w-4 h-4" />
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TeamSection;
