import { useRef, useLayoutEffect, useState } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Send, Mail, Twitter, Github, Linkedin, CheckCircle } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const ContactSection = () => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const cardRef = useRef<HTMLDivElement>(null);
  const formRef = useRef<HTMLFormElement>(null);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    budget: '',
    message: '',
  });

  useLayoutEffect(() => {
    const section = sectionRef.current;
    const card = cardRef.current;
    const form = formRef.current;

    if (!section || !card || !form) return;

    const ctx = gsap.context(() => {
      // Card entrance
      gsap.fromTo(
        card,
        { y: '10vh', opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.8,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: card,
            start: 'top 80%',
            end: 'top 50%',
            scrub: 1,
          },
        }
      );

      // Form fields stagger
      const fields = form.querySelectorAll('.form-field');
      gsap.fromTo(
        fields,
        { y: 18, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.6,
          stagger: 0.06,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: form,
            start: 'top 75%',
            end: 'top 50%',
            scrub: 1,
          },
        }
      );
    }, section);

    return () => ctx.revert();
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitted(true);
    
    // Reset after 3 seconds
    setTimeout(() => {
      setIsSubmitted(false);
      setFormData({ name: '', email: '', budget: '', message: '' });
    }, 3000);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  return (
    <section
      ref={sectionRef}
      id="contact"
      className="relative z-[70] py-[14vh] px-[10vw] min-h-screen flex items-center"
    >
      {/* Contact card */}
      <div
        ref={cardRef}
        className="w-full max-w-[920px] mx-auto glass-card p-8 lg:p-12"
      >
        {/* Header */}
        <div className="text-center mb-10">
          <h2 className="text-[clamp(32px,3.4vw,56px)] font-bold text-[#F2F5F9] mb-4">
            Ready to launch?
          </h2>
          <p className="text-[clamp(14px,1.1vw,18px)] text-[#A7B1C5]">
            Tell us what you're building. We'll respond within 48 hours.
          </p>
        </div>

        {/* Form */}
        <form ref={formRef} onSubmit={handleSubmit} className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Name */}
            <div className="form-field">
              <label className="block font-mono text-xs text-[#A7B1C5] uppercase tracking-wider mb-2">
                Name
              </label>
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                required
                className="w-full px-4 py-3 bg-[#0B0E14] border border-[rgba(242,245,249,0.08)] rounded-xl text-[#F2F5F9] placeholder-[#A7B1C5]/50 focus:outline-none focus:border-[#29B9F6] focus:ring-1 focus:ring-[#29B9F6]/30 transition-all"
                placeholder="Your name"
              />
            </div>

            {/* Email */}
            <div className="form-field">
              <label className="block font-mono text-xs text-[#A7B1C5] uppercase tracking-wider mb-2">
                Email
              </label>
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                required
                className="w-full px-4 py-3 bg-[#0B0E14] border border-[rgba(242,245,249,0.08)] rounded-xl text-[#F2F5F9] placeholder-[#A7B1C5]/50 focus:outline-none focus:border-[#29B9F6] focus:ring-1 focus:ring-[#29B9F6]/30 transition-all"
                placeholder="you@company.com"
              />
            </div>
          </div>

          {/* Budget */}
          <div className="form-field">
            <label className="block font-mono text-xs text-[#A7B1C5] uppercase tracking-wider mb-2">
              Budget Range
            </label>
            <select
              name="budget"
              value={formData.budget}
              onChange={handleChange}
              className="w-full px-4 py-3 bg-[#0B0E14] border border-[rgba(242,245,249,0.08)] rounded-xl text-[#F2F5F9] focus:outline-none focus:border-[#29B9F6] focus:ring-1 focus:ring-[#29B9F6]/30 transition-all appearance-none cursor-pointer"
            >
              <option value="">Select a range</option>
              <option value="10k-25k">$10k - $25k</option>
              <option value="25k-50k">$25k - $50k</option>
              <option value="50k-100k">$50k - $100k</option>
              <option value="100k+">$100k+</option>
            </select>
          </div>

          {/* Message */}
          <div className="form-field">
            <label className="block font-mono text-xs text-[#A7B1C5] uppercase tracking-wider mb-2">
              Message
            </label>
            <textarea
              name="message"
              value={formData.message}
              onChange={handleChange}
              required
              rows={4}
              className="w-full px-4 py-3 bg-[#0B0E14] border border-[rgba(242,245,249,0.08)] rounded-xl text-[#F2F5F9] placeholder-[#A7B1C5]/50 focus:outline-none focus:border-[#29B9F6] focus:ring-1 focus:ring-[#29B9F6]/30 transition-all resize-none"
              placeholder="Tell us about your project..."
            />
          </div>

          {/* Submit row */}
          <div className="form-field flex flex-col sm:flex-row items-center justify-between gap-6 pt-4">
            {/* Contact info */}
            <div className="flex items-center gap-6">
              <a
                href="mailto:hello@lunardevlabs.com"
                className="flex items-center gap-2 text-[#A7B1C5] hover:text-[#29B9F6] transition-colors"
              >
                <Mail className="w-4 h-4" />
                <span className="text-sm">hello@lunardevlabs.com</span>
              </a>
            </div>

            {/* Social links */}
            <div className="flex items-center gap-4">
              <a href="#" className="text-[#A7B1C5] hover:text-[#29B9F6] transition-colors">
                <Twitter className="w-5 h-5" />
              </a>
              <a href="#" className="text-[#A7B1C5] hover:text-[#29B9F6] transition-colors">
                <Github className="w-5 h-5" />
              </a>
              <a href="#" className="text-[#A7B1C5] hover:text-[#29B9F6] transition-colors">
                <Linkedin className="w-5 h-5" />
              </a>
            </div>

            {/* Submit button */}
            <button
              type="submit"
              disabled={isSubmitted}
              className={`launch-btn flex items-center gap-2 ${
                isSubmitted ? 'bg-green-500' : ''
              }`}
            >
              {isSubmitted ? (
                <>
                  <CheckCircle className="w-5 h-5" />
                  Message Sent
                </>
              ) : (
                <>
                  <Send className="w-5 h-5" />
                  Send Message
                </>
              )}
            </button>
          </div>
        </form>

        {/* Footer */}
        <div className="mt-12 pt-8 border-t border-[rgba(242,245,249,0.06)] flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="font-mono text-xs text-[#A7B1C5]/60">
            © 2026 AutoSpaxe Dev Labs. All rights reserved.
          </p>
          <p className="font-mono text-xs text-[#A7B1C5]/60">
            Designed & built in low orbit.
          </p>
        </div>
      </div>

      {/* Background decorative elements */}
      <div className="absolute top-[20%] left-[5%] w-32 h-32 border border-[#29B9F6]/10 rounded-full opacity-30" />
      <div className="absolute bottom-[15%] right-[8%] w-24 h-24 border border-[#29B9F6]/5 rounded-full opacity-20" />
    </section>
  );
};

export default ContactSection;
