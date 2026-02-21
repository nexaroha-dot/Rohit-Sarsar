import React, { useState } from 'react';
import { FadeUp } from '@/src/components/Animations';
import { ChevronDown, ChevronUp } from 'lucide-react';
import { cn } from '@/src/lib/utils';

const ProjectCard = ({ tag, title, problem, solution, result, index }: { tag: string, title: string, problem: string, solution: string, result: string[], index: number }) => {
  const [isExpanded, setIsExpanded] = useState(false);

  return (
    <FadeUp delay={index * 0.1} className="mb-8">
      <div 
        className={cn(
          "glass-card overflow-hidden cursor-pointer",
          isExpanded ? "border-accent-cyan/50" : ""
        )}
        onClick={() => setIsExpanded(!isExpanded)}
      >
        <div className="p-8 flex justify-between items-center">
          <div>
            <div className="label-mono mb-2">{tag}</div>
            <h3 className="text-2xl md:text-3xl">{title}</h3>
          </div>
          <div className="text-accent-cyan">
            {isExpanded ? <ChevronUp size={24} /> : <ChevronDown size={24} />}
          </div>
        </div>
        
        {isExpanded && (
          <div className="px-8 pb-12 pt-4 grid grid-cols-1 lg:grid-cols-3 gap-12 border-t border-border mt-4">
            <div>
              <div className="text-xs font-mono text-accent-cyan uppercase tracking-widest mb-4">The Problem</div>
              <p className="text-text-secondary leading-relaxed">{problem}</p>
            </div>
            <div>
              <div className="text-xs font-mono text-accent-cyan uppercase tracking-widest mb-4">The Solution</div>
              <p className="text-text-secondary leading-relaxed">{solution}</p>
            </div>
            <div>
              <div className="text-xs font-mono text-accent-cyan uppercase tracking-widest mb-4">The Result</div>
              <ul className="space-y-2">
                {result.map((r, i) => (
                  <li key={i} className="text-text-primary flex gap-2">
                    <span className="text-accent-cyan">·</span> {r}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        )}
      </div>
    </FadeUp>
  );
};

export const Work = () => {
  return (
    <div className="pt-32">
      <section className="px-6 max-w-7xl mx-auto mb-32">
        <FadeUp>
          <span className="label-mono">Selected Work</span>
          <h1 className="text-6xl md:text-8xl mt-4 mb-8">Real problems.<br />Real solutions.<br />Real results.</h1>
        </FadeUp>
      </section>

      <section className="px-6 max-w-7xl mx-auto pb-32">
        <ProjectCard 
          tag="PROJECT 01 · Automation · Excel · CHA Operations"
          title="Pink Shipping Bill — From 30 Minutes to 2 Minutes"
          problem="Every SEZ clearance at Udhay Shipping required a Pink Shipping Bill — filled manually, printed one by one, error-prone. 30 minutes per clearance."
          solution="Redesigned the entire Excel format. Built master databases for client and cargo data. Smart dropdowns with auto-linked fields. Batch printing for multiple clearances in one run."
          result={[
            "Time per clearance: 30 min → 2 min",
            "Print quality: Professional, standardized",
            "Error rate: Near zero",
            "Team effort: Minimal"
          ]}
          index={0}
        />
        <ProjectCard 
          tag="PROJECT 02 · Accounting · Automation · Web App"
          title="Zero to Structured — Complete Accounting System"
          problem="Udhay Shipping had no structured accounting. Manual Excel entries. No logic. No audit trail. No speed."
          solution="Phase 1: Macro-driven invoicing workbook with GST logic and ledger entries. Phase 2: Web application with approval workflows, advanced search, and role-based access."
          result={[
            "Billing time: Hours → Minutes",
            "Data integrity: Fully structured and auditable",
            "Scalability: Cloud web application"
          ]}
          index={1}
        />
        <ProjectCard 
          tag="PROJECT 03 · MIS · Dashboard · Reporting"
          title="Business Intelligence Dashboard"
          problem="Business owners flying blind — no unified view of debtors, creditors, cash flow, or operations. Data lived in 6 different files."
          solution="Multi-parameter MIS dashboard using Google Sheets + Apps Script. Pulled data from multiple sources into one view with real-time filters."
          result={[
            "All critical data visible in one place",
            "Decision-making time reduced significantly",
            "Business owner has real-time clarity"
          ]}
          index={2}
        />
        <ProjectCard 
          tag="PROJECT 04 · Web App · CRM · Custom Development"
          title="Custom Internal Tools — CRM & Billing"
          problem="Generic SaaS didn't fit the workflow. Clients were paying for features they didn't need and missing the ones they did."
          solution="Custom lightweight CRM and billing tools built to match the exact client workflow. Client management, follow-up tracking, and payment status."
          result={[
            "Tools that work the way the team works",
            "No unnecessary features causing confusion",
            "Fully modifiable as the business grows"
          ]}
          index={3}
        />
      </section>
    </div>
  );
};
