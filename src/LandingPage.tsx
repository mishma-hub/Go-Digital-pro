import { useState } from 'react';
import { motion } from 'motion/react';
import { CheckCircle2, ArrowRight, ShieldCheck, Zap, Star } from 'lucide-react';
import { Section, Card, Button, Badge } from './components/UI';
import { Navbar, Footer } from './components/Layout';

export default function LandingPage() {
  const [email, setEmail] = useState('');

  return (
    <div className="min-h-screen bg-brand-dark">
      <Navbar />
      
      {/* AD LANDING HERO */}
      <Section className="pt-32 pb-12">
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-12 items-center">
          <div className="lg:col-span-3">
            <Badge>Exclusive Offer for US Business Owners</Badge>
            <h1 className="text-5xl md:text-7xl mb-6 leading-tight">
              WE'LL DOUBLE YOUR <span className="gradient-text">LEAD FLOW</span> IN 90 DAYS OR WE WORK FOR FREE.
            </h1>
            <p className="text-xl text-white/60 mb-8 max-w-xl">
              Stop burning money on ads that don't convert. Get a surgical, ROI-focused system built for your specific industry.
            </p>
            
            <div className="space-y-4 mb-8">
              {[
                "100% Performance-Based Guarantee",
                "Custom-Built High-Converting Funnel",
                "Real-Time ROI Tracking Dashboard",
                "Zero Long-Term Contracts"
              ].map((item, i) => (
                <div key={i} className="flex items-center gap-3">
                  <CheckCircle2 className="text-brand-purple" size={20} />
                  <span className="text-lg font-medium">{item}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-2">
            <Card className="relative">
              <div className="absolute -top-4 -right-4 bg-brand-purple text-white px-4 py-2 rounded-lg font-bold text-sm rotate-12 shadow-xl">
                LIMITED SPOTS
              </div>
              <h3 className="text-2xl mb-6 text-center">Get Your Free <span className="text-brand-purple">Growth Audit</span></h3>
              <form className="space-y-4" onSubmit={(e) => e.preventDefault()}>
                <div>
                  <label className="block text-xs font-bold uppercase text-white/40 mb-2">Full Name</label>
                  <input type="text" className="w-full bg-white/5 border border-white/10 rounded-xl p-4 focus:border-brand-purple outline-none transition-all" placeholder="John Doe" />
                </div>
                <div>
                  <label className="block text-xs font-bold uppercase text-white/40 mb-2">Business Email</label>
                  <input type="email" className="w-full bg-white/5 border border-white/10 rounded-xl p-4 focus:border-brand-purple outline-none transition-all" placeholder="john@company.com" />
                </div>
                <div>
                  <label className="block text-xs font-bold uppercase text-white/40 mb-2">Monthly Revenue</label>
                  <select className="w-full bg-brand-surface border border-white/10 rounded-xl p-4 focus:border-brand-purple outline-none transition-all">
                    <option>$0 - $10k</option>
                    <option>$10k - $50k</option>
                    <option>$50k - $200k</option>
                    <option>$200k+</option>
                  </select>
                </div>
                <Button type="submit" className="w-full !py-5 text-xl">
                  Claim My Audit Now <ArrowRight />
                </Button>
                <p className="text-[10px] text-center text-white/30 uppercase tracking-widest">
                  <ShieldCheck size={10} className="inline mr-1" /> Your data is 100% secure
                </p>
              </form>
            </Card>
          </div>
        </div>
      </Section>

      {/* SOCIAL PROOF STRIP */}
      <div className="bg-brand-surface py-8 border-y border-white/5">
        <div className="max-w-7xl mx-auto px-6 flex flex-wrap justify-center gap-12 items-center opacity-50">
          <div className="flex items-center gap-2">
            <Star className="text-yellow-500 fill-yellow-500" size={20} />
            <span className="font-bold">4.9/5 Google Rating</span>
          </div>
          <div className="flex items-center gap-2">
            <Zap className="text-brand-purple" size={20} />
            <span className="font-bold">Inc. 5000 Agency</span>
          </div>
          <div className="flex items-center gap-2">
            <ShieldCheck className="text-green-500" size={20} />
            <span className="font-bold">Meta Certified Partner</span>
          </div>
        </div>
      </div>

      {/* PAIN POINTS */}
      <Section>
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl mb-4">Why Most Agencies <span className="text-red-500">Fail You.</span></h2>
          <p className="text-white/60">We've audited over 500 accounts. Here's what we found:</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {[
            { title: "The 'Set & Forget' Trap", desc: "Most agencies set up your ads once and never look at them again while collecting your retainer." },
            { title: "Vanity Metric Lies", desc: "They show you 'clicks' and 'impressions' to hide the fact that your phone isn't ringing." },
            { title: "Zero Funnel Strategy", desc: "They send traffic to a generic homepage that doesn't convert, wasting 90% of your ad spend." }
          ].map((p, i) => (
            <div key={i} className="p-8 border-l-2 border-red-500/20 bg-red-500/5">
              <h4 className="text-xl font-bold mb-4 text-red-400">{p.title}</h4>
              <p className="text-white/60 text-sm">{p.desc}</p>
            </div>
          ))}
        </div>
      </Section>

      {/* FAQ */}
      <Section className="bg-brand-surface/30">
        <div className="max-w-3xl mx-auto">
          <h2 className="text-4xl mb-12 text-center">Frequently Asked <span className="gradient-text">Questions</span></h2>
          <div className="space-y-6">
            {[
              { q: "How soon will I see results?", a: "For Google Ads, we typically see lead flow within 48-72 hours. For SEO, it's a 3-6 month game for total dominance." },
              { q: "Do you work with my industry?", a: "We specialize in high-ticket service businesses: Law firms, Medical clinics, Contractors, and E-commerce brands doing $50k+/mo." },
              { q: "What is the Growth Audit?", a: "It's a 45-minute deep dive where we audit your current ads, competitors, and funnel. You get a custom roadmap even if you don't hire us." }
            ].map((item, i) => (
              <div key={i} className="p-6 glass-card">
                <h4 className="font-bold mb-2 text-lg">Q: {item.q}</h4>
                <p className="text-white/60">A: {item.a}</p>
              </div>
            ))}
          </div>
        </div>
      </Section>

      <Footer />
    </div>
  );
}
