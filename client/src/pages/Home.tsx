import { Navbar } from "@/components/Navbar";
import { ContactForm } from "@/components/ContactForm";
import { motion } from "framer-motion";
import { 
  ArrowRight, 
  Linkedin, 
  Mail, 
  TrendingUp, 
  Target, 
  Search, 
  BarChart3,
  ExternalLink,
  Instagram,
  ShoppingBag,
  MousePointer2
} from "lucide-react";
import { Link as ScrollLink } from "react-scroll";

// Animation variants
const fadeInUp = {
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.5 }
};

const staggerContainer = {
  animate: {
    transition: {
      staggerChildren: 0.1
    }
  }
};

export default function Home() {
  return (
    <div className="min-h-screen bg-background font-sans overflow-x-hidden selection:bg-primary/20">
      <Navbar />

      {/* HERO SECTION */}
      <section id="hero" className="relative min-h-screen flex items-center justify-center pt-20 px-4">
        {/* Background blobs */}
        <div className="absolute top-20 left-10 w-72 h-72 bg-primary/10 rounded-full blur-3xl -z-10 animate-pulse" />
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-accent/10 rounded-full blur-3xl -z-10" />

        <div className="container max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <motion.div 
            initial="initial"
            animate="animate"
            variants={staggerContainer}
            className="space-y-6"
          >
            <motion.div variants={fadeInUp} className="inline-block px-4 py-2 rounded-full bg-secondary text-primary font-medium text-sm">
              Digital Marketing & Paid Media Specialist
            </motion.div>
            
            <motion.h1 variants={fadeInUp} className="text-5xl md:text-7xl font-bold font-display leading-[1.1] text-foreground">
              Driving Growth Through <br/>
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-blue-600">
                Data-Driven
              </span> Ads
            </motion.h1>
            
            <motion.p variants={fadeInUp} className="text-xl text-muted-foreground max-w-xl leading-relaxed">
              Results-driven specialist with 5+ years of experience delivering measurable ROI across Google Ads, Meta Ads, Amazon PPC, and LinkedIn.
            </motion.p>
            
            <motion.div variants={fadeInUp} className="flex flex-col sm:flex-row gap-4 pt-4">
              <ScrollLink to="contact" smooth={true} offset={-100}>
                <button className="w-full sm:w-auto px-8 py-4 rounded-full bg-primary text-white font-semibold text-lg hover:bg-primary/90 hover:scale-105 transition-all shadow-lg shadow-primary/25">
                  Contact Me
                </button>
              </ScrollLink>
              <ScrollLink to="experience" smooth={true} offset={-100}>
                <button className="w-full sm:w-auto px-8 py-4 rounded-full bg-white border-2 border-border text-foreground font-semibold text-lg hover:border-primary/50 hover:bg-secondary/50 transition-all flex items-center justify-center gap-2">
                  View Experience
                  <ArrowRight size={20} />
                </button>
              </ScrollLink>
            </motion.div>

            <motion.div variants={fadeInUp} className="pt-8 flex gap-6 text-muted-foreground">
              <a href="https://linkedin.com" target="_blank" rel="noreferrer" className="hover:text-primary transition-colors">
                <Linkedin size={24} />
              </a>
              <a href="mailto:maimoonamshaikh@gmail.com" className="hover:text-primary transition-colors">
                <Mail size={24} />
              </a>
            </motion.div>
          </motion.div>
          
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative hidden lg:block"
          >
            <div className="relative z-10 w-full aspect-square rounded-[2rem] overflow-hidden shadow-2xl bg-gradient-to-br from-gray-100 to-gray-200">
              {/* Using a placeholder for profile image */}
               {/* 
                 NOTE: In a real implementation, you would use:
                 <img src="/path/to/maimoona.jpg" alt="Maimoona" className="w-full h-full object-cover" />
               */}
              <div className="absolute inset-0 flex items-center justify-center bg-secondary/30">
                 <span className="text-primary/20 font-display text-9xl font-bold">MS</span>
              </div>
              
              {/* Floating Stat Cards */}
              <motion.div 
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.8 }}
                className="absolute top-10 left-[-20px] bg-white p-4 rounded-2xl shadow-xl flex items-center gap-3 border border-border/50"
              >
                <div className="p-2 bg-green-100 rounded-lg text-green-600">
                  <TrendingUp size={24} />
                </div>
                <div>
                  <div className="text-sm text-muted-foreground font-medium">ROAS Achieved</div>
                  <div className="text-xl font-bold text-foreground">4.0x</div>
                </div>
              </motion.div>

              <motion.div 
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 1 }}
                className="absolute bottom-10 right-[-20px] bg-white p-4 rounded-2xl shadow-xl flex items-center gap-3 border border-border/50"
              >
                <div className="p-2 bg-blue-100 rounded-lg text-blue-600">
                  <Target size={24} />
                </div>
                <div>
                  <div className="text-sm text-muted-foreground font-medium">Annual Ad Spend</div>
                  <div className="text-xl font-bold text-foreground">$60k+</div>
                </div>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* ABOUT SECTION */}
      <section id="about" className="py-24 bg-white">
        <div className="container max-w-4xl mx-auto px-4">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center space-y-6"
          >
            <h2 className="text-sm font-bold text-primary tracking-widest uppercase">About Me</h2>
            <h3 className="text-3xl md:text-4xl font-bold font-display text-foreground">
              Bridging Data and Creativity
            </h3>
            <p className="text-lg text-muted-foreground leading-relaxed">
              Results-driven PPC & Paid Media Specialist with 5+ years of experience delivering measurable ROI. 
              Currently completing a Postgraduate Certificate at George Brown College. I specialize in turning 
              advertising budgets into revenue through strategic campaign management, rigorous A/B testing, 
              and deep analytical insights.
            </p>
          </motion.div>
        </div>
      </section>

      {/* CORE COMPETENCIES */}
      <section id="expertise" className="py-24 bg-secondary/30 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-primary/5 rounded-full blur-[100px] -z-10" />
        
        <div className="container max-w-7xl mx-auto px-4">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <h2 className="text-sm font-bold text-primary tracking-widest uppercase mb-3">Core Competencies</h2>
            <h3 className="text-3xl md:text-4xl font-bold font-display">My Expertise</h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {/* Card 1 */}
            <motion.div 
              whileHover={{ y: -5 }}
              className="bg-white p-8 rounded-2xl shadow-sm border border-border/50 hover:shadow-xl hover:border-primary/20 transition-all duration-300"
            >
              <div className="w-12 h-12 bg-blue-100 text-blue-600 rounded-xl flex items-center justify-center mb-6">
                <MousePointer2 size={24} />
              </div>
              <h4 className="text-xl font-bold mb-4">Paid Media</h4>
              <ul className="space-y-3 text-muted-foreground">
                <li className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 bg-primary rounded-full" /> Google Ads (Search, Display)
                </li>
                <li className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 bg-primary rounded-full" /> Meta Ads (FB & Insta)
                </li>
                <li className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 bg-primary rounded-full" /> Amazon PPC
                </li>
                <li className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 bg-primary rounded-full" /> LinkedIn Ads
                </li>
              </ul>
            </motion.div>

            {/* Card 2 */}
            <motion.div 
              whileHover={{ y: -5 }}
              className="bg-white p-8 rounded-2xl shadow-sm border border-border/50 hover:shadow-xl hover:border-primary/20 transition-all duration-300"
            >
              <div className="w-12 h-12 bg-purple-100 text-purple-600 rounded-xl flex items-center justify-center mb-6">
                <BarChart3 size={24} />
              </div>
              <h4 className="text-xl font-bold mb-4">Analytics & Strategy</h4>
              <ul className="space-y-3 text-muted-foreground">
                <li className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 bg-primary rounded-full" /> GA4 & GTM Setup
                </li>
                <li className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 bg-primary rounded-full" /> ROAS & CPA Optimization
                </li>
                <li className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 bg-primary rounded-full" /> A/B Testing
                </li>
                <li className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 bg-primary rounded-full" /> Conversion Tracking
                </li>
              </ul>
            </motion.div>

            {/* Card 3 */}
            <motion.div 
              whileHover={{ y: -5 }}
              className="bg-white p-8 rounded-2xl shadow-sm border border-border/50 hover:shadow-xl hover:border-primary/20 transition-all duration-300"
            >
              <div className="w-12 h-12 bg-orange-100 text-orange-600 rounded-xl flex items-center justify-center mb-6">
                <ShoppingBag size={24} />
              </div>
              <h4 className="text-xl font-bold mb-4">Tools & Platforms</h4>
              <ul className="space-y-3 text-muted-foreground">
                <li className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 bg-primary rounded-full" /> Semrush & Helium10
                </li>
                <li className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 bg-primary rounded-full" /> Shopify
                </li>
                <li className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 bg-primary rounded-full" /> Klaviyo
                </li>
                <li className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 bg-primary rounded-full" /> Microsoft Excel (Advanced)
                </li>
              </ul>
            </motion.div>
          </div>
        </div>
      </section>

      {/* EXPERIENCE & EDUCATION */}
      <section id="experience" className="py-24 bg-white">
        <div className="container max-w-5xl mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-16">
            
            {/* Experience Column */}
            <div className="space-y-8">
              <h3 className="text-2xl font-bold font-display flex items-center gap-3 mb-8">
                <Target className="text-primary" /> Professional Experience
              </h3>
              
              <div className="relative pl-8 border-l-2 border-border space-y-12">
                <div className="relative">
                  <span className="absolute -left-[37px] top-1 h-4 w-4 rounded-full bg-primary border-4 border-white shadow-sm" />
                  <div className="text-sm text-primary font-bold mb-1">Feb 2022 – June 2023</div>
                  <h4 className="text-lg font-bold">Digital Media Planner</h4>
                  <div className="text-muted-foreground mb-3">Alliance Advertising and Marketing</div>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    Managed $60k annual ad spend, achieved 4x ROAS for non-profits, and executed comprehensive digital strategies.
                  </p>
                </div>

                <div className="relative">
                  <span className="absolute -left-[37px] top-1 h-4 w-4 rounded-full bg-border border-4 border-white" />
                  <div className="text-sm text-primary font-bold mb-1">Feb 2021 – Feb 2022</div>
                  <h4 className="text-lg font-bold">Amazon PPC Specialist (Freelance)</h4>
                  <div className="text-muted-foreground mb-3">Remote</div>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    Managed US/UK campaigns, achieved Amazon's Choice badges, and optimized listings for maximum visibility.
                  </p>
                </div>

                <div className="relative">
                  <span className="absolute -left-[37px] top-1 h-4 w-4 rounded-full bg-border border-4 border-white" />
                  <div className="text-sm text-primary font-bold mb-1">Nov 2016 – Jan 2020</div>
                  <h4 className="text-lg font-bold">Advertising Account Executive</h4>
                  <div className="text-muted-foreground mb-3">MyCept</div>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    Led multi-channel campaigns and maintained 90%+ client satisfaction rates through dedicated account management.
                  </p>
                </div>
              </div>
            </div>

            {/* Education Column */}
            <div className="space-y-8">
              <h3 className="text-2xl font-bold font-display flex items-center gap-3 mb-8">
                <Search className="text-primary" /> Education
              </h3>

              <div className="space-y-6">
                <div className="bg-secondary/20 p-6 rounded-2xl border border-border/50">
                  <div className="text-sm text-primary font-bold mb-1">In Progress</div>
                  <h4 className="text-lg font-bold">Postgraduate Certificate</h4>
                  <div className="text-muted-foreground">Marketing Management – Digital Media</div>
                  <div className="text-sm text-muted-foreground mt-1">George Brown College</div>
                </div>

                <div className="bg-white p-6 rounded-2xl border border-border/50">
                  <div className="text-sm text-primary font-bold mb-1">Completed</div>
                  <h4 className="text-lg font-bold">MBA – Marketing</h4>
                  <div className="text-muted-foreground">Institute of Business Management (IoBM)</div>
                </div>

                <div className="bg-white p-6 rounded-2xl border border-border/50">
                  <div className="text-sm text-primary font-bold mb-1">Completed</div>
                  <h4 className="text-lg font-bold">BBA – Marketing</h4>
                  <div className="text-muted-foreground">Institute of Business Management (IoBM)</div>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* SHE SHAPES BRAND SECTION */}
      <section id="brand" className="py-24 bg-foreground text-background relative overflow-hidden">
        {/* Decorative elements */}
        <div className="absolute top-0 right-0 w-96 h-96 bg-accent/20 rounded-full blur-[100px]" />
        
        <div className="container max-w-5xl mx-auto px-4 relative z-10">
          <div className="flex flex-col md:flex-row items-center justify-between gap-12">
            <div className="md:w-1/2 space-y-6">
              <div className="inline-block px-4 py-1.5 rounded-full border border-accent text-accent text-sm font-medium tracking-wide">
                MY PASSION PROJECT
              </div>
              <h2 className="text-4xl md:text-6xl font-display font-bold">
                She Shapes <br/>
                <span className="text-accent">Brand</span>
              </h2>
              <p className="text-lg text-gray-400 leading-relaxed">
                Empowering brands through strategic storytelling and visual identity. 
                Follow my journey as I explore the intersection of personal branding, 
                marketing strategy, and digital growth.
              </p>
              
              <a 
                href="https://instagram.com/she.shapes.brand" 
                target="_blank" 
                rel="noreferrer"
                className="inline-flex items-center gap-2 px-8 py-4 rounded-full bg-accent text-white font-bold hover:bg-accent/90 transition-all shadow-[0_0_30px_-5px_var(--accent)] hover:shadow-[0_0_40px_-5px_var(--accent)]"
              >
                <Instagram size={20} />
                Follow on Instagram
              </a>
            </div>

            <div className="md:w-1/2 flex justify-center">
              {/* Instagram Phone Mockup style */}
              <div className="relative w-72 h-[500px] bg-gray-900 rounded-[3rem] border-8 border-gray-800 shadow-2xl overflow-hidden">
                <div className="absolute top-0 w-full h-full bg-gradient-to-b from-gray-800 to-black opacity-50" />
                
                {/* Content inside phone */}
                <div className="relative h-full flex flex-col items-center justify-center p-6 text-center">
                  <div className="w-20 h-20 rounded-full bg-gradient-to-tr from-yellow-400 via-red-500 to-purple-500 p-[3px] mb-4">
                    <div className="w-full h-full rounded-full bg-gray-900 flex items-center justify-center">
                       <span className="text-2xl font-bold text-white">SSB</span>
                    </div>
                  </div>
                  <div className="font-bold text-white text-xl mb-1">she.shapes.brand</div>
                  <div className="text-sm text-gray-400 mb-6">Digital Creator</div>
                  
                  <div className="grid grid-cols-3 gap-2 w-full">
                    {[1,2,3,4,5,6].map((i) => (
                      <div key={i} className="aspect-square bg-gray-800 rounded-md animate-pulse delay-[${i * 100}ms]" />
                    ))}
                  </div>
                  
                  <div className="mt-8 text-xs text-gray-500">
                    <ExternalLink size={16} className="inline mb-1" /> View Profile
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CONTACT SECTION */}
      <section id="contact" className="py-24 bg-secondary/30">
        <div className="container max-w-4xl mx-auto px-4">
          <div className="bg-white rounded-[2rem] shadow-xl p-8 md:p-12 border border-border/50">
            <div className="text-center mb-12">
              <h2 className="text-sm font-bold text-primary tracking-widest uppercase mb-3">Get In Touch</h2>
              <h3 className="text-3xl md:text-4xl font-bold font-display mb-4">Let's Work Together</h3>
              <p className="text-muted-foreground">
                Have a project in mind or want to discuss your paid media strategy? 
                Drop me a message below.
              </p>
            </div>

            <ContactForm />

            <div className="mt-12 pt-8 border-t border-border flex flex-col md:flex-row justify-center items-center gap-8 text-muted-foreground">
              <a href="mailto:maimoonamshaikh@gmail.com" className="flex items-center gap-2 hover:text-primary transition-colors">
                <Mail size={18} />
                maimoonamshaikh@gmail.com
              </a>
              <div className="flex items-center gap-6">
                 <a href="https://linkedin.com" target="_blank" rel="noreferrer" className="hover:text-primary transition-colors">
                    <Linkedin size={20} />
                 </a>
                 <a href="https://instagram.com/she.shapes.brand" target="_blank" rel="noreferrer" className="hover:text-primary transition-colors">
                    <Instagram size={20} />
                 </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      <footer className="py-8 bg-background text-center text-sm text-muted-foreground border-t border-border">
        <div className="container mx-auto px-4">
          <p>© {new Date().getFullYear()} Maimoona Malik Shaikh. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}
