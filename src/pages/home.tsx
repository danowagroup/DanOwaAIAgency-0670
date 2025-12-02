import { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  Bot, 
  Video, 
  Briefcase, 
  ArrowRight, 
  CheckCircle, 
  Mail,
  Sparkles,
  Zap,
  TrendingUp,
  Shield,
  Users,
  Clock,
  Target,
  Globe,
  MessageSquare,
  Brain,
  Lock,
  Blocks,
  ShoppingCart,
  Workflow,
  Image as ImageIcon,
  Mic
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { siteConfig } from '@/config';

const fadeInUp = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0 }
};

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1
    }
  }
};

export default function HomePage() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    company: '',
    message: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<'idle' | 'success' | 'error'>('idle');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    setSubmitStatus('success');
    setIsSubmitting(false);
    setFormData({ name: '', email: '', company: '', message: '' });
    
    setTimeout(() => setSubmitStatus('idle'), 5000);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData(prev => ({
      ...prev,
      [e.target.name]: e.target.value
    }));
  };

  const scrollToContact = () => {
    document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-background">
      <header className="fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-lg border-b border-border">
        <div className="container mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <img src="/logo.png" alt="DanOwa International LLC" className="h-10 w-auto" />
            <div className="hidden sm:block">
              <h1 className="text-xl font-bold text-foreground">DanOwa International LLC</h1>
              <p className="text-xs text-muted-foreground">California, USA</p>
            </div>
          </div>
          <nav className="flex items-center gap-4">
            <Button variant="ghost" onClick={() => document.getElementById('services')?.scrollIntoView({ behavior: 'smooth' })}>
              Services
            </Button>
            <Button variant="ghost" onClick={() => document.getElementById('solutions')?.scrollIntoView({ behavior: 'smooth' })}>
              Solutions
            </Button>
            <Button onClick={scrollToContact}>
              Contact Us
            </Button>
          </nav>
        </div>
      </header>

      <section className="relative pt-32 pb-20 overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img 
            src="/hero-business.png" 
            alt="Business AI Solutions" 
            className="w-full h-full object-cover opacity-20"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-background/50 via-background/80 to-background"></div>
        </div>
        
        <div className="container mx-auto px-6 relative z-10">
          <motion.div
            initial="hidden"
            animate="visible"
            variants={staggerContainer}
            className="max-w-4xl mx-auto text-center"
          >
            <motion.div variants={fadeInUp} className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-blue-500/10 text-blue-600 dark:text-blue-400 mb-6 border border-blue-500/20">
              <Sparkles className="w-4 h-4" />
              <span className="text-sm font-medium">Leading AI Solutions Provider</span>
            </motion.div>
            
            <motion.h1 
              variants={fadeInUp}
              className="text-5xl sm:text-6xl lg:text-7xl font-bold text-foreground mb-6 leading-tight"
            >
              Unlock AI Power Across{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-red-600">
                Every Business Dimension
              </span>
            </motion.h1>
            
            <motion.p 
              variants={fadeInUp}
              className="text-xl sm:text-2xl text-muted-foreground mb-10 max-w-3xl mx-auto"
            >
              Scalable, modular AI solution suite for growth, automation, and innovation
            </motion.p>
            
            <motion.div 
              variants={fadeInUp}
              className="flex flex-col sm:flex-row gap-4 justify-center"
            >
              <Button size="lg" className="text-lg px-8 py-6 bg-blue-600 hover:bg-blue-700" onClick={scrollToContact}>
                Get Started Today
                <ArrowRight className="ml-2 w-5 h-5" />
              </Button>
              <Button size="lg" variant="outline" className="text-lg px-8 py-6 border-2" onClick={scrollToContact}>
                Request Demo
              </Button>
            </motion.div>
          </motion.div>
        </div>
      </section>

      <section className="py-20 bg-muted/30">
        <div className="container mx-auto px-6">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={staggerContainer}
            className="max-w-4xl mx-auto"
          >
            <motion.div variants={fadeInUp} className="text-center mb-12">
              <h2 className="text-4xl sm:text-5xl font-bold text-foreground mb-6">
                About DanOwa International LLC
              </h2>
              <p className="text-lg text-muted-foreground leading-relaxed">
                DanOwa International LLC is a California-based AI agency focused on automation, media services, and business consultancy. 
                We help companies transform how they work by using AI in simple, effective, and realistic ways. 
                Our team prioritizes clarity, results, and long-term partnerships.
              </p>
            </motion.div>

            <motion.div variants={fadeInUp} className="bg-background rounded-2xl p-8 border border-border shadow-lg">
              <h3 className="text-2xl font-bold text-foreground mb-4">AI Solutions for Modern Business</h3>
              <p className="text-muted-foreground leading-relaxed">
                At DanOwa International LLC, we help companies use AI in practical ways. Whether you want to automate work, 
                improve your digital presence, or make smarter decisions with data, we offer solutions that are easy to adopt 
                and deliver real results. We're based in California, USA, and work with businesses of all sizes.
              </p>
            </motion.div>
          </motion.div>
        </div>
      </section>

      <section id="services" className="py-20">
        <div className="container mx-auto px-6">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={staggerContainer}
          >
            <motion.div variants={fadeInUp} className="text-center mb-16">
              <h2 className="text-4xl sm:text-5xl font-bold text-foreground mb-4">Our Services</h2>
              <p className="text-xl text-muted-foreground">Comprehensive AI solutions tailored to your business needs</p>
            </motion.div>

            <div className="grid md:grid-cols-3 gap-8 max-w-7xl mx-auto">
              <motion.div 
                variants={fadeInUp}
                className="group bg-background rounded-2xl p-8 border border-border shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-2"
              >
                <div className="w-16 h-16 rounded-xl bg-blue-500/10 flex items-center justify-center mb-6 group-hover:bg-blue-500/20 transition-colors">
                  <Bot className="w-8 h-8 text-blue-600" />
                </div>
                <h3 className="text-2xl font-bold text-foreground mb-4">Automation</h3>
                <img src="/automation.png" alt="Automation Services" className="w-full h-48 object-cover rounded-lg mb-4" />
                <p className="text-muted-foreground leading-relaxed">
                  We streamline everyday operations by replacing manual work with automated workflows. This helps you reduce errors, 
                  save time, and increase efficiency across sales, customer service, HR, finance, and logistics.
                </p>
              </motion.div>

              <motion.div 
                variants={fadeInUp}
                className="group bg-background rounded-2xl p-8 border border-border shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-2"
              >
                <div className="w-16 h-16 rounded-xl bg-red-500/10 flex items-center justify-center mb-6 group-hover:bg-red-500/20 transition-colors">
                  <Video className="w-8 h-8 text-red-600" />
                </div>
                <h3 className="text-2xl font-bold text-foreground mb-4">Media</h3>
                <img src="/media.png" alt="Media Services" className="w-full h-48 object-cover rounded-lg mb-4" />
                <p className="text-muted-foreground leading-relaxed">
                  We support your brand with AI-powered media and marketing services, including video creation, social media content, 
                  short-form videos, and copywriting. You get consistent, high-quality content without the heavy workload.
                </p>
              </motion.div>

              <motion.div 
                variants={fadeInUp}
                className="group bg-background rounded-2xl p-8 border border-border shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-2"
              >
                <div className="w-16 h-16 rounded-xl bg-purple-500/10 flex items-center justify-center mb-6 group-hover:bg-purple-500/20 transition-colors">
                  <Briefcase className="w-8 h-8 text-purple-600" />
                </div>
                <h3 className="text-2xl font-bold text-foreground mb-4">Business Consultancy</h3>
                <img src="/consultancy.png" alt="Consultancy Services" className="w-full h-48 object-cover rounded-lg mb-4" />
                <p className="text-muted-foreground leading-relaxed">
                  We guide you through the AI adoption process with clear strategies, AI integration roadmaps, data-driven insights, 
                  and team training. Our goal is to help you use AI confidently and effectively.
                </p>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </section>

      <section id="solutions" className="py-20 bg-muted/30">
        <div className="container mx-auto px-6">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={staggerContainer}
          >
            <motion.div variants={fadeInUp} className="text-center mb-16">
              <h2 className="text-4xl sm:text-5xl font-bold text-foreground mb-4">Solutions Overview</h2>
              <p className="text-xl text-muted-foreground">Modular AI services designed to scale with your business</p>
            </motion.div>

            <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 max-w-7xl mx-auto">
              {[
                { icon: Users, title: 'AI Agency Services', color: 'blue' },
                { icon: Zap, title: 'AI Automations', color: 'yellow' },
                { icon: Sparkles, title: 'AI Branding & Marketing', color: 'pink' },
                { icon: ShoppingCart, title: 'AI Ecommerce', color: 'green' },
                { icon: Workflow, title: 'AI Workflows', color: 'purple' },
                { icon: ImageIcon, title: 'AI Diffusion Models', color: 'indigo' },
                { icon: MessageSquare, title: 'AI Personality Prompts', color: 'cyan' },
                { icon: Mic, title: 'AI Prompt Engineering', color: 'orange' },
                { icon: Globe, title: 'AI SaaS Solutions', color: 'teal' },
                { icon: Brain, title: 'AI Cognitive Development', color: 'violet' },
                { icon: Blocks, title: 'AI Building Blocks', color: 'rose' },
                { icon: Lock, title: 'AI & Blockchain Finance', color: 'red' }
              ].map((solution, index) => (
                <motion.div
                  key={index}
                  variants={fadeInUp}
                  className="group bg-background rounded-xl p-6 border border-border hover:shadow-lg transition-all duration-300 hover:-translate-y-1"
                >
                  <div className={`w-12 h-12 rounded-lg bg-${solution.color}-500/10 flex items-center justify-center mb-4 group-hover:bg-${solution.color}-500/20 transition-colors`}>
                    <solution.icon className={`w-6 h-6 text-${solution.color}-600`} />
                  </div>
                  <h3 className="text-lg font-semibold text-foreground">{solution.title}</h3>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      <section className="py-20">
        <div className="container mx-auto px-6">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={staggerContainer}
          >
            <motion.div variants={fadeInUp} className="text-center mb-16">
              <h2 className="text-4xl sm:text-5xl font-bold text-foreground mb-4">Trending AI Services</h2>
              <p className="text-xl text-muted-foreground">Stay ahead with cutting-edge AI capabilities</p>
            </motion.div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-7xl mx-auto">
              {[
                {
                  title: 'Agentic AI',
                  description: 'Smart AI agents that can handle tasks and make decisions with minimal supervision',
                  icon: Bot
                },
                {
                  title: 'Hyper-Personalization',
                  description: 'Tailored customer experiences and recommendations for higher engagement',
                  icon: Target
                },
                {
                  title: 'Conversational AI',
                  description: 'Advanced chatbots and voice assistants for support, sales, and internal queries',
                  icon: MessageSquare
                },
                {
                  title: 'Contextual AI',
                  description: "AI systems that understand and use your company's own data for accurate answers",
                  icon: Brain
                },
                {
                  title: 'Predictive Analytics',
                  description: 'Forecasting for sales, inventory, customer behavior, and operations',
                  icon: TrendingUp
                },
                {
                  title: 'No-Code AI Tools',
                  description: 'Easy-to-use AI solutions your team can run without technical skills',
                  icon: Blocks
                },
                {
                  title: 'AI Governance',
                  description: 'Guidance on security, compliance, data privacy, and responsible usage',
                  icon: Shield
                }
              ].map((service, index) => (
                <motion.div
                  key={index}
                  variants={fadeInUp}
                  className="group bg-background rounded-xl p-6 border border-border hover:shadow-lg transition-all duration-300 hover:-translate-y-1"
                >
                  <div className="w-12 h-12 rounded-lg bg-blue-500/10 flex items-center justify-center mb-4 group-hover:bg-blue-500/20 transition-colors">
                    <service.icon className="w-6 h-6 text-blue-600" />
                  </div>
                  <h3 className="text-xl font-bold text-foreground mb-2">{service.title}</h3>
                  <p className="text-muted-foreground text-sm leading-relaxed">{service.description}</p>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      <section className="py-20 bg-muted/30">
        <div className="container mx-auto px-6">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={staggerContainer}
            className="max-w-6xl mx-auto"
          >
            <div className="grid md:grid-cols-2 gap-12">
              <motion.div variants={fadeInUp}>
                <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-6">Why Choose Us</h2>
                <div className="space-y-4">
                  {[
                    'Clear, practical guidance',
                    'Fast and easy implementation',
                    'Solutions that save time and reduce costs',
                    'Ongoing support after launch',
                    'Scalable systems for businesses of any size'
                  ].map((item, index) => (
                    <div key={index} className="flex items-start gap-3">
                      <CheckCircle className="w-6 h-6 text-blue-600 flex-shrink-0 mt-1" />
                      <p className="text-lg text-muted-foreground">{item}</p>
                    </div>
                  ))}
                </div>
              </motion.div>

              <motion.div variants={fadeInUp}>
                <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-6">What You Gain</h2>
                <div className="space-y-4">
                  {[
                    { icon: Zap, text: 'More efficient operations' },
                    { icon: TrendingUp, text: 'Stronger online presence' },
                    { icon: Brain, text: 'Better decision-making' },
                    { icon: Users, text: 'Improved customer experience' },
                    { icon: Clock, text: 'Lower operational overhead' }
                  ].map((item, index) => (
                    <div key={index} className="flex items-start gap-3">
                      <div className="w-10 h-10 rounded-lg bg-blue-500/10 flex items-center justify-center flex-shrink-0">
                        <item.icon className="w-5 h-5 text-blue-600" />
                      </div>
                      <p className="text-lg text-muted-foreground mt-2">{item.text}</p>
                    </div>
                  ))}
                </div>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </section>

      <section id="contact" className="py-20 bg-gradient-to-br from-blue-600 to-red-600 relative overflow-hidden">
        <div className="absolute inset-0 bg-grid-white/10"></div>
        <div className="container mx-auto px-6 relative z-10">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={staggerContainer}
            className="max-w-4xl mx-auto text-center"
          >
            <motion.div variants={fadeInUp} className="text-white mb-12">
              <h2 className="text-4xl sm:text-5xl font-bold mb-4">
                Ready to explore how AI can help your business grow?
              </h2>
              <p className="text-xl text-white/90">Talk to our team today</p>
            </motion.div>

            <motion.div variants={fadeInUp} className="bg-background rounded-2xl p-8 shadow-2xl">
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <Input
                      name="name"
                      placeholder="Your Name"
                      value={formData.name}
                      onChange={handleChange}
                      required
                      className="h-12"
                    />
                  </div>
                  <div>
                    <Input
                      name="email"
                      type="email"
                      placeholder="Your Email"
                      value={formData.email}
                      onChange={handleChange}
                      required
                      className="h-12"
                    />
                  </div>
                </div>
                <div>
                  <Input
                    name="company"
                    placeholder="Company Name"
                    value={formData.company}
                    onChange={handleChange}
                    className="h-12"
                  />
                </div>
                <div>
                  <Textarea
                    name="message"
                    placeholder="Tell us about your project..."
                    value={formData.message}
                    onChange={handleChange}
                    required
                    rows={6}
                    className="resize-none"
                  />
                </div>

                {submitStatus === 'success' && (
                  <div className="bg-green-500/10 border border-green-500/20 text-green-600 dark:text-green-400 rounded-lg p-4 flex items-center gap-2">
                    <CheckCircle className="w-5 h-5" />
                    <span>Thank you! We'll be in touch soon.</span>
                  </div>
                )}

                <Button 
                  type="submit" 
                  size="lg" 
                  className="w-full h-12 text-lg bg-blue-600 hover:bg-blue-700"
                  disabled={isSubmitting}
                >
                  {isSubmitting ? 'Sending...' : 'Send Message'}
                  {!isSubmitting && <ArrowRight className="ml-2 w-5 h-5" />}
                </Button>
              </form>

              <div className="mt-8 pt-8 border-t border-border">
                <div className="flex items-center justify-center gap-2 text-muted-foreground">
                  <Mail className="w-5 h-5" />
                  <a href={`mailto:${siteConfig.contact.email}`} className="hover:text-blue-600 transition-colors">
                    {siteConfig.contact.email}
                  </a>
                </div>
                <p className="text-sm text-muted-foreground mt-2">
                  Also: info@danowainternational.us
                </p>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </section>

      <footer className="py-12 bg-background border-t border-border">
        <div className="container mx-auto px-6">
          <div className="flex flex-col items-center text-center space-y-6">
            <div className="flex items-center gap-3">
              <img src="/logo.png" alt="DanOwa International LLC" className="h-12 w-auto" />
              <div>
                <h3 className="text-xl font-bold text-foreground">{siteConfig.name}</h3>
                <p className="text-sm text-muted-foreground">{siteConfig.contact.address}</p>
              </div>
            </div>
            
            <p className="text-muted-foreground">{siteConfig.tagline}</p>
            
            <div className="flex flex-wrap gap-6 justify-center text-sm text-muted-foreground">
              <a href="#services" className="hover:text-blue-600 transition-colors">Services</a>
              <a href="#solutions" className="hover:text-blue-600 transition-colors">Solutions</a>
              <a href="#contact" className="hover:text-blue-600 transition-colors">Contact</a>
              <a href="/privacy" className="hover:text-blue-600 transition-colors">Privacy</a>
              <a href="/terms" className="hover:text-blue-600 transition-colors">Terms</a>
            </div>
            
            <div className="w-full max-w-md border-t border-border pt-6">
              <p className="text-sm text-muted-foreground">
                © {new Date().getFullYear()} {siteConfig.name}. All rights reserved.
              </p>
              <p className="text-xs text-muted-foreground mt-2">
                Powered by DanOwa International
              </p>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
