import { motion } from 'motion/react';
import { Section, Card, Badge, Button } from './components/UI';
import { Navbar, Footer } from './components/Layout';
import { ShieldCheck, Target, Zap, Users, Award } from 'lucide-react';

export default function AboutPage() {
  return (
    <div className="min-h-screen">
      <Navbar />
      
      <Section className="pt-40 pb-20">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div>
            <Badge>Our Mission</Badge>
            <h1 className="text-5xl md:text-7xl mb-6">WE EXIST TO <span className="gradient-text">SCALE</span> US BUSINESSES.</h1>
            <p className="text-xl text-white/60 mb-8">
              Go Digital Pro wasn't started in a boardroom. It was started in the trenches of small business marketing, where we realized that 99% of agencies were failing their clients.
            </p>
            <p className="text-lg text-white/50 mb-8">
              We saw business owners wasting their life savings on "brand awareness" while their competitors dominated the market. We decided to change that by building an agency that focuses on one thing: **The Bottom Line.**
            </p>
            <div className="flex gap-4">
              <div className="text-center p-4 glass-card flex-1">
                <p className="text-3xl font-bold text-brand-purple">$50M+</p>
                <p className="text-xs text-white/40 uppercase">Ad Spend Managed</p>
              </div>
              <div className="text-center p-4 glass-card flex-1">
                <p className="text-3xl font-bold text-brand-purple">200+</p>
                <p className="text-xs text-white/40 uppercase">Active Clients</p>
              </div>
            </div>
          </div>
          <div className="relative">
            <div className="absolute inset-0 bg-brand-purple/20 blur-3xl rounded-full" />
            <Card className="relative z-10 !p-12 border-brand-purple/30">
              <h3 className="text-2xl mb-6">The "Go Digital" Standard</h3>
              <ul className="space-y-6">
                {[
                  { icon: <Target className="text-brand-purple" />, title: "Radical Transparency", desc: "You see every dollar spent and every lead generated in real-time." },
                  { icon: <Zap className="text-brand-purple" />, title: "Speed of Execution", desc: "In digital marketing, the fast eat the slow. We move at the speed of the market." },
                  { icon: <ShieldCheck className="text-brand-purple" />, title: "Guaranteed Results", desc: "We don't hide behind contracts. We stand behind our performance." }
                ].map((item, i) => (
                  <li key={i} className="flex gap-4">
                    <div className="shrink-0">{item.icon}</div>
                    <div>
                      <h4 className="font-bold">{item.title}</h4>
                      <p className="text-sm text-white/60">{item.desc}</p>
                    </div>
                  </li>
                ))}
              </ul>
            </Card>
          </div>
        </div>
      </Section>

      <Section className="bg-brand-surface">
        <div className="text-center mb-16">
          <Badge>Why We're Different</Badge>
          <h2 className="text-4xl md:text-6xl mb-4">Not Your Average <span className="gradient-text">Agency.</span></h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <Card>
            <Users className="text-brand-purple mb-4" size={32} />
            <h4 className="text-xl font-bold mb-2">US-Based Team</h4>
            <p className="text-white/60 text-sm">No outsourcing to low-cost centers. Your account is managed by experts right here in the USA who understand your market.</p>
          </Card>
          <Card>
            <Award className="text-brand-purple mb-4" size={32} />
            <h4 className="text-xl font-bold mb-2">Certified Partners</h4>
            <p className="text-white/60 text-sm">We are Google Premier Partners and Meta Certified. We have direct access to platform support and beta features.</p>
          </Card>
          <Card>
            <Zap className="text-brand-purple mb-4" size={32} />
            <h4 className="text-xl font-bold mb-2">Proprietary Tech</h4>
            <p className="text-white/60 text-sm">We use custom AI and automation tools to optimize your campaigns 24/7, far beyond what manual management can achieve.</p>
          </Card>
        </div>
      </Section>

      <Footer />
    </div>
  );
}
