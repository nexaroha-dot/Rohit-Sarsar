import React from 'react';
import { FadeUp, StaggerContainer, StaggerItem } from '@/src/components/Animations';
import { CheckCircle2 } from 'lucide-react';

const SkillCard = ({ title, desc, points, level, experience }: { title: string, desc: string, points: string[], level: string, experience: string }) => (
  <FadeUp className="glass-card p-10 flex flex-col h-full">
    <h3 className="text-2xl mb-4 text-accent-cyan">{title}</h3>
    <div className="w-full h-px bg-border mb-6" />
    <p className="text-text-secondary mb-8 leading-relaxed">{desc}</p>
    <div className="space-y-4 flex-1">
      <div className="text-sm font-bold uppercase tracking-wider text-text-primary mb-4">What I build with it:</div>
      {points.map((point, i) => (
        <div key={i} className="flex gap-3 text-sm text-text-secondary">
          <CheckCircle2 size={16} className="text-accent-cyan shrink-0 mt-0.5" />
          <span>{point}</span>
        </div>
      ))}
    </div>
    <div className="mt-10 pt-6 border-t border-border flex justify-between items-center text-xs font-mono text-text-secondary">
      <div>Level: <span className="text-text-primary">{level}</span></div>
      <div>{experience}</div>
    </div>
  </FadeUp>
);

const ToolCategory = ({ title, tools }: { title: string, tools: { name: string, desc: string }[] }) => (
  <div className="glass-card p-8">
    <h4 className="text-xl mb-6 flex items-center gap-3">
      <span className="w-2 h-2 bg-accent-cyan rounded-full" />
      {title}
    </h4>
    <div className="space-y-4">
      {tools.map((tool, i) => (
        <div key={i} className="flex flex-col md:flex-row md:items-center gap-2 md:gap-4">
          <span className="font-bold text-text-primary min-w-[140px]">· {tool.name}</span>
          <span className="text-sm text-text-secondary">— {tool.desc}</span>
        </div>
      ))}
    </div>
  </div>
);

export const Skills = () => {
  return (
    <div className="pt-32">
      <section className="px-6 max-w-7xl mx-auto mb-32">
        <FadeUp>
          <span className="label-mono">Skills & Technologies</span>
          <h1 className="text-6xl md:text-8xl mt-4 mb-8">Wide knowledge.<br />Deep execution.</h1>
        </FadeUp>
      </section>

      <section className="px-6 max-w-7xl mx-auto mb-32 grid grid-cols-1 lg:grid-cols-2 gap-8">
        <SkillCard 
          title="Microsoft Excel & VBA Development"
          desc="Beyond spreadsheets. I build Excel-based systems that function like lightweight ERP tools."
          points={[
            "Macro-driven automated workbooks (multi-series invoicing, payroll, inventory)",
            "Custom UserForms for data entry with validation",
            "VBA automation: one-click reporting, batch printing, auto-email triggers",
            "Dynamic dashboards with slicers, pivot logic, and conditional formatting",
            "Master databases linked across sheets with VLOOKUP, INDEX-MATCH, and array formulas"
          ]}
          level="Advanced"
          experience="Used professionally for 3+ years"
        />
        <SkillCard 
          title="Google Sheets & Apps Script Development"
          desc="Google Sheets is underestimated. In the right hands, it becomes a real-time, multi-user business system accessible from anywhere."
          points={[
            "Automated data pipelines between sheets using Apps Script",
            "Multi-user systems with role-based access",
            "Form-to-sheet automation (Google Forms + Sheets + email alerts)",
            "Scheduled scripts (daily reports auto-generated and emailed)",
            "Connected dashboards pulling from multiple sheets",
            "API integrations via Apps Script (fetch external data)"
          ]}
          level="Advanced"
          experience="Best for: Cloud-based, team-facing systems"
        />
        <SkillCard 
          title="Internal Web Application Development"
          desc="When spreadsheets hit their ceiling, I build web apps tailored to the exact workflow — no unnecessary features."
          points={[
            "Custom billing and invoicing systems with approval workflows",
            "Lightweight CRM tools (client management, follow-ups, history)",
            "Internal portals for team data entry and tracking",
            "Supabase-backed databases with real-time sync",
            "Manager dashboards with role-based views"
          ]}
          level="Intermediate-Advanced"
          experience="Stack: HTML/CSS/JS + Supabase"
        />
        <SkillCard 
          title="MIS Dashboard Design & Reporting"
          desc="A business owner should be able to see their entire operation in 60 seconds — from any device."
          points={[
            "Unified dashboards pulling from multiple data sources",
            "Debtors / Creditors / Cash Flow / P&L views",
            "Department-wise and date-wise filtering",
            "KPI tracking with trend visualization",
            "Automated data refresh (no manual updates)",
            "Exportable reports for management review"
          ]}
          level="Advanced"
          experience="Tools: Google Sheets, Power BI, Excel"
        />
      </section>

      <section className="px-6 max-w-7xl mx-auto pb-32">
        <FadeUp className="mb-12">
          <h2 className="text-4xl">Tools & Platforms</h2>
        </FadeUp>
        <div className="grid grid-cols-1 gap-8">
          <ToolCategory 
            title="Accounting & Finance"
            tools={[
              { name: "Microsoft Excel", desc: "Advanced system building & automation" },
              { name: "Tally ERP 9 / TallyPrime", desc: "Standard accounting, GST compliance" },
              { name: "Google Sheets", desc: "Cloud-based accounting & reporting" }
            ]}
          />
          <ToolCategory 
            title="Custom Clearance"
            tools={[
              { name: "ICEGate", desc: "Customs filing, Shipping Bill/Bill of Entry submission" },
              { name: "Odex", desc: "VGM, FORM 13, LEO submission" },
              { name: "MMD3", desc: "VGM, FORM 13, LEO submission" },
              { name: "Excel (Custom Tools)", desc: "Automated Pink Shipping Bill automation, VGM/DGD formats" }
            ]}
          />
          <ToolCategory 
            title="Web & Dev Tools"
            tools={[
              { name: "HTML / CSS / JS", desc: "Frontend web application development" },
              { name: "Supabase", desc: "Backend database, authentication, real-time sync" },
              { name: "API", desc: "Third-party service integrations & data exchange" },
              { name: "VPS", desc: "Virtual Private Server hosting & management" },
              { name: "CDN", desc: "Content Delivery Network for global performance" }
            ]}
          />
          <ToolCategory 
            title="Analytics"
            tools={[
              { name: "Power BI", desc: "Business Intelligence & Data Visualization" },
              { name: "Custom Web Dashboard", desc: "Tailored analytical interfaces" },
              { name: "Google Sheet", desc: "Cloud-based data analysis" },
              { name: "Excel", desc: "Advanced data modeling & reporting" }
            ]}
          />
          <ToolCategory 
            title="Automation"
            tools={[
              { name: "n8n", desc: "Workflow automation & node-based integration" },
              { name: "Openclaw", desc: "Advanced data extraction & processing" },
              { name: "AI agents", desc: "Intelligent task automation & LLM integration" },
              { name: "Scripts", desc: "VBA, App scripts, Python scripts for custom logic" },
              { name: "Custom build tools", desc: "Tailored software for unique business needs" }
            ]}
          />
        </div>
      </section>
    </div>
  );
};
