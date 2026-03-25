import { Navbar } from "@/components/Navbar";
import { motion } from "framer-motion";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";

const blog1Content = `
<article class="prose prose-lg max-w-none font-sans text-gray-600">
  <p>Let's be honest. You didn't start your ecommerce store to become a branding expert. You started it because you had a great product and believed in it. But here's the thing — your product isn't the problem. Your brand might be.</p>
  <p>These 5 mistakes show up in almost every ecommerce store that's stuck. And the good news? Every single one is fixable.</p>

  <h3 class="text-charcoal font-serif font-bold text-2xl mt-8">Mistake #1: Your Brand Looks Different Everywhere</h3>
  <p>Your Instagram is one vibe. Your Shopify store is another. Your packaging looks like it came from a completely different business. Sound familiar?</p>
  <p>When your brand looks inconsistent, customers lose trust — fast. They can't tell what you stand for, what your aesthetic is, or whether you're even a legitimate business. And in ecommerce, trust is everything.</p>
  <p><strong>The fix:</strong> Define your brand identity before you post another thing. Pick your colors, your fonts, your tone of voice — and stick to them everywhere. Every touchpoint should feel like the same brand.</p>

  <h3 class="text-charcoal font-serif font-bold text-2xl mt-8">Mistake #2: You're Running Ads Before Your Brand Is Ready</h3>
  <p>This one hurts because it costs money. So many store owners jump straight into Meta Ads before their brand foundation is solid — and then wonder why the ads aren't converting.</p>
  <p>Here's the truth: ads don't fix a weak brand. They amplify it. If your store looks unfinished, your copy is vague, and your offer isn't clear — no ad budget in the world will save you.</p>
  <p><strong>The fix:</strong> Before you spend a single dollar on ads, make sure your brand is ad-ready. That means a clean store, a clear value proposition, strong visuals, and copy that speaks directly to your customer.</p>

  <h3 class="text-charcoal font-serif font-bold text-2xl mt-8">Mistake #3: You're Ignoring What Happens After the Click</h3>
  <p>You got someone to click your ad. Great. But what did they land on? A cluttered homepage? A product page with three blurry photos and a vague description?</p>
  <p>The post-click experience is where most ecommerce brands lose the sale. Getting traffic is only half the job — converting that traffic is the other half.</p>
  <p><strong>The fix:</strong> Audit your customer journey. From the ad to the landing page to the checkout — every step should be smooth, clear, and designed to convert. Use AI tools like ChatGPT to rewrite product descriptions that actually sell.</p>

  <h3 class="text-charcoal font-serif font-bold text-2xl mt-8">Mistake #4: You're Copying Competitors Instead of Carving Your Own Lane</h3>
  <p>It's tempting to look at what the biggest brands in your space are doing and try to replicate it. But copying competitors doesn't build a brand — it builds a knockoff.</p>
  <p>Your customers can tell. And more importantly, you'll never stand out by blending in.</p>
  <p><strong>The fix:</strong> Study your competitors to understand the market — not to copy it. Then find your angle. What do you do differently? What does your brand stand for that theirs doesn't? That's your lane. Own it.</p>

  <h3 class="text-charcoal font-serif font-bold text-2xl mt-8">Mistake #5: You're Not Using AI to Work Smarter</h3>
  <p>In 2026, there is no excuse for doing everything manually. AI tools exist that can help you write content, plan your strategy, analyse your audience, and optimise your ads — in a fraction of the time.</p>
  <p>The brands that are scaling fastest right now are using AI not as a gimmick, but as a core part of their workflow.</p>
  <p><strong>The fix:</strong> Start with the basics. Use AI to help you write product descriptions, plan your content calendar, and generate ad copy variations. You don't need to be a tech expert — you just need to start.</p>

  <h3 class="text-charcoal font-serif font-bold text-2xl mt-8">The Bottom Line</h3>
  <p>Branding isn't just a logo and some nice colours. It's the feeling people get when they land on your page, scroll your feed, or open your package. Get that right — and everything else gets easier.</p>
  <p>If you're ready to stop guessing and start building a brand that actually sells, that's exactly what she.shapes.brands is here for.</p>
</article>
`;

const blog2Content = `
<article class="prose prose-lg max-w-none font-sans text-gray-600">
  <p>Every week I hear the same thing. "I've tried Meta Ads and they just don't work for me." And almost every single time, when I look at what they've actually set up — the problem isn't the budget. It isn't even the targeting.</p>
  <p>It's the brand.</p>

  <h3 class="text-charcoal font-serif font-bold text-2xl mt-8">You're Not Losing Money Because of Your Budget</h3>
  <p>Let me say this clearly: you can have a £50/day budget or a £500/day budget — if your brand isn't ready, the ads will not convert. Full stop.</p>
  <p>Paid media is not a magic button that turns a weak brand into a profitable business. What it actually does is take whatever you already have and put it in front of more people, faster. If what you have isn't convincing people organically, paying to show it to more people is just paying to be ignored at scale.</p>

  <h3 class="text-charcoal font-serif font-bold text-2xl mt-8">So What Does an "Ad-Ready" Brand Actually Look Like?</h3>
  <p>An ad-ready brand has five things locked in:</p>
  <ol class="list-decimal pl-6 space-y-4">
    <li><strong>A clear, specific offer</strong><br/>Not "shop our collection." Something like: "Handmade gold jewellery for South Asian weddings, delivered in 5 days." Specific. Targeted. Clear.</li>
    <li><strong>Visuals that stop the scroll</strong><br/>Your creative has about 1.5 seconds to make someone pause. That means high-quality images or video, strong contrast, and a hook that makes them want to know more.</li>
    <li><strong>Copy that speaks to one person</strong><br/>The best ad copy sounds like it was written for one specific person — not a generic audience. It names the pain, offers the solution, and makes it obvious what to do next.</li>
    <li><strong>A landing page that matches the ad</strong><br/>If your ad says "50% off this week only" and your landing page says nothing about it — you've lost them. The experience from ad to page has to be seamless.</li>
    <li><strong>Social proof</strong><br/>Reviews, user-generated content, before and afters — anything that shows real people have bought from you and loved it. This is what turns curiosity into conversions.</li>
  </ol>

  <h3 class="text-charcoal font-serif font-bold text-2xl mt-8">The AI-Powered Fix</h3>
  <p>Here's how I approach this for clients using AI tools:</p>
  <p>First, I use AI to audit the brand messaging — running the copy through prompts that identify gaps in clarity and specificity. Then I use it to generate 5-10 variations of ad copy, test the hooks, and identify which angles resonate most with the target audience. Finally, I use it to map the full customer journey from ad click to purchase — finding every drop-off point before a single dollar is spent.</p>
  <p>This process used to take weeks. With AI, it takes days.</p>

  <h3 class="text-charcoal font-serif font-bold text-2xl mt-8">Before You Launch Your Next Campaign — Ask Yourself This</h3>
  <p>Would a stranger who has never heard of your brand understand exactly what you sell, who it's for, and why they should buy from you — within 10 seconds of landing on your page?</p>
  <p>If the answer is no — fix the brand first. Then run the ads.</p>

  <h3 class="text-charcoal font-serif font-bold text-2xl mt-8">Ready to Build a Brand That's Actually Ad-Ready?</h3>
  <p>This is what she.shapes.brands does. From brand strategy to content to paid media — end to end, AI-powered, and built to convert.</p>
</article>
`;

const blogs = [
  {
    id: 1,
    title: "5 Ecommerce Branding Mistakes That Are Quietly Killing Your Sales",
    category: "BRANDING",
    categoryClass: "bg-yellow-100 text-yellow-800",
    excerpt: "Most ecommerce brands are losing sales not because of their product — but because of these 5 branding mistakes.",
    readTime: "6 min",
    content: blog1Content,
    externalLink: null
  },
  {
    id: 2,
    title: "The #1 Reason Your Ads Aren't Converting (And It's Not Your Budget)",
    category: "PAID MEDIA",
    categoryClass: "bg-purple-100 text-purple-800",
    excerpt: "You're not losing money because of your budget. You're losing it because your brand isn't ad-ready yet.",
    readTime: "5 min",
    content: blog2Content,
    externalLink: null
  },
  {
    id: 3,
    title: "5 Branding Mistakes That Are Quietly Killing Your Credibility",
    category: "BRAND STRATEGY",
    categoryClass: "bg-rose-100 text-rose-800",
    excerpt: "You don't need a bigger budget to look more professional — you need to stop making these five branding mistakes. A practical guide for women-led businesses.",
    readTime: "7 min",
    content: null,
    externalLink: "/blog-branding-mistakes.html"
  },
  {
    id: 4,
    title: "Personal Brand vs Business Brand: Which One Do You Actually Need?",
    category: "BRAND STRATEGY",
    categoryClass: "bg-rose-100 text-rose-800",
    excerpt: "Most women entrepreneurs build one without realizing they need the other. Here's how to tell them apart — and how to make both work together.",
    readTime: "6 min",
    content: null,
    externalLink: "/blog-personal-vs-business-brand.html"
  }
];

export default function Blogs() {
  return (
    <div className="min-h-screen bg-background font-sans overflow-x-hidden">
      <Navbar />
      
      <main className="pt-32 pb-24">
        <div className="container max-w-[1200px] mx-auto px-4">
          <header className="mb-16">
            <span className="text-pink-600 font-bold tracking-[3px] text-xs uppercase font-sans">THE BLOG</span>
            <h1 className="text-[48px] md:text-[60px] font-serif font-bold mt-4">Fresh Thinking on Ecommerce & Branding</h1>
          </header>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {blogs.map((blog) => (
              <motion.div 
                key={blog.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="bg-white p-8 md:p-10 rounded-[12px] shadow-sm hover:shadow-md transition-all flex flex-col h-full border border-gray-100"
              >
                <div className="flex justify-between items-center mb-6">
                  <span className={`inline-block px-3 py-1 rounded-full text-xs font-bold font-sans ${blog.categoryClass}`}>
                    {blog.category}
                  </span>
                  <span className="text-xs text-gray-400 font-sans">{blog.readTime} read</span>
                </div>
                
                <h2 className="text-2xl md:text-3xl font-serif font-bold mb-4 leading-tight">{blog.title}</h2>
                <p className="text-gray-500 font-sans mb-8 flex-grow">{blog.excerpt}</p>
                
                {blog.externalLink ? (
                  <a
                    href={blog.externalLink}
                    target="_blank"
                    rel="noreferrer"
                    className="text-pink-600 font-bold font-sans hover:gap-2 transition-all inline-flex items-center self-start"
                  >
                    Read Full Post →
                  </a>
                ) : (
                <Dialog>
                  <DialogTrigger asChild>
                    <button className="text-pink-600 font-bold font-sans hover:gap-2 transition-all inline-flex items-center self-start">
                      Read Full Post →
                    </button>
                  </DialogTrigger>
                  <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
                    <DialogHeader>
                      <div className="flex items-center gap-4 mb-2">
                         <span className={`inline-block px-3 py-1 rounded-full text-xs font-bold font-sans ${blog.categoryClass}`}>
                          {blog.category}
                        </span>
                        <span className="text-sm text-gray-400 font-sans">{blog.readTime} read</span>
                      </div>
                      <DialogTitle className="text-3xl md:text-4xl font-serif font-bold mb-6">{blog.title}</DialogTitle>
                    </DialogHeader>
                    <div dangerouslySetInnerHTML={{ __html: blog.content }} />
                    <div className="mt-12 pt-8 border-t border-gray-100 text-center">
                      <p className="font-serif italic text-lg mb-6">Ready to shape your brand?</p>
                      <Button className="bg-gradient-brand text-white font-bold rounded-full px-8 py-6 h-auto text-lg">
                        Let's Work Together →
                      </Button>
                    </div>
                  </DialogContent>
                </Dialog>
                )}
              </motion.div>
            ))}
          </div>
        </div>
      </main>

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
