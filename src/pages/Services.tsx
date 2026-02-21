import React from 'react';
import { FadeUp, StaggerContainer, StaggerItem } from '@/src/components/Animations';
import { Link } from 'react-router-dom';

const ServiceCard = ({ num, title, desc, bestFor }: { num: string, title: string, desc: string, bestFor: string }) => (
  <FadeUp className="glass-card p-10 flex flex-col h-full">
    <div className="label-mono mb-6">{num}</div>
    <h3 className="text-2xl mb-6">{title}</h3>
    <div className="w-full h-px bg-border mb-6" />
    <p className="text-text-secondary mb-8 leading-relaxed flex-1">{desc}</p>
    <div className="text-xs text-text-primary">
      <span className="text-accent-cyan font-mono uppercase tracking-widest block mb-2">Best for:</span>
      {bestFor}
    </div>
  </FadeUp>
);

export const Services = () => {
  return (
    <div className="pt-32">
      <section className="px-6 max-w-7xl mx-auto mb-32">
        <FadeUp>
          <span className="label-mono">What I Offer</span>
          <h1 className="text-6xl md:text-8xl mt-4 mb-8">Not a freelancer.<br />A systems partner.</h1>
          <p className="text-2xl text-text-secondary max-w-3xl leading-relaxed">
            I don't take one-off gigs and disappear. I understand your business, map your operations, 
            and build systems that compound in value over time.
          </p>
        </FadeUp>
      </section>

      <section className="px-6 max-w-7xl mx-auto mb-32 grid grid-cols-1 md:grid-cols-2 gap-8">
        <ServiceCard 
          num="01"
          title="Business Process Automation"
          desc="Manual work is expensive — in time, in errors, in morale. I identify your highest-friction processes and automate them using Excel/VBA, Google Apps Script, or n8n workflows."
          bestFor="Document generation, repetitive data entry, scheduled reporting, approval notifications"
        />
        <ServiceCard 
          num="02"
          title="Excel & Google Sheets Systems"
          desc="Most businesses underestimate what these tools can do. I build advanced, automated systems that function like lightweight ERP — with logic, dashboards, and interfaces your team will actually use."
          bestFor="Accounting, billing, inventory, HR tracking, reconciliation, multi-user data entry"
        />
        <ServiceCard 
          num="03"
          title="Internal Web Applications"
          desc="When spreadsheets hit their ceiling, I build custom web apps designed around your workflow — not a vendor's template."
          bestFor="Multi-user operations, approval workflows, client portals, billing systems, internal CRM"
        />
        <ServiceCard 
          num="04"
          title="MIS Dashboards & Reporting"
          desc="Your data already tells a story. I make it visible — in real time, on any device, filtered any way you need."
          bestFor="Business owners who want clarity, not a 10-tab spreadsheet they have to decode"
        />
        <ServiceCard 
          num="05"
          title="Process Optimization Consulting"
          desc="Before building anything, I map what exists. This standalone service delivers a full process audit and optimization roadmap — whether or not you build with me."
          bestFor="Businesses that know something is broken but can't pinpoint where"
        />
      </section>

      {/* How I Work */}
      <section className="bg-surface py-32 px-6 border-y border-border mb-32">
        <div className="max-w-7xl mx-auto">
          <FadeUp className="mb-20">
            <h2 className="text-4xl md:text-5xl">My Process — 5 Steps</h2>
          </FadeUp>
          <div className="grid grid-cols-1 md:grid-cols-5 gap-8">
            {[
              { num: "01", title: "Understand", text: "I spend time learning your business before suggesting anything." },
              { num: "02", title: "Map", text: "I diagram your full process flow to reveal hidden problems." },
              { num: "03", title: "Design", text: "System logic and architecture before a single line of code." },
              { num: "04", title: "Build", text: "Precise. Tested. Documented. Built to work reliably." },
              { num: "05", title: "Hand Over", text: "Full documentation. Training. Post-delivery support." }
            ].map((step, i) => (
              <FadeUp key={i} delay={i * 0.1} className="relative">
                <div className="label-mono mb-4">{step.num}</div>
                <h4 className="text-xl mb-4">{step.title}</h4>
                <p className="text-sm text-text-secondary leading-relaxed">{step.text}</p>
                {i < 4 && <div className="hidden md:block absolute top-4 -right-4 text-accent-cyan/20">→</div>}
              </FadeUp>
            ))}
          </div>
        </div>
      </section>

      <section className="px-6 pb-32 text-center">
        <FadeUp className="glass-card p-16 max-w-4xl mx-auto">
          <p className="text-2xl mb-8">Every project is scoped individually — because no two businesses have the same problem.</p>
          <Link to="/contact" className="btn-primary">Let's discuss your project</Link>
        </FadeUp>
      </section>
    </div>
  );
};
