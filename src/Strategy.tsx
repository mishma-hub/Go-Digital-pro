import { Section, Card, Badge } from './components/UI';
import { Navbar, Footer } from './components/Layout';
import { CheckCircle2, Mail, MessageSquare, Calendar, BarChart, Search, Target } from 'lucide-react';

export default function StrategyPage() {
  const blogTopics = [
    { topic: "How to Scale Your Law Firm with Google Ads", keywords: "law firm marketing, google ads for lawyers", intent: "Commercial" },
    { topic: "10 SEO Mistakes Killing Your Local Business", keywords: "local seo tips, small business seo", intent: "Informational" },
    { topic: "Why Your Website Isn't Generating Leads (And How to Fix It)", keywords: "conversion rate optimization, lead gen websites", intent: "Commercial" },
    { topic: "The Ultimate Guide to HVAC Digital Marketing in 2026", keywords: "hvac marketing, contractor leads", intent: "Informational/Commercial" },
    { topic: "Google LSA vs. Google Ads: Which is Better for Contractors?", keywords: "google local services ads, ppc for contractors", intent: "Comparison" },
    // ... and so on
  ];

  return (
    <div className="min-h-screen">
      <Navbar />
      
      <Section className="pt-40 pb-20">
        <Badge>The Go Digital Pro Blueprint</Badge>
        <h1 className="text-5xl md:text-7xl mb-12">OUR <span className="gradient-text">STRATEGY</span> FOR YOUR SUCCESS.</h1>
        
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          <div className="lg:col-span-2 space-y-12">
            <div>
              <h2 className="text-3xl font-bold mb-6 flex items-center gap-2">
                <Target className="text-brand-purple" /> 1. Lead Capture & Automation System
              </h2>
              <Card className="space-y-6">
                <div className="p-4 bg-brand-purple/10 rounded-xl border border-brand-purple/20">
                  <h4 className="font-bold mb-2">Lead Form Structure</h4>
                  <p className="text-sm text-white/60">Multi-step qualification form to filter out 'tire kickers' and identify high-value prospects.</p>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="p-4 border border-white/10 rounded-xl">
                    <h5 className="font-bold text-sm mb-2">Qualification Questions</h5>
                    <ul className="text-xs text-white/50 space-y-1">
                      <li>• Monthly Marketing Budget?</li>
                      <li>• Current Monthly Revenue?</li>
                      <li>• Primary Growth Goal?</li>
                      <li>• Decision Maker Status?</li>
                    </ul>
                  </div>
                  <div className="p-4 border border-white/10 rounded-xl">
                    <h5 className="font-bold text-sm mb-2">Automation Flow</h5>
                    <ul className="text-xs text-white/50 space-y-1">
                      <li>• Instant SMS: "Thanks [Name]! Checking your site now..."</li>
                      <li>• 5-Min Email: Custom video audit link</li>
                      <li>• CRM Sync: Auto-assign to Senior Strategist</li>
                    </ul>
                  </div>
                </div>
              </Card>
            </div>

            <div>
              <h2 className="text-3xl font-bold mb-6 flex items-center gap-2">
                <Search className="text-brand-purple" /> 2. SEO Content Strategy
              </h2>
              <Card>
                <div className="overflow-x-auto">
                  <table className="w-full text-left text-sm">
                    <thead>
                      <tr className="border-b border-white/10">
                        <th className="pb-4 font-bold">Topic</th>
                        <th className="pb-4 font-bold">Primary Keyword</th>
                        <th className="pb-4 font-bold">Intent</th>
                      </tr>
                    </thead>
                    <tbody className="text-white/60">
                      {blogTopics.map((t, i) => (
                        <tr key={i} className="border-b border-white/5">
                          <td className="py-4 pr-4">{t.topic}</td>
                          <td className="py-4 pr-4">{t.keywords}</td>
                          <td className="py-4">{t.intent}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </Card>
            </div>
          </div>

          <div className="space-y-8">
            <Card className="border-brand-purple/30">
              <h3 className="text-xl font-bold mb-4 flex items-center gap-2">
                <Calendar className="text-brand-purple" /> 7-Day Follow-up Sequence
              </h3>
              <div className="space-y-4">
                {[
                  { day: "Day 1", action: "Value-driven case study email" },
                  { day: "Day 2", action: "SMS: 'Did you see the ROI model?'" },
                  { day: "Day 3", action: "Competitor gap analysis report" },
                  { day: "Day 5", action: "Personal invite to strategy call" },
                  { day: "Day 7", action: "The 'Break-up' email (High conversion)" }
                ].map((step, i) => (
                  <div key={i} className="flex gap-3 items-start">
                    <div className="w-8 h-8 rounded-full bg-brand-purple/20 flex items-center justify-center text-[10px] font-bold shrink-0">
                      {step.day}
                    </div>
                    <p className="text-sm text-white/70">{step.action}</p>
                  </div>
                ))}
              </div>
            </Card>

            <Card className="bg-gradient-to-br from-brand-purple/20 to-transparent">
              <h3 className="text-xl font-bold mb-4">Irresistible Offer</h3>
              <p className="text-sm text-white/70 mb-6">
                "We'll build your entire lead generation system for $0 upfront. You only pay when we hit the agreed-upon lead targets."
              </p>
              <div className="space-y-2">
                <div className="flex items-center gap-2 text-xs">
                  <CheckCircle2 size={14} className="text-brand-purple" /> Risk Reversal: 100% Money Back
                </div>
                <div className="flex items-center gap-2 text-xs">
                  <CheckCircle2 size={14} className="text-brand-purple" /> Bonus: Free CRM Setup
                </div>
              </div>
            </Card>
          </div>
        </div>
      </Section>

      <Footer />
    </div>
  );
}
