import React from 'react';
import { motion } from 'motion/react';
import { FadeUp, StaggerContainer, StaggerItem } from '@/src/components/Animations';
import { ArrowRight, Zap, ShieldAlert, TrendingUp, ArrowDown } from 'lucide-react';
import { Link } from 'react-router-dom';
import { cn } from '@/src/lib/utils';

const Connector = ({ text }: { text: string }) => (
  <FadeUp className="flex flex-col items-center py-12">
    <div className="text-text-secondary text-sm font-mono mb-4 italic">{text}</div>
    <motion.div
      animate={{ y: [0, 10, 0] }}
      transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
      className="text-accent-cyan"
    >
      <ArrowDown size={32} />
    </motion.div>
  </FadeUp>
);

export const Pitch = () => {
  return (
    <div className="pt-32">
      <section className="px-6 max-w-7xl mx-auto mb-32">
        <FadeUp>
          <span className="label-mono">The Business Case</span>
          <h1 className="text-6xl md:text-8xl mt-4 mb-8">Your business has outgrown<br />the tools you started with.</h1>
          <p className="text-2xl text-text-secondary max-w-3xl leading-relaxed">
            Here's what to do next.
          </p>
        </FadeUp>
      </section>

      {/* The Journey */}
      <section className="px-6 max-w-4xl mx-auto mb-32">
        <FadeUp className="mb-20 text-center">
          <h2 className="text-3xl md:text-5xl leading-tight">
            Every business that exists today started the same way.<br />
            <span className="text-text-secondary">Here's where yours is right now — and where it needs to go.</span>
          </h2>
        </FadeUp>

        <div className="space-y-4">
          {/* Stage 1 */}
          <FadeUp className="glass-card border-t-2 border-t-accent-cyan p-8 md:p-12 relative">
            <div className="flex flex-col md:flex-row gap-8">
              <div className="label-mono text-4xl opacity-20">01</div>
              <div className="flex-1">
                <div className="label-mono mb-4">The Beginning</div>
                <h3 className="text-2xl md:text-3xl mb-6">You started simple. That was the right call.</h3>
                <div className="text-text-secondary space-y-4 leading-relaxed">
                  <p>When the business was just getting off the ground, you didn't need complicated software. A notebook. A WhatsApp group. Maybe a basic Excel sheet to track income and expenses.</p>
                  <p>That wasn't laziness — that was wisdom. You kept costs low, stayed flexible, and focused on what mattered: getting clients and delivering work.</p>
                  <p>Google Sheets and Excel, when set up properly, can run a surprisingly large operation. They're free, familiar, and fast to set up.</p>
                  <p>For a business under ₹1–2 Crore turnover? This is exactly where you should be.</p>
                </div>
                <div className="mt-8 inline-block px-4 py-2 bg-accent-cyan/10 text-accent-cyan text-xs font-bold uppercase tracking-widest">
                  ✓ Right tool for this stage
                </div>
              </div>
            </div>
          </FadeUp>

          <Connector text="Then the business started growing..." />

          {/* Stage 2 */}
          <FadeUp className="glass-card border-t-2 border-t-amber-500 p-8 md:p-12 relative shadow-[0_0_30px_rgba(245,158,11,0.05)]">
            <div className="flex flex-col md:flex-row gap-8">
              <div className="label-mono text-4xl opacity-20 text-amber-500">02</div>
              <div className="flex-1">
                <div className="label-mono mb-4 text-amber-500">The Breaking Point</div>
                <h3 className="text-2xl md:text-3xl mb-6">Growth is good. Until your systems can't keep up with it.</h3>
                <div className="text-text-secondary space-y-4 leading-relaxed">
                  <p>More clients. More team members. More transactions. More complexity.</p>
                  <p>And suddenly — the same sheet that worked perfectly for two people is now being edited by five. Data is getting overwritten. Nobody knows which version is correct.</p>
                  <p>You're spending 20 minutes every morning just figuring out what happened yesterday.</p>
                  <p>Invoices are delayed because the billing process depends on one person who's on leave.</p>
                  <p>Your accountant is asking for reports you don't have. A client is asking about a payment you have no record of.</p>
                  <p className="text-text-primary font-bold">Sound familiar?</p>
                  <p>This is the breaking point — and almost every growing business hits it. The problem isn't the team. It's not the workload either. It's that the system was never built to scale.</p>
                </div>
                <div className="mt-8 inline-block px-4 py-2 bg-amber-500/10 text-amber-500 text-xs font-bold uppercase tracking-widest">
                  ⚠ This is where most businesses stay stuck — for years.
                </div>
              </div>
            </div>
          </FadeUp>

          <Connector text="There are two paths from here..." />

          {/* Stage 3 */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <FadeUp className="glass-card border-t-2 border-t-red-500/50 p-8">
              <div className="label-mono text-xs text-red-400 mb-4">The Expensive Mistake</div>
              <div className="text-text-secondary text-sm space-y-4 leading-relaxed">
                <p>Most business owners at this stage assume the answer is enterprise software — Zoho, SAP, Tally add-ons, or some other off-the-shelf ERP.</p>
                <p>So they spend ₹5–15 Lakh on a system that was built for the average business — not their business.</p>
                <div className="space-y-2">
                  <div className="text-text-primary font-bold">Six months later:</div>
                  <ul className="space-y-1 list-disc list-inside opacity-80">
                    <li>The team hasn't fully adopted it</li>
                    <li>Half the features are unused</li>
                    <li>The workflow was bent to fit the software</li>
                    <li>The problems that mattered are still there</li>
                  </ul>
                </div>
              </div>
            </FadeUp>

            <FadeUp className="glass-card border-t-2 border-t-accent-cyan p-8">
              <div className="label-mono text-xs text-accent-cyan mb-4">The Smarter Move</div>
              <div className="text-text-secondary text-sm space-y-4 leading-relaxed">
                <p>A system built specifically for how your business works.</p>
                <p>Not a template. Not a one-size-fits-all product. A system that speaks your language — your invoice logic, your client types, your approval process, your reports.</p>
                <p>One that your team actually uses — because it makes their job easier, not harder.</p>
                <p>One that costs a fraction of enterprise software and delivers results from day one.</p>
                <p className="text-text-primary font-bold">This is what I build.</p>
              </div>
            </FadeUp>
          </div>

          <FadeUp className="pt-12 text-center">
            <Link to="/contact" className="btn-primary inline-flex items-center gap-2">
              See what this looks like for your business <ArrowRight size={20} />
            </Link>
          </FadeUp>
        </div>
      </section>

      {/* Why Not Generic */}
      <section className="bg-surface py-32 px-6 border-y border-border mb-32">
        <div className="max-w-7xl mx-auto">
          <FadeUp className="mb-16 text-center">
            <h2 className="text-4xl md:text-5xl">The problem with off-the-shelf tools</h2>
          </FadeUp>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            {[
              {
                icon: <ShieldAlert className="text-accent-cyan mb-6" size={40} />,
                title: "You pay for what you don't use",
                desc: "Generic SaaS products come with hundreds of features. You'll use 20% of them. You'll pay for 100%."
              },
              {
                icon: <Zap className="text-accent-cyan mb-6" size={40} />,
                title: "You bend your process to fit the tool",
                desc: "The tool wasn't designed for your industry. You end up working around the software — which defeats the purpose."
              },
              {
                icon: <TrendingUp className="text-accent-cyan mb-6" size={40} />,
                title: "You can't change it",
                desc: "When your business evolves, you're stuck waiting for the vendor to update their product. Or paying extra for 'custom modules'."
              }
            ].map((item, i) => (
              <FadeUp key={i} delay={i * 0.1} className="text-center">
                <div className="flex justify-center">{item.icon}</div>
                <h3 className="text-2xl mb-4">{item.title}</h3>
                <p className="text-text-secondary leading-relaxed">{item.desc}</p>
              </FadeUp>
            ))}
          </div>
        </div>
      </section>

      {/* Roadmap */}
      <section className="px-6 max-w-7xl mx-auto pb-32">
        <FadeUp className="mb-16">
          <h2 className="text-4xl md:text-5xl">How to think about your systems as you grow</h2>
        </FadeUp>
        <div className="space-y-8">
          {[
            { range: "₹0 – ₹50L Turnover", items: ["Well-structured Google Sheets", "Basic automation with Apps Script", "Clear SOPs and documentation"] },
            { range: "₹50L – ₹2Cr Turnover", items: ["Advanced Excel/Sheets systems", "Custom billing and accounting tools", "Power BI or Looker Studio dashboards"] },
            { range: "₹2Cr – ₹10Cr Turnover", items: ["Custom internal web applications", "Supabase-backed database systems", "Role-based access, approval workflows"] },
            { range: "₹10Cr+ Turnover", items: ["Full internal ERP (custom-built)", "API integrations with banks, vendors, GST portal", "Advanced analytics and forecasting"] }
          ].map((stage, i) => (
            <FadeUp key={i} delay={i * 0.1} className="glass-card p-8 flex flex-col md:flex-row md:items-center gap-8">
              <div className="md:w-1/3 text-2xl font-display text-accent-cyan">{stage.range}</div>
              <div className="flex-1 flex flex-wrap gap-4">
                {stage.items.map((item, j) => (
                  <div key={j} className="px-4 py-2 bg-white/5 border border-white/10 text-xs uppercase tracking-widest">
                    {item}
                  </div>
                ))}
              </div>
            </FadeUp>
          ))}
        </div>
        <FadeUp className="mt-20 text-center">
          <p className="text-xl text-text-secondary mb-8">Not sure which stage you're at? Let's figure it out together.</p>
          <Link to="/contact" className="btn-primary">Book a Free Consultation</Link>
        </FadeUp>
      </section>
    </div>
  );
};
