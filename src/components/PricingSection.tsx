import { motion } from "framer-motion";
import { Check, Sparkles, Infinity, ArrowRight } from "lucide-react";

const plans = [
  {
    name: "Free",
    price: "$0",
    period: "forever",
    desc: "Perfect for trying things out",
    features: ["50 assets / month", "SVG & image extraction", "Basic color picker", "1 collection", "CSS export"],
    cta: "Get Started",
    highlighted: false,
  },
  {
    name: "Pro",
    price: "$9",
    period: "/ month",
    desc: "For designers who ship daily",
    features: ["Unlimited assets", "Videos, logos & gradients", "Export to Figma & Tailwind", "Unlimited collections", "Team sharing", "Priority support"],
    cta: "Start Free Trial",
    highlighted: true,
  },
  {
    name: "Lifetime",
    price: "$49",
    period: "one-time",
    desc: "Pay once, snip forever",
    features: ["Everything in Pro", "Lifetime updates", "Early access to features", "Founder badge", "Private Discord", "1-on-1 onboarding call"],
    cta: "Get Lifetime Access",
    highlighted: false,
    isLifetime: true,
  },
];

const PricingSection = () => (
  <section id="pricing" className="py-32">
    <div className="container mx-auto px-6">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="text-center mb-20"
      >
        <span className="text-[11px] font-sans uppercase tracking-[0.3em] text-indigo font-medium mb-6 block">
          ● Pricing
        </span>
        <h2 className="text-4xl md:text-6xl mb-4 text-shadow-sm">
          <span className="font-serif">Pick your </span>
          <span className="font-serif italic gradient-text">vibe</span>
        </h2>
        <p className="text-muted-foreground text-[15px] font-sans max-w-sm mx-auto">No hidden fees. No surprises. Just great tools at fair prices.</p>
      </motion.div>

      <div className="grid md:grid-cols-3 gap-5 max-w-5xl mx-auto">
        {plans.map((plan, i) => (
          <motion.div
            key={plan.name}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.08, duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
            className={`relative rounded-3xl p-9 transition-all duration-300 ${
              plan.highlighted
                ? 'bg-foreground text-primary-foreground shadow-2xl shadow-indigo/10 scale-[1.02]'
                : plan.isLifetime
                  ? 'bg-gradient-to-br from-indigo/5 via-violet/5 to-accent/5 border border-indigo/20 shadow-lg shadow-indigo/5'
                  : 'bg-card border border-border/50 shadow-sm hover:shadow-lg hover:shadow-indigo/5'
            }`}
          >
            {plan.highlighted && (
              <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                <span className="inline-flex items-center gap-1.5 text-[11px] font-sans font-medium bg-indigo text-indigo-foreground px-4 py-1.5 rounded-full shadow-lg shadow-indigo/30">
                  <Sparkles size={12} />
                  Most Popular
                </span>
              </div>
            )}

            {plan.isLifetime && (
              <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                <span className="inline-flex items-center gap-1.5 text-[11px] font-sans font-medium bg-violet text-violet-foreground px-4 py-1.5 rounded-full shadow-lg shadow-violet/30">
                  <Infinity size={12} />
                  Best Value
                </span>
              </div>
            )}

            <h3 className="font-serif text-2xl mb-1">{plan.name}</h3>
            <p className={`text-[12px] font-sans mb-7 ${plan.highlighted ? 'text-primary-foreground/50' : 'text-muted-foreground'}`}>{plan.desc}</p>
            
            <div className="flex items-baseline gap-1 mb-7">
              <span className="font-serif text-5xl">{plan.price}</span>
              <span className={`text-[13px] font-sans ${plan.highlighted ? 'text-primary-foreground/40' : 'text-muted-foreground'}`}>{plan.period}</span>
            </div>

            <a
              href="#"
              className={`group flex items-center justify-center gap-2 text-[13px] font-sans font-medium py-3.5 rounded-full transition-all mb-9 ${
                plan.highlighted
                  ? "bg-indigo text-indigo-foreground hover:shadow-lg hover:shadow-indigo/30 shadow-inner-accent"
                  : plan.isLifetime
                    ? "bg-gradient-to-r from-indigo to-violet text-indigo-foreground hover:shadow-lg hover:shadow-violet/30"
                    : "bg-foreground text-primary-foreground hover:opacity-80 shadow-inner-soft"
              }`}
            >
              {plan.cta}
              <ArrowRight size={14} className="group-hover:translate-x-0.5 transition-transform" />
            </a>

            <ul className="space-y-3">
              {plan.features.map((f) => (
                <li key={f} className={`flex items-start gap-2.5 text-[13px] font-sans ${plan.highlighted ? 'text-primary-foreground/70' : 'text-muted-foreground'}`}>
                  <Check size={14} className={`shrink-0 mt-0.5 ${plan.highlighted ? 'text-indigo' : plan.isLifetime ? 'text-violet' : 'text-accent'}`} />
                  {f}
                </li>
              ))}
            </ul>
          </motion.div>
        ))}
      </div>
    </div>
  </section>
);

export default PricingSection;
