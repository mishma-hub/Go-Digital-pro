import { useState } from 'react';
import { motion } from 'motion/react';
import { Section, Card, Button, Badge } from './components/UI';
import { Navbar, Footer } from './components/Layout';
import { Mail, Phone, MapPin, MessageSquare, Send, CheckCircle2 } from 'lucide-react';

export default function ContactPage() {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div className="min-h-screen">
      <Navbar />
      
      <Section className="pt-40 pb-20">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          <div>
            <Badge>Contact Us</Badge>
            <h1 className="text-5xl md:text-7xl mb-6">LET'S TALK <span className="gradient-text">GROWTH.</span></h1>
            <p className="text-xl text-white/60 mb-12">
              Ready to stop guessing and start scaling? Fill out the form to book your free Growth Audit. We'll show you exactly where your competitors are beating you and how we'll take back the market.
            </p>
            
            <div className="space-y-8">
              <div className="flex items-center gap-6">
                <div className="w-12 h-12 bg-brand-purple/10 rounded-full flex items-center justify-center text-brand-purple">
                  <Phone size={24} />
                </div>
                <div>
                  <p className="text-xs uppercase text-white/40 font-bold">Call Us Directly</p>
                  <p className="text-xl font-bold">+1 (888) 555-GROW</p>
                </div>
              </div>
              <div className="flex items-center gap-6">
                <div className="w-12 h-12 bg-brand-purple/10 rounded-full flex items-center justify-center text-brand-purple">
                  <Mail size={24} />
                </div>
                <div>
                  <p className="text-xs uppercase text-white/40 font-bold">Email Our Strategy Team</p>
                  <p className="text-xl font-bold">growth@godigitalpro.com</p>
                </div>
              </div>
              <div className="flex items-center gap-6">
                <div className="w-12 h-12 bg-brand-purple/10 rounded-full flex items-center justify-center text-brand-purple">
                  <MapPin size={24} />
                </div>
                <div>
                  <p className="text-xs uppercase text-white/40 font-bold">Headquarters</p>
                  <p className="text-xl font-bold">Austin, Texas, USA</p>
                </div>
              </div>
            </div>
          </div>

          <div>
            {!submitted ? (
              <Card className="!p-10 border-brand-purple/30">
                <h3 className="text-2xl mb-8 flex items-center gap-2">
                  <MessageSquare className="text-brand-purple" /> Request Your Free Audit
                </h3>
                <form className="space-y-6" onSubmit={handleSubmit}>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-xs font-bold uppercase text-white/40 mb-2">First Name</label>
                      <input required type="text" className="w-full bg-white/5 border border-white/10 rounded-xl p-4 focus:border-brand-purple outline-none transition-all" placeholder="John" />
                    </div>
                    <div>
                      <label className="block text-xs font-bold uppercase text-white/40 mb-2">Last Name</label>
                      <input required type="text" className="w-full bg-white/5 border border-white/10 rounded-xl p-4 focus:border-brand-purple outline-none transition-all" placeholder="Doe" />
                    </div>
                  </div>
                  <div>
                    <label className="block text-xs font-bold uppercase text-white/40 mb-2">Business Email</label>
                    <input required type="email" className="w-full bg-white/5 border border-white/10 rounded-xl p-4 focus:border-brand-purple outline-none transition-all" placeholder="john@company.com" />
                  </div>
                  <div>
                    <label className="block text-xs font-bold uppercase text-white/40 mb-2">Website URL</label>
                    <input type="url" className="w-full bg-white/5 border border-white/10 rounded-xl p-4 focus:border-brand-purple outline-none transition-all" placeholder="https://yourbusiness.com" />
                  </div>
                  <div>
                    <label className="block text-xs font-bold uppercase text-white/40 mb-2">What's your biggest challenge?</label>
                    <textarea className="w-full bg-white/5 border border-white/10 rounded-xl p-4 focus:border-brand-purple outline-none transition-all h-32" placeholder="Tell us about your goals..."></textarea>
                  </div>
                  <Button type="submit" className="w-full !py-5 text-xl">
                    Send My Request <Send size={20} />
                  </Button>
                  <p className="text-center text-xs text-white/40">
                    Average response time: 14 minutes
                  </p>
                </form>
              </Card>
            ) : (
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="h-full flex flex-col items-center justify-center text-center glass-card p-12 border-green-500/30"
              >
                <div className="w-20 h-20 bg-green-500/20 rounded-full flex items-center justify-center text-green-500 mb-6">
                  <CheckCircle2 size={48} />
                </div>
                <h3 className="text-3xl mb-4">Request Received!</h3>
                <p className="text-white/60 mb-8">
                  One of our senior growth strategists will be in touch within the next 30 minutes to schedule your audit.
                </p>
                <Button variant="secondary" onClick={() => setSubmitted(false)}>Send Another Message</Button>
              </motion.div>
            )}
          </div>
        </div>
      </Section>

      <Footer />
    </div>
  );
}
