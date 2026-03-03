import { motion } from "framer-motion";
import { Star, Quote } from "lucide-react";

const testimonials = [
  { name: "Sarah Chen", role: "Senior Designer, Stripe", quote: "AssetSnip replaced 4 different tools in my workflow. Seriously, it's that good.", avatar: "SC" },
  { name: "Marcus Rivera", role: "Frontend Lead, Linear", quote: "I use it every day to inspect typography and colors. The Tailwind export is *chef's kiss*.", avatar: "MR" },
  { name: "Emily Zhang", role: "Design Engineer, Vercel", quote: "Finally, a tool that gets what designers need. The gradient extraction is phenomenal.", avatar: "EZ" },
];

const TestimonialsSection = () => (
  <section className="py-16 px-3 md:px-6">
    <div className="bg-muted/40 rounded-3xl py-24">
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <span className="text-[11px] font-sans uppercase tracking-[0.3em] text-violet font-medium mb-6 block">
            ● Testimonials
          </span>
          <h2 className="text-4xl md:text-5xl text-shadow-sm">
            <span className="font-serif">People </span>
            <span className="font-sans font-light text-muted-foreground italic">dig it</span>
          </h2>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-5 max-w-5xl mx-auto">
          {testimonials.map((t, i) => (
            <motion.div
              key={t.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08, duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
              className="bg-card border border-border/50 rounded-3xl p-8 hover:shadow-xl hover:shadow-indigo/5 transition-all duration-300 flex flex-col shadow-sm"
            >
              <Quote size={20} className="text-indigo/30 mb-4" />
              <div className="flex gap-0.5 mb-4">
                {[...Array(5)].map((_, j) => (
                  <Star key={j} size={13} className="fill-amber text-amber" />
                ))}
              </div>
              <blockquote className="font-sans text-[15px] leading-relaxed mb-8 text-foreground/80 flex-1">
                "{t.quote}"
              </blockquote>
              <div className="flex items-center gap-3 pt-6 border-t border-border/50">
                <div className="w-10 h-10 rounded-full bg-gradient-to-br from-indigo/20 to-violet/20 flex items-center justify-center shadow-inner-soft">
                  <span className="text-[11px] font-sans font-semibold text-foreground">{t.avatar}</span>
                </div>
                <div>
                  <p className="text-[13px] font-medium font-sans text-foreground">{t.name}</p>
                  <p className="text-[11px] font-sans text-muted-foreground">{t.role}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  </section>
);

export default TestimonialsSection;
