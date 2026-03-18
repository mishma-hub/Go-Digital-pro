import { motion } from 'motion/react';
import { Section, Card, Badge } from './components/UI';
import { Navbar, Footer } from './components/Layout';
import { Target, TrendingUp, Users, Layout as LayoutIcon, Zap, BarChart, Search, Globe } from 'lucide-react';

export default function ServicesPage() {
  const services = [
    {
      id: "google-ads",
      title: "Google Ads (PPC)",
      icon: <Target className="text-brand-purple" size={40} />,
      headline: "Own the Top of Search Results.",
      desc: "We don't just 'run ads.' We engineer surgical PPC campaigns that target high-intent buyers at the exact moment they are ready to purchase. Our focus is on Cost Per Acquisition (CPA) and ROAS, not just clicks.",
      features: ["Keyword Research & Competitor Analysis", "High-Converting Landing Page Design", "A/B Split Testing", "Remarketing Funnels"]
    },
    {
      id: "seo",
      title: "SEO Dominance",
      icon: <Search className="text-brand-purple" size={40} />,
      headline: "Organic Traffic That Converts.",
      desc: "Stop paying for every click. We rank your business for the most profitable keywords in your industry. Our aggressive SEO strategy combines technical excellence with high-authority link building.",
      features: ["Local SEO & GMB Optimization", "Content Strategy & Authority Building", "Technical SEO Audits", "Backlink Acquisition"]
    },
    {
      id: "social-media",
      title: "Social Media Marketing",
      icon: <Users className="text-brand-purple" size={40} />,
      headline: "Scale Your Brand on Meta & TikTok.",
      desc: "We create scroll-stopping creative and data-driven targeting strategies to scale your brand across Facebook, Instagram, and TikTok. We focus on building a community that buys.",
      features: ["Creative Ad Production", "Audience Research & Targeting", "UGC Strategy", "Full-Funnel Retargeting"]
    },
    {
      id: "web-dev",
      title: "Website Development",
      icon: <LayoutIcon className="text-brand-purple" size={40} />,
      headline: "Websites Built for Conversion.",
      desc: "Most websites are just digital brochures. Ours are sales machines. We build lightning-fast, mobile-optimized sites designed to lead the visitor directly to the 'Buy' or 'Book' button.",
      features: ["Conversion Rate Optimization (CRO)", "Mobile-First Design", "Speed & Performance Tuning", "Lead Capture Integration"]
    }
  ];

  return (
    <div className="min-h-screen">
      <Navbar />
      
      <Section className="pt-40 pb-20 text-center">
        <Badge>Our Expertise</Badge>
        <h1 className="text-5xl md:text-7xl mb-6">SERVICES BUILT FOR <span className="gradient-text">ROI.</span></h1>
        <p className="text-xl text-white/60 max-w-2xl mx-auto">
          We don't offer 'packages.' We build custom growth engines based on your specific business goals and market conditions.
        </p>
      </Section>

      {services.map((s, i) => (
        <Section key={s.id} className={i % 2 === 0 ? 'bg-brand-surface/30' : ''}>
          <div className={`grid grid-cols-1 lg:grid-cols-2 gap-16 items-center ${i % 2 !== 0 ? 'lg:flex-row-reverse' : ''}`}>
            <div className={i % 2 !== 0 ? 'lg:order-2' : ''}>
              <div className="mb-6">{s.icon}</div>
              <h2 className="text-3xl md:text-5xl mb-4">{s.title}</h2>
              <h3 className="text-xl text-brand-accent mb-6 font-bold">{s.headline}</h3>
              <p className="text-white/60 mb-8 text-lg leading-relaxed">{s.desc}</p>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {s.features.map((f, idx) => (
                  <li key={idx} className="flex items-center gap-2 text-sm font-medium">
                    <Zap size={16} className="text-brand-purple" /> {f}
                  </li>
                ))}
              </ul>
            </div>
            <div className={`relative ${i % 2 !== 0 ? 'lg:order-1' : ''}`}>
              <Card className="aspect-video flex items-center justify-center bg-brand-purple/5 border-brand-purple/20">
                <BarChart size={120} className="text-brand-purple opacity-20" />
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="text-center">
                    <p className="text-4xl font-bold gradient-text">DATA DRIVEN</p>
                    <p className="text-xs uppercase tracking-[0.3em] text-white/40">Results Guaranteed</p>
                  </div>
                </div>
              </Card>
            </div>
          </div>
        </Section>
      ))}

      <Footer />
    </div>
  );
}
