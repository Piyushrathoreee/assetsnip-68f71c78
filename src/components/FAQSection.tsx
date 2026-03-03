import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Plus, Minus } from "lucide-react";

const faqs = [
  { q: "Is AssetSnip really free?", a: "Yep! The free plan gives you 50 assets per month with CSS exports. No credit card, no catch. Upgrade to Pro when you need more juice." },
  { q: "Which browsers are supported?", a: "Chrome, Firefox, and Edge — all the good ones. Safari support is cooking and coming soon." },
  { q: "Can I export to Figma or Tailwind?", a: "Absolutely. Pro and Lifetime plans include direct Figma export, Tailwind config generation, CSS variables, and JSON tokens." },
  { q: "Does it work on any website?", a: "Pretty much! AssetSnip can extract assets from any publicly accessible site. It plays nice with robots.txt and respects copyright." },
  { q: "What's included in the Lifetime plan?", a: "Everything in Pro — forever. Plus lifetime updates, early feature access, a founder badge, private Discord community, and a personal onboarding call." },
  { q: "Can I use it with my team?", a: "For sure. Pro includes team sharing, and you can create shared collections where everyone can save and access assets together." },
];

const FAQSection = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <section id="faq" className="py-32">
      <div className="container mx-auto px-6">
        <div className="max-w-3xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <span className="text-[11px] font-sans uppercase tracking-[0.3em] text-violet font-medium mb-6 block">
              ● FAQ
            </span>
            <h2 className="text-4xl md:text-5xl text-shadow-sm">
              <span className="font-serif">Got </span>
              <span className="font-serif italic gradient-text">questions?</span>
            </h2>
            <p className="text-muted-foreground text-[15px] font-sans mt-4">We've got answers. And if not, hit us up on Twitter.</p>
          </motion.div>

          <div className="space-y-3">
            {faqs.map((faq, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.04, duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
              >
                <button
                  onClick={() => setOpenIndex(openIndex === i ? null : i)}
                  className={`w-full text-left rounded-2xl p-6 transition-all duration-300 flex items-start justify-between gap-4 ${
                    openIndex === i
                      ? 'bg-card shadow-lg shadow-indigo/5 border border-indigo/10'
                      : 'bg-card/50 border border-border/50 hover:bg-card hover:shadow-md hover:shadow-foreground/3'
                  }`}
                >
                  <span className="font-sans text-[15px] font-medium text-foreground">{faq.q}</span>
                  <span className={`shrink-0 w-7 h-7 rounded-full flex items-center justify-center transition-colors ${
                    openIndex === i ? 'bg-indigo/10 text-indigo' : 'bg-muted text-muted-foreground'
                  }`}>
                    {openIndex === i ? <Minus size={14} /> : <Plus size={14} />}
                  </span>
                </button>
                <AnimatePresence>
                  {openIndex === i && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
                      className="overflow-hidden"
                    >
                      <p className="text-[14px] font-sans text-muted-foreground leading-relaxed px-6 pb-4 pt-2">
                        {faq.a}
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default FAQSection;
