import React, { useEffect, useState, useRef } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence, useInView, animate } from 'motion/react';
import { FadeUp, StaggerContainer, StaggerItem } from '@/src/components/Animations';
import { Layers, Database, BarChart2, ArrowRight } from 'lucide-react';

const Counter = ({ value, duration = 2 }: { value: number, duration?: number }) => {
  const [displayValue, setDisplayValue] = useState(0);
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });

  useEffect(() => {
    if (isInView) {
      const controls = animate(0, value, {
        duration,
        onUpdate: (latest) => setDisplayValue(Math.floor(latest)),
      });
      return () => controls.stop();
    }
  }, [isInView, value, duration]);

  return <span ref={ref}>{displayValue}</span>;
};

const RotatingText = () => {
  const texts = ["Automation", "Optimization", "Integration", "Precision"];
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setIndex((prev) => (prev + 1) % texts.length);
    }, 2000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="h-8 overflow-hidden inline-block align-bottom ml-2">
      <AnimatePresence mode="wait">
        <motion.span
          key={texts[index]}
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: -20, opacity: 0 }}
          transition={{ duration: 0.5 }}
          className="text-accent-cyan block"
        >
          {texts[index]}
        </motion.span>
      </AnimatePresence>
    </div>
  );
};

const StatItem = ({ value, label, isCounter = false, suffix = "" }: { value: string | number, label: string, isCounter?: boolean, suffix?: string }) => (
  <div className="text-center md:text-left">
    <div className="font-mono text-4xl text-accent-cyan mb-2">
      {isCounter ? <Counter value={Number(value)} /> : value}{suffix}
    </div>
    <div className="text-text-secondary text-sm uppercase tracking-wider">{label}</div>
  </div>
);

export const Home = () => {
  return (
    <div className="pt-20">
      {/* Hero Section */}
      <section className="min-h-[85vh] flex flex-col lg:flex-row items-center justify-center px-6 max-w-7xl mx-auto gap-12 py-12">
        <div className="flex-1 space-y-6">
          <FadeUp>
            <span className="label-mono">Business Systems Consultant</span>
          </FadeUp>
          <FadeUp delay={0.1}>
            <h1 className="text-5xl md:text-7xl leading-[1.1] tracking-tight">
              I don't just solve<br />
              problems. I rebuild<br />
              the system behind them.
            </h1>
          </FadeUp>
          <FadeUp delay={0.2} className="text-xl md:text-2xl font-display">
            <span>Focus on:</span>
            <RotatingText />
          </FadeUp>
          <FadeUp delay={0.3} className="max-w-xl text-text-secondary text-base md:text-lg leading-relaxed">
            Most businesses run on broken workflows, scattered data, and tools that were never built for them. 
            I fix that — by designing intelligent internal systems that make your operations faster, leaner, and actually yours.
          </FadeUp>
          <FadeUp delay={0.4} className="flex flex-wrap gap-4 pt-2">
            <Link to="/work" className="btn-primary">See My Work</Link>
            <Link to="/contact" className="btn-ghost">Let's Talk</Link>
          </FadeUp>
        </div>
        <FadeUp delay={0.5} className="flex-1 relative">
          <div className="relative aspect-[4/5] w-full max-w-md mx-auto group">
            {/* Decorative HUD Lines */}
            <div className="absolute -top-4 -right-4 w-24 h-24 border-t border-r border-accent-cyan/40 -z-10" />
            <div className="absolute -bottom-4 -left-4 w-24 h-24 border-b border-l border-accent-cyan/40 -z-10" />
            
            {/* Tech Lines Design */}
            <div className="absolute top-1/4 -right-12 w-16 h-px bg-accent-cyan/30 hidden md:block">
              <div className="absolute right-0 -top-1 w-2 h-2 rounded-full bg-accent-cyan shadow-[0_0_8px_rgba(0,229,255,0.8)]" />
            </div>
            <div className="absolute bottom-1/3 -right-20 w-24 h-px bg-accent-cyan/20 hidden md:block">
              <div className="absolute right-0 -top-1 w-2 h-2 rounded-full bg-accent-cyan/50" />
            </div>
            <div className="absolute top-1/2 -left-12 w-16 h-px bg-accent-cyan/30 hidden md:block">
              <div className="absolute left-0 -top-1 w-2 h-2 rounded-full bg-accent-cyan shadow-[0_0_8px_rgba(0,229,255,0.8)]" />
            </div>

            <div className="absolute inset-0 border border-accent-cyan/30 translate-x-4 translate-y-4 -z-10 transition-transform group-hover:translate-x-2 group-hover:translate-y-2 duration-500" />
            <div className="overflow-hidden h-full w-full">
              <img 
                src="https://res.cloudinary.com/dw4aikhos/image/upload/v1771699338/headsot_ufldm9.png" 
                alt="Rohit Sarsar" 
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                referrerPolicy="no-referrer"
              />
            </div>
            <div className="absolute inset-0 bg-accent-cyan/5 mix-blend-overlay" />
          </div>
        </FadeUp>
      </section>

      {/* Impact Numbers */}
      <section className="bg-surface py-16 px-6 border-y border-border">
        <div className="max-w-7xl mx-auto">
          <StaggerContainer className="grid grid-cols-1 md:grid-cols-3 gap-12">
            <StaggerItem><StatItem value={3} suffix="+" isCounter label="Years of Hands-on Work" /></StaggerItem>
            <StaggerItem>
              <div className="text-center md:text-left">
                <div className="font-mono text-4xl text-accent-cyan mb-2">
                  <Counter value={30} />m → <Counter value={2} />m
                </div>
                <div className="text-text-secondary text-sm uppercase tracking-wider">Time saved on a process</div>
              </div>
            </StaggerItem>
            <StaggerItem><StatItem value={5} isCounter label="Clients Served" /></StaggerItem>
          </StaggerContainer>
        </div>
      </section>

      {/* Why Systems Matter */}
      <section className="py-32 px-6 max-w-7xl mx-auto">
        <FadeUp className="mb-20 text-center md:text-left">
          <h2 className="text-4xl md:text-6xl max-w-3xl leading-tight">
            Your business is only as strong<br />
            as the system running it.
          </h2>
          <p className="mt-8 text-text-secondary text-lg max-w-2xl leading-relaxed">
            Most small businesses don't fail because of bad products or bad people. 
            They fail because of invisible inefficiency — work that takes longer than it should, 
            data that lives nowhere, decisions made on gut instead of numbers.
          </p>
        </FadeUp>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {[
            {
              icon: <Layers className="text-accent-cyan" size={32} />,
              title: "Why Every Process Must Be Documented",
              desc: "When your business depends on 'how we've always done it,' you're one resignation away from chaos. Documentation turns knowledge into a business asset."
            },
            {
              icon: <Database className="text-accent-cyan" size={32} />,
              title: "Why Your Data Must Be Recorded Daily",
              desc: "Data is memory. Proper recording means faster audits, cleaner GST reconciliation, and a real financial picture, not an estimated one."
            },
            {
              icon: <BarChart2 className="text-accent-cyan" size={32} />,
              title: "Why Analysis Is the Difference",
              desc: "Recording data is step one. Analysis reveals hidden profit leaks, seasonal patterns, and client concentration risks. It's survival infrastructure."
            }
          ].map((item, i) => (
            <FadeUp key={i} delay={i * 0.1} className="glass-card p-8 group">
              <div className="mb-6">{item.icon}</div>
              <h3 className="text-2xl mb-4 group-hover:text-accent-cyan transition-colors">{item.title}</h3>
              <p className="text-text-secondary leading-relaxed">{item.desc}</p>
            </FadeUp>
          ))}
        </div>
      </section>

      {/* About Teaser */}
      <section className="py-32 px-6 bg-surface/50">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row gap-16 items-center">
          <FadeUp className="flex-1">
            <h2 className="text-4xl md:text-5xl mb-8">The guy who reads a business like a system</h2>
            <div className="space-y-6 text-text-secondary text-lg leading-relaxed">
              <p>I didn't start with code. I started with curiosity.</p>
              <p>
                What pulls me isn't technology for its own sake — it's the moment when a process that used to take 30 minutes takes 2. 
                When a team that used to guess now knows.
              </p>
              <p>
                I've sat inside accounting offices, export documentation desks, and logistics operations. 
                I didn't just observe — I fixed. I built. I automated.
              </p>
            </div>
            <Link to="/about" className="inline-flex items-center gap-2 text-accent-cyan font-bold mt-8 hover:gap-4 transition-all">
              Read My Full Story <ArrowRight size={20} />
            </Link>
          </FadeUp>
          <FadeUp delay={0.2} className="flex-1 grid grid-cols-2 gap-4">
            {[
              { num: "01", title: "System Thinking", text: "I map the full picture before building." },
              { num: "02", title: "Obsession with Optimization", text: "I won't stop until the friction is gone." },
              { num: "03", title: "End-to-End Ownership", text: "I own the entire journey from problem to deployment." },
              { num: "04", title: "Precision Over Speed", text: "Built to function reliably — not just for the demo." }
            ].map((trait, i) => (
              <div key={i} className="glass-card p-6">
                <div className="label-mono mb-4">{trait.num}</div>
                <h4 className="text-lg mb-2">{trait.title}</h4>
                <p className="text-sm text-text-secondary">{trait.text}</p>
              </div>
            ))}
          </FadeUp>
        </div>
      </section>

      {/* Services Teaser */}
      <section className="py-32 px-6 max-w-7xl mx-auto text-center">
        <FadeUp className="mb-16">
          <h2 className="text-4xl md:text-5xl mb-4">What I build for businesses</h2>
        </FadeUp>
        <StaggerContainer className="flex flex-wrap justify-center gap-4 mb-16">
          {[
            "Business Process Automation",
            "Excel & Google Sheets Systems",
            "Internal Web Applications",
            "MIS Dashboards & Reporting",
            "Process Optimization Consulting",
            "Export Documentation Systems"
          ].map((service, i) => (
            <StaggerItem key={i}>
              <div className="px-6 py-3 glass-card rounded-full text-sm font-medium hover:bg-accent-cyan hover:text-bg transition-all cursor-default">
                {service}
              </div>
            </StaggerItem>
          ))}
        </StaggerContainer>
        <FadeUp>
          <Link to="/services" className="btn-ghost">View All Services</Link>
        </FadeUp>
      </section>

      {/* CTA Strip */}
      <section className="px-6 pb-32">
        <FadeUp className="max-w-7xl mx-auto relative overflow-hidden bg-surface border border-border p-12 md:p-20 text-center">
          <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-accent-cyan to-transparent" />
          <h2 className="text-4xl md:text-6xl mb-8">Ready to stop working around<br />your broken systems?</h2>
          <Link to="/contact" className="btn-primary">Let's Build Something That Works</Link>
        </FadeUp>
      </section>
    </div>
  );
};
