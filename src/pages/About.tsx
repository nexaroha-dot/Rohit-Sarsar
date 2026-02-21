import React from 'react';
import { FadeUp, StaggerContainer, StaggerItem } from '@/src/components/Animations';

const TimelineItem = ({ year, title, company, desc, side }: { year: string, title: string, company: string, desc: string, side: 'left' | 'right' }) => (
  <div className={`flex flex-col md:flex-row gap-8 mb-16 items-center ${side === 'right' ? 'md:flex-row-reverse' : ''}`}>
    <div className={`flex-1 ${side === 'left' ? 'md:text-right' : 'md:text-left'}`}>
      <div className="label-mono mb-2">{year}</div>
      <h3 className="text-2xl mb-1">{company}</h3>
      <div className="text-accent-cyan font-medium mb-4">{title}</div>
      <p className="text-text-secondary leading-relaxed max-w-lg inline-block">{desc}</p>
    </div>
    <div className="relative flex flex-col items-center">
      <div className="w-3 h-3 bg-accent-cyan rounded-full" />
      <div className="w-px h-full bg-border absolute top-3" />
    </div>
    <div className="flex-1 hidden md:block" />
  </div>
);

export const About = () => {
  return (
    <div className="pt-32">
      {/* Page Hero */}
      <section className="px-6 max-w-7xl mx-auto mb-32">
        <FadeUp>
          <span className="label-mono">My Story</span>
          <h1 className="text-6xl md:text-8xl mt-4 mb-8">Built from the inside<br />of real businesses.</h1>
          <p className="text-2xl text-text-secondary max-w-3xl leading-relaxed">
            I didn't study systems from a textbook. I learned them by sitting inside the operations — 
            understanding the chaos, and then eliminating it.
          </p>
        </FadeUp>
      </section>

      {/* Full Story */}
      <section className="px-6 max-w-4xl mx-auto mb-32 space-y-12 text-lg text-text-secondary leading-relaxed">
        <FadeUp>
          <p>
            I grew up drawn to two things that don't usually go together: technology and how businesses actually work. 
            Not the theory of business — the reality of it. The invoices, the reconciliations, the documentation, 
            the moment when the owner realizes a process is broken and nobody knows how to fix it.
          </p>
        </FadeUp>
        <FadeUp delay={0.1}>
          <p>
            That curiosity took me into accounting. Into export operations. Into logistics documentation. Into MIS. Into web development. 
            Not as separate careers — as one continuous education in how businesses function from the inside.
          </p>
        </FadeUp>
        <FadeUp delay={0.2}>
          <p>
            At Udhay Shipping Services, I walked into an accounting department that ran entirely on manual Excel entries. 
            No structure. No automation. No system. I rebuilt it from scratch.
          </p>
        </FadeUp>
        <FadeUp delay={0.3} className="bg-surface p-12 border border-border relative">
          <div className="absolute -top-4 -left-4 text-6xl text-accent-cyan/20 font-display">"</div>
          <p className="text-text-primary text-2xl font-display italic leading-tight">
            The best system is the one your team actually uses — because it makes their job easier, not harder.
          </p>
          <div className="mt-6 text-accent-cyan font-mono text-sm">— Rohit Sarsar</div>
        </FadeUp>
        <FadeUp delay={0.4}>
          <p>
            I developed complete accounting SOPs for the firm — structured documentation so the process could be trained, 
            followed, and improved by anyone. This is the work I find meaningful. Not just building tools — 
            but understanding operations deeply enough to know exactly what tool needs to be built.
          </p>
        </FadeUp>
      </section>

      {/* Timeline */}
      <section className="px-6 max-w-7xl mx-auto pb-32">
        <FadeUp className="text-center mb-20">
          <h2 className="text-4xl md:text-5xl">Where I've Been. What I've Built.</h2>
        </FadeUp>
        <div className="relative">
          <TimelineItem 
            year="Nov 2024 — Present"
            company="Udhay Shipping Services"
            title="CHA Operations + Systems + Automation"
            desc="Export documentation (ISO Tank clearances, VGM, FORM 13, LEO via Odex/MMD3), accounting system design, invoicing automation, web app development, Pink Shipping Bill automation, SOP creation."
            side="left"
          />
          <TimelineItem 
            year="2024 — Present"
            company="Accounting Practice"
            title="Full-cycle accounting"
            desc="Billing, reconciliation, financial record management."
            side="right"
          />
          <TimelineItem 
            year="Aug 2025 — Present"
            company="MIS & Reporting"
            title="Management Information Systems"
            desc="Dashboard design, multi-source data consolidation, reporting workflows for management review."
            side="left"
          />
          <TimelineItem 
            year="2022 — Present"
            company="Web Projects & Internal Applications"
            title="Custom internal tools"
            desc="CRM systems, billing apps, process automation using modern web stacks."
            side="right"
          />
        </div>
      </section>
    </div>
  );
};
