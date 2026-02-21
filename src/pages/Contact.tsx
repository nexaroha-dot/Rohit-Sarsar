import React from 'react';
import { FadeUp } from '@/src/components/Animations';
import { Mail, MessageSquare, Linkedin, Instagram, MapPin } from 'lucide-react';

export const Contact = () => {
  return (
    <div className="pt-32">
      <section className="px-6 max-w-7xl mx-auto mb-32">
        <FadeUp>
          <span className="label-mono">Get In Touch</span>
          <h1 className="text-6xl md:text-8xl mt-4 mb-8">Let's build something<br />that actually works.</h1>
          <p className="text-2xl text-text-secondary max-w-3xl leading-relaxed">
            Tired of workarounds, manual processes, and tools that weren't built for you? 
            I typically respond within 24 hours.
          </p>
        </FadeUp>
      </section>

      <section className="px-6 max-w-7xl mx-auto pb-32 grid grid-cols-1 lg:grid-cols-2 gap-20">
        {/* Left Side: Direct Links */}
        <div className="space-y-12">
          <FadeUp delay={0.1}>
            <div className="group">
              <div className="label-mono mb-4">Email</div>
              <a href="mailto:rohitsarsar109@gmail.com" className="text-2xl md:text-3xl hover:text-accent-cyan transition-colors">
                rohitsarsar109@gmail.com
              </a>
            </div>
          </FadeUp>

          <FadeUp delay={0.2}>
            <div className="group">
              <div className="label-mono mb-4">WhatsApp</div>
              <a href="https://wa.me/919099902148" target="_blank" rel="noopener noreferrer" className="btn-ghost inline-flex items-center gap-2">
                <MessageSquare size={20} /> Chat on WhatsApp
              </a>
            </div>
          </FadeUp>

          <FadeUp delay={0.3}>
            <div className="label-mono mb-6">Social</div>
            <div className="flex gap-6">
              <a href="https://www.linkedin.com/in/rohitsarsar" target="_blank" rel="noopener noreferrer" className="p-4 glass-card hover:text-accent-cyan">
                <Linkedin size={24} />
              </a>
              <a href="https://www.instagram.com/rohitsarsar109" target="_blank" rel="noopener noreferrer" className="p-4 glass-card hover:text-accent-cyan">
                <Instagram size={24} />
              </a>
            </div>
          </FadeUp>

          <FadeUp delay={0.4}>
            <div className="flex items-start gap-4">
              <MapPin className="text-accent-cyan mt-1" />
              <div>
                <div className="label-mono mb-2">Location</div>
                <p className="text-text-secondary">Mundra / Gujarat, India<br />Available for remote projects — India & globally.</p>
              </div>
            </div>
          </FadeUp>
        </div>

        {/* Right Side: Contact Form */}
        <FadeUp delay={0.2} className="glass-card p-8 md:p-12">
          <form className="space-y-8" onSubmit={(e) => e.preventDefault()}>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="space-y-2">
                <label className="label-mono text-[10px]">Your Name *</label>
                <input type="text" className="w-full bg-white/5 border border-border p-4 focus:border-accent-cyan outline-none transition-colors" required />
              </div>
              <div className="space-y-2">
                <label className="label-mono text-[10px]">Your Email *</label>
                <input type="email" className="w-full bg-white/5 border border-border p-4 focus:border-accent-cyan outline-none transition-colors" required />
              </div>
            </div>
            <div className="space-y-2">
              <label className="label-mono text-[10px]">Company / Business Name</label>
              <input type="text" className="w-full bg-white/5 border border-border p-4 focus:border-accent-cyan outline-none transition-colors" />
            </div>
            <div className="space-y-2">
              <label className="label-mono text-[10px]">What do you need help with?</label>
              <select className="w-full bg-surface border border-border p-4 focus:border-accent-cyan outline-none transition-colors appearance-none">
                <option>Business Process Automation</option>
                <option>Excel or Sheets System</option>
                <option>Internal Web Application</option>
                <option>MIS Dashboard</option>
                <option>Process Consulting</option>
                <option>Export Documentation System</option>
                <option>Not sure yet — let's talk</option>
              </select>
            </div>
            <div className="space-y-2">
              <label className="label-mono text-[10px]">Tell me about your project</label>
              <textarea rows={4} className="w-full bg-white/5 border border-border p-4 focus:border-accent-cyan outline-none transition-colors resize-none" />
            </div>
            <button type="submit" className="btn-primary w-full">Send Message →</button>
          </form>
        </FadeUp>
      </section>
    </div>
  );
};
