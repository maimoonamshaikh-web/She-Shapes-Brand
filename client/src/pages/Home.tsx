import { Navbar } from "@/components/Navbar";
import { ContactForm } from "@/components/ContactForm";
import { motion } from "framer-motion";
import { ExternalLink, Instagram } from "lucide-react";
import { Link } from "wouter";

const fadeInUp = {
  initial: { opacity: 0, y: 30 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
  transition: { duration: 0.8, ease: "easeOut" }
};

export default function Home() {
  const marqueeItems = [
    "Brand Strategy", "Paid Media", "Shopify", "Content Strategy", 
    "AI-Powered", "Meta Ads", "Google Ads", "Ecommerce Growth"
  ];

  return (
    <div className="min-h-screen bg-background font-sans overflow-x-hidden">
      <Navbar />

      {/* HERO SECTION */}
      <section id="hero" className="relative min-h-screen flex items-center pt-20">
        <div className="container max-w-[1200px] mx-auto px-4 grid grid-cols-1 lg:grid-cols-[60%_40%] gap-12 items-center">
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="space-y-8"
          >
            <div>
              <span className="text-pink-600 font-bold tracking-[3px] text-xs uppercase font-sans">
                AI-POWERED BRAND STRATEGY
              </span>
              <h1 className="text-[60px] md:text-[80px] font-serif font-bold leading-[1] mt-4">
                Your Brand.<br />
                <span className="text-gradient">Shaped. Scaled.</span><br />
                <span className="text-charcoal">Sold.</span>
              </h1>
            </div>
            
            <p className="text-lg md:text-xl text-gray-500 max-w-lg font-sans">
              AI-powered brand strategy, content & paid media for ecommerce businesses ready to stop guessing and start growing.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4">
              <button className="px-10 py-4 rounded-full bg-black text-white font-bold font-sans hover:bg-black/80 transition-all">
                Work With Me
              </button>
              <button className="px-10 py-4 rounded-full border-2 border-black text-black font-bold font-sans hover:bg-black/5 transition-all">
                Explore Services
              </button>
            </div>
          </motion.div>
          
          <motion.div 
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 0.1, scale: 1 }}
            transition={{ duration: 1.2 }}
            className="hidden lg:flex items-center justify-center pointer-events-none select-none"
          >
            <div className="text-[400px] font-serif font-bold text-gradient leading-none">
              &
            </div>
          </motion.div>
        </div>
        <div className="absolute bottom-0 left-0 w-full h-1 bg-gradient-brand" />
      </section>

      {/* MARQUEE TICKER */}
      <section className="bg-charcoal h-[60px] flex items-center overflow-hidden">
        <div className="marquee">
          <div className="marquee-content">
            {[...marqueeItems, ...marqueeItems].map((item, i) => (
              <span 
                key={i} 
                className={`text-lg font-bold font-sans ${i % 2 === 0 ? 'text-yellow-500' : 'text-white'}`}
              >
                {item} ·
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* ABOUT SECTION */}
      <section id="about" className="py-24 bg-cream">
        <div className="container max-w-[1200px] mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-24">
            <motion.h2 {...fadeInUp} className="text-[42px] md:text-[52px] font-serif font-bold leading-tight">
              She shapes brands <span className="text-pink-600">that sell.</span>
            </motion.h2>
            <motion.div {...fadeInUp} className="space-y-6">
              <div className="w-full md:w-[400px] h-[500px] rounded-xl bg-[#E8E4DE] border-2 border-dashed border-[#E91E8C] flex items-center justify-center shadow-lg mb-8 mx-auto lg:mx-0">
                <span className="text-gray-500 font-sans italic">[ Maimoona's Photo ]</span>
              </div>
              <p className="text-lg text-gray-600 font-sans leading-relaxed">
                I'm Maimoona — an ecommerce strategist and paid media marketer who builds brands end to end. From shaping your brand identity and content strategy, to running Meta and Google Ads that actually convert. 
              </p>
              <p className="text-lg text-gray-600 font-sans leading-relaxed">
                I do it all with AI-powered strategies, so you get smarter, faster results. If I can shape a brand this well for myself, imagine what I can do for yours.
              </p>
            </motion.div>
          </div>
          <div className="mt-20 h-[1px] bg-gradient-brand opacity-30" />
        </div>
      </section>

      {/* SERVICES SECTION */}
      <section id="services" className="py-24 bg-white">
        <div className="container max-w-[1200px] mx-auto px-4">
          <div className="mb-16">
            <span className="text-pink-600 font-bold tracking-[3px] text-xs uppercase font-sans">WHAT I DO</span>
            <h2 className="text-[48px] font-serif font-bold mt-4">Services Built to Scale</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {[
              {
                icon: "🎨",
                title: "Brand Strategy & Identity",
                border: "border-yellow-500",
                desc: "From brand positioning to visual identity — built to attract the right clients and convert them."
              },
              {
                icon: "✍️",
                title: "Content Strategy & Creation",
                border: "border-pink-500",
                desc: "AI-powered content strategies and blog posts that drive SEO traffic and build authority."
              },
              {
                icon: "📱",
                title: "Paid Media Management",
                border: "border-purple-500",
                desc: "Meta and Google Ads managed with data-driven precision. Every rupee/dollar tracked."
              },
              {
                icon: "🛍️",
                title: "Shopify Setup & Optimization",
                border: "border-yellow-500",
                desc: "Shopify stores built and optimized to convert — from first click to checkout."
              }
            ].map((service, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                whileHover={{ y: -6 }}
                className={`bg-white p-10 rounded-xl border-t-4 ${service.border} shadow-sm hover:shadow-xl transition-all duration-300`}
              >
                <span className="text-3xl mb-6 block">{service.icon}</span>
                <h3 className="text-2xl font-serif font-bold mb-4">{service.title}</h3>
                <p className="text-gray-500 font-sans leading-relaxed">{service.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* WHY ME SECTION */}
      <section id="why-me" className="py-24 bg-charcoal text-white">
        <div className="container max-w-[1200px] mx-auto px-4">
          <span className="text-pink-600 font-bold tracking-[3px] text-xs uppercase font-sans">WHY she shapes brands</span>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-16 mt-16">
            {[
              {
                num: "01",
                title: "AI-Powered",
                desc: "I use the latest AI tools to build faster, smarter strategies — so your brand stays ahead."
              },
              {
                num: "02",
                title: "End-to-End",
                desc: "Brand to ads, content to Shopify — one person, full execution. No briefing 5 different people."
              },
              {
                num: "03",
                title: "Results First",
                desc: "Every decision is tied back to growth. I don't do vanity metrics — I do revenue."
              }
            ].map((item, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.2 }}
                className="space-y-6"
              >
                <div className="text-[72px] font-serif font-bold text-gradient leading-none">{item.num}</div>
                <h3 className="text-2xl font-serif font-bold">{item.title}</h3>
                <p className="text-gray-400 font-sans leading-relaxed">{item.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
        <div className="mt-20 h-[1px] bg-gradient-brand" />
      </section>

      {/* BLOG PREVIEW */}
      <section id="blog" className="py-24 bg-cream">
        <div className="container max-w-[1200px] mx-auto px-4">
          <div className="mb-16">
            <span className="text-pink-600 font-bold tracking-[3px] text-xs uppercase font-sans">FROM THE BLOG</span>
            <h2 className="text-[48px] font-serif font-bold mt-4">Fresh Thinking on Ecommerce & Branding</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <motion.div {...fadeInUp} className="bg-white p-8 rounded-[12px] shadow-sm hover:shadow-md transition-all">
              <span className="inline-block px-3 py-1 bg-yellow-100 text-yellow-800 rounded-full text-xs font-bold font-sans mb-6">BRANDING</span>
              <h3 className="text-2xl font-serif font-bold mb-4">5 Ecommerce Branding Mistakes That Are Quietly Killing Your Sales</h3>
              <p className="text-gray-500 font-sans mb-6">Most ecommerce brands are losing sales not because of their product — but because of these 5 branding mistakes.</p>
              <Link href="/blog"><a className="text-pink-600 font-bold font-sans hover:gap-2 transition-all inline-flex items-center cursor-pointer">Read More →</a></Link>
            </motion.div>

            <motion.div {...fadeInUp} className="bg-white p-8 rounded-[12px] shadow-sm hover:shadow-md transition-all">
              <span className="inline-block px-3 py-1 bg-purple-100 text-purple-800 rounded-full text-xs font-bold font-sans mb-6">PAID MEDIA</span>
              <h3 className="text-2xl font-serif font-bold mb-4">The #1 Reason Your Ads Aren't Converting (And It's Not Your Budget)</h3>
              <p className="text-gray-500 font-sans mb-6">You're not losing money because of your budget. You're losing it because your brand isn't ad-ready yet.</p>
              <Link href="/blog"><a className="text-pink-600 font-bold font-sans hover:gap-2 transition-all inline-flex items-center cursor-pointer">Read More →</a></Link>
            </motion.div>
          </div>

          <div className="mt-12 text-center">
            <Link href="/blog"><a className="text-pink-600 font-bold font-sans hover:underline cursor-pointer">View All Posts →</a></Link>
          </div>
        </div>
      </section>

      {/* BRAND PASSION SECTION */}
      <section id="brand" className="py-24 bg-foreground text-background relative overflow-hidden">
        <div className="absolute top-0 right-0 w-96 h-96 bg-accent/20 rounded-full blur-[100px]" />
        <div className="container max-w-[1200px] mx-auto px-4 relative z-10">
          <div className="flex flex-col md:flex-row items-center justify-between gap-12">
            <div className="md:w-1/2 space-y-6">
              <div className="inline-block px-4 py-1.5 rounded-full border border-accent text-accent text-sm font-medium tracking-wide">
                MY PASSION PROJECT
              </div>
              <h2 className="text-4xl md:text-6xl font-display font-bold">
                She Shapes <br/>
                <span className="text-accent">Brand</span>
              </h2>
              <p className="text-lg text-gray-400 leading-relaxed font-sans">
                Empowering brands through strategic storytelling and visual identity. 
                Follow my journey as I explore the intersection of personal branding, 
                marketing strategy, and digital growth.
              </p>
              <a 
                href="https://instagram.com/she.shapes.brands" 
                target="_blank" 
                rel="noreferrer"
                className="inline-flex items-center gap-2 px-8 py-4 rounded-full bg-accent text-white font-bold hover:bg-accent/90 transition-all shadow-[0_0_30px_-5px_var(--accent)] hover:shadow-[0_0_40px_-5px_var(--accent)]"
              >
                <Instagram size={20} />
                Follow on Instagram
              </a>
            </div>

            <div className="md:w-1/2 flex justify-center">
              <div className="relative w-72 h-[500px] bg-gray-900 rounded-[3rem] border-8 border-gray-800 shadow-2xl overflow-hidden">
                <div className="absolute top-0 w-full h-full bg-gradient-to-b from-gray-800 to-black opacity-50" />
                <div className="relative h-full flex flex-col items-center justify-center p-6 text-center">
                  <div className="w-20 h-20 rounded-full bg-gradient-to-tr from-yellow-400 via-red-500 to-purple-500 p-[3px] mb-4">
                    <div className="w-full h-full rounded-full bg-gray-900 flex items-center justify-center">
                       <span className="text-2xl font-bold text-white">SSB</span>
                    </div>
                  </div>
                  <div className="font-bold text-white text-xl mb-1 font-sans">she.shapes.brands</div>
                  <div className="text-sm text-gray-400 mb-6 font-sans">Digital Creator</div>
                  <div className="grid grid-cols-3 gap-2 w-full">
                    {[1,2,3,4,5,6].map((i) => (
                      <div key={i} className="aspect-square bg-gray-800 rounded-md animate-pulse" />
                    ))}
                  </div>
                  <div className="mt-8 text-xs text-gray-500 font-sans">
                    <ExternalLink size={16} className="inline mb-1" /> View Profile
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CONTACT SECTION */}
      <section id="contact" className="py-24 bg-white">
        <div className="container max-w-[1200px] mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-32">
            <div>
              <h2 className="text-[52px] font-serif font-bold leading-tight mb-8">Let's Shape Your Brand.</h2>
              <p className="text-lg text-gray-500 font-sans mb-8">Tell me about your business. I'll get back to you within 48 hours.</p>
              <a href="https://instagram.com/she.shapes.brands" className="text-pink-600 font-bold font-sans text-lg">@she.shapes.brands</a>
            </div>

            <div className="bg-white">
              <ContactForm />
            </div>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="py-12 bg-charcoal text-center border-t border-gray-800 relative">
        <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-brand" />
        <div className="container max-w-[1200px] mx-auto px-4">
          <h2 className="text-2xl font-serif font-bold text-gradient mb-8">she shapes brands</h2>
          <div className="text-gray-500 font-sans space-y-2">
            <p>© 2026 she shapes brands · Maimoona Malik Shaikh</p>
            <a href="https://instagram.com/she.shapes.brands" className="text-pink-600 hover:underline">@she.shapes.brands</a>
          </div>
        </div>
      </footer>
    </div>
  );
}
