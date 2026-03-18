import { motion } from 'motion/react';
import { 
  TrendingUp, 
  Target, 
  Users, 
  Layout as LayoutIcon, 
  CheckCircle2, 
  ArrowRight, 
  ShieldCheck, 
  Zap, 
  BarChart3,
  MessageSquare,
  X
} from 'lucide-react';
import { Section, Card, Button, Badge } from '../components/UI';
import { Link } from 'react-router-dom';

const testimonials = [
  { name: "Dr. Sarah Miller", biz: "Miller Dental Group", result: "340% Increase in New Patient Leads", text: "Go Digital Pro transformed our clinic. We went from struggling to fill the calendar to a 3-week waiting list in 90 days." },
  { name: "James Wilson", biz: "Wilson & Associates Law", result: "$1.2M in New Case Value", text: "Their Google Ads strategy is surgical. Every dollar we spend returns five. Best investment we've made this year." },
  { name: "Mike Thompson", biz: "Elite Contractors", result: "85 High-Ticket Leads Monthly", text: "I've tried 4 agencies. These guys are the only ones who actually understand ROI. They don't talk about clicks, they talk about cash." }
];

const caseStudies = [
  { 
    title: "E-commerce Scale-up", 
    problem: "Stagnant revenue at $20k/mo with 1.2x ROAS.", 
    strategy: "Full funnel overhaul + Meta Ads scaling.", 
    result: "$185k/mo Revenue @ 4.8x ROAS", 
    time: "6 Months" 
  },
  { 
    title: "Local HVAC Dominance", 
    problem: "Invisible on Google, relying on expensive mailers.", 
    strategy: "Local SEO + Google LSA Management.", 
    result: "#1 Ranking for 45 Keywords", 
    time: "4 Months" 
  }
];

export default function Home() {
  return (
    <div className="min-h-screen">
      {/* HERO SECTION */}
      <Section className="pt-40 pb-20 text-center relative overflow-hidden">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full bg-[radial-gradient(circle_at_center,_var(--color-brand-purple)_0%,_transparent_70%)] opacity-10 pointer-events-none" />
        
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <Badge>Trusted by 200+ US Businesses</Badge>
          <h1 className="text-5xl md:text-7xl lg:text-8xl mb-6 leading-[0.9] max-w-5xl mx-auto">
            WE BUILD <span className="gradient-text">MONEY-MAKING</span> MACHINES FOR YOUR BUSINESS.
          </h1>
          <p className="text-xl md:text-2xl text-white/60 mb-10 max-w-2xl mx-auto font-medium">
            Stop wasting money on "brand awareness." We deliver high-intent leads and massive ROI using data-driven digital marketing.
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <Link to="/contact">
              <Button variant="primary" className="text-lg w-full sm:w-auto">
                Claim Your Free Growth Audit <ArrowRight size={20} />
              </Button>
            </Link>
            <Link to="/lp">
              <Button variant="secondary" className="text-lg w-full sm:w-auto">
                View Performance LP
              </Button>
            </Link>
          </div>
          
          <div className="mt-16 flex flex-wrap justify-center gap-8 opacity-40 grayscale">
            <span className="font-display font-bold text-2xl tracking-tighter">FORBES</span>
            <span className="font-display font-bold text-2xl tracking-tighter">ENTREPRENEUR</span>
            <span className="font-display font-bold text-2xl tracking-tighter">INC 5000</span>
            <span className="font-display font-bold text-2xl tracking-tighter">BLOOMBERG</span>
          </div>
        </motion.div>
      </Section>

      {/* PROBLEM SECTION */}
      <Section className="bg-brand-surface/50">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div>
            <Badge>The Hard Truth</Badge>
            <h2 className="text-4xl md:text-5xl mb-6">Most Agencies Are <span className="text-red-500">Burning Your Budget.</span></h2>
            <p className="text-lg text-white/60 mb-8">
              They talk about "impressions," "engagement," and "reach." But you can't pay your employees with likes. You're tired of:
            </p>
            <ul className="space-y-4">
              {[
                "Paying monthly retainers with zero accountability",
                "Getting low-quality leads that never pick up the phone",
                "Being invisible on Google while your competitors scale",
                "Confusing reports that hide the lack of actual sales"
              ].map((item, i) => (
                <li key={i} className="flex items-start gap-3">
                  <X className="text-red-500 mt-1 shrink-0" size={20} />
                  <span className="font-medium">{item}</span>
                </li>
              ))}
            </ul>
          </div>
          <Card className="border-red-500/20 bg-red-500/5">
            <h3 className="text-2xl mb-4 text-red-400">The "Agency Trap"</h3>
            <p className="text-white/70 mb-6">
              90% of agencies are just "order takers." They run basic ads and hope for the best. We are performance partners. If we don't see a path to 5x ROI, we won't take your money.
            </p>
            <div className="p-4 bg-red-500/10 rounded-xl border border-red-500/20">
              <p className="text-sm italic text-red-200">
                "We wasted $45k with a 'big' agency before Go Digital Pro fixed our funnel. They saved our business."
              </p>
            </div>
          </Card>
        </div>
      </Section>

      {/* SERVICES OVERVIEW */}
      <Section id="services">
        <div className="text-center mb-16">
          <Badge>Our Arsenal</Badge>
          <h2 className="text-4xl md:text-6xl mb-4">Full-Stack <span className="gradient-text">ROI Engineering.</span></h2>
          <p className="text-white/60 max-w-2xl mx-auto">We don't just do "marketing." We build end-to-end systems that capture, nurture, and convert.</p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {[
            { icon: <Target className="text-brand-purple" />, title: "Google Ads", desc: "Surgical PPC that targets buyers at the exact moment they are looking for you." },
            { icon: <TrendingUp className="text-brand-purple" />, title: "SEO Dominance", desc: "Aggressive organic scaling to own the first page of Google for your most profitable keywords." },
            { icon: <Users className="text-brand-purple" />, title: "Social Scaling", desc: "Meta & TikTok ads that stop the scroll and drive high-volume lead flow." },
            { icon: <LayoutIcon className="text-brand-purple" />, title: "Conversion Dev", desc: "Websites and landing pages built with one goal: turning visitors into cash." }
          ].map((s, i) => (
            <Card key={i} className="hover:border-brand-purple/50 transition-all duration-500 group">
              <div className="mb-6 p-3 bg-brand-purple/10 rounded-xl w-fit group-hover:scale-110 transition-transform">
                {s.icon}
              </div>
              <h3 className="text-xl mb-3">{s.title}</h3>
              <p className="text-white/50 text-sm leading-relaxed">{s.desc}</p>
            </Card>
          ))}
        </div>
      </Section>

      {/* TESTIMONIALS */}
      <Section className="bg-brand-surface">
        <div className="text-center mb-16">
          <Badge>Proof</Badge>
          <h2 className="text-4xl md:text-6xl mb-4">Real Results. <span className="gradient-text">Real Revenue.</span></h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((t, i) => (
            <Card key={i} className="flex flex-col justify-between">
              <div>
                <div className="flex gap-1 mb-4">
                  {[...Array(5)].map((_, i) => <Zap key={i} size={16} className="text-brand-purple fill-brand-purple" />)}
                </div>
                <p className="text-lg italic mb-6">"{t.text}"</p>
              </div>
              <div>
                <p className="font-bold text-brand-accent">{t.result}</p>
                <p className="font-display font-bold">{t.name}</p>
                <p className="text-xs text-white/40 uppercase tracking-widest">{t.biz}</p>
              </div>
            </Card>
          ))}
        </div>
      </Section>

      {/* CASE STUDIES */}
      <Section id="case-studies">
        <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-6">
          <div className="max-w-xl">
            <Badge>Case Studies</Badge>
            <h2 className="text-4xl md:text-5xl">The <span className="gradient-text">Numbers</span> Don't Lie.</h2>
          </div>
          <Link to="/contact">
            <Button variant="secondary">View All Case Studies</Button>
          </Link>
        </div>
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {caseStudies.map((cs, i) => (
            <Card key={i} className="!p-0 overflow-hidden flex flex-col md:flex-row">
              <div className="w-full md:w-1/3 bg-brand-purple/20 flex items-center justify-center p-8">
                <BarChart3 size={64} className="text-brand-purple" />
              </div>
              <div className="p-8 flex-1">
                <h3 className="text-2xl mb-2">{cs.title}</h3>
                <div className="space-y-4 mb-6">
                  <div>
                    <p className="text-xs uppercase text-white/40 font-bold">The Problem</p>
                    <p className="text-sm">{cs.problem}</p>
                  </div>
                  <div>
                    <p className="text-xs uppercase text-white/40 font-bold">The Result</p>
                    <p className="text-xl font-bold text-brand-accent">{cs.result}</p>
                  </div>
                </div>
                <div className="flex items-center gap-2 text-xs text-white/40">
                  <ShieldCheck size={14} /> Verified ROI in {cs.time}
                </div>
              </div>
            </Card>
          ))}
        </div>
      </Section>

      {/* WHY CHOOSE US / AUTHORITY */}
      <Section className="bg-brand-purple/5 rounded-[3rem] border border-brand-purple/10 my-12">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div className="relative">
            <div className="absolute -top-10 -left-10 w-40 h-40 bg-brand-purple/20 blur-3xl rounded-full" />
            <h2 className="text-4xl md:text-5xl mb-8">Why Elite US Businesses <span className="gradient-text">Choose Us.</span></h2>
            <div className="space-y-8">
              {[
                { title: "ROI-First Mentality", desc: "We don't care about vanity metrics. If it doesn't lead to a sale, it's a waste of time." },
                { title: "Proprietary Lead Systems", desc: "We use custom-built automation to ensure every lead is qualified and followed up with in seconds." },
                { title: "No Long-Term Contracts", desc: "We earn your business every single month. If we don't perform, you don't pay." }
              ].map((item, i) => (
                <div key={i} className="flex gap-4">
                  <div className="shrink-0 w-12 h-12 bg-brand-purple rounded-full flex items-center justify-center font-bold text-xl">
                    {i + 1}
                  </div>
                  <div>
                    <h4 className="text-xl font-bold mb-1">{item.title}</h4>
                    <p className="text-white/60">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
          <Card className="relative z-10">
            <h3 className="text-2xl mb-6">Irresistible Growth Offer</h3>
            <p className="text-white/70 mb-8">
              We're so confident in our systems that we offer a **100% Risk-Free Guarantee**. If we don't hit our agreed-upon lead targets in the first 60 days, we work for free until we do.
            </p>
            <div className="space-y-4 mb-8">
              <div className="flex items-center gap-3">
                <CheckCircle2 className="text-brand-purple" />
                <span>Free $2,500 Strategy Audit</span>
              </div>
              <div className="flex items-center gap-3">
                <CheckCircle2 className="text-brand-purple" />
                <span>Competitor Intelligence Report</span>
              </div>
              <div className="flex items-center gap-3">
                <CheckCircle2 className="text-brand-purple" />
                <span>Custom ROI Projection Model</span>
              </div>
            </div>
            <Link to="/contact">
              <Button className="w-full">Claim Your Free Audit</Button>
            </Link>
            <p className="text-center text-xs text-white/40 mt-4 uppercase tracking-widest">Only 3 spots available for March</p>
          </Card>
        </div>
      </Section>

      {/* FINAL CTA */}
      <Section className="text-center py-32">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
        >
          <h2 className="text-5xl md:text-7xl lg:text-8xl mb-8">READY TO <span className="gradient-text">SCALE?</span></h2>
          <p className="text-xl text-white/60 mb-12 max-w-2xl mx-auto">
            Don't let another month of mediocre results pass by. Book your free audit today and see exactly how we'll double your revenue.
          </p>
          <div className="flex flex-col items-center gap-6">
            <Link to="/contact">
              <Button variant="primary" className="!px-12 !py-6 text-2xl">
                Get Started Now <ArrowRight size={28} />
              </Button>
            </Link>
            <div className="flex items-center gap-4 text-white/40">
              <div className="flex -space-x-2">
                {[1,2,3,4].map(i => (
                  <div key={i} className="w-8 h-8 rounded-full border-2 border-brand-dark bg-brand-surface flex items-center justify-center text-[10px] font-bold">
                    U{i}
                  </div>
                ))}
              </div>
              <p className="text-sm">Joined by 12 new clients this month</p>
            </div>
          </div>
        </motion.div>
      </Section>
    </div>
  );
}
