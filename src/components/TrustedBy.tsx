import { motion } from "framer-motion";

const logos = ["Figma", "Webflow", "Framer", "Notion", "Linear", "Vercel", "Stripe", "Raycast"];

const TrustedBy = () => (
  <section className="py-16 overflow-hidden border-t border-border/50">
    <div className="container mx-auto px-6 mb-8">
      <p className="text-[11px] font-sans uppercase tracking-[0.3em] text-muted-foreground text-center">
        Trusted by teams at
      </p>
    </div>
    <motion.div
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true }}
      className="relative"
    >
      <div className="flex animate-marquee gap-20 whitespace-nowrap items-center justify-center">
        {[...logos, ...logos].map((name, i) => (
          <span
            key={`${name}-${i}`}
            className="font-sans text-lg font-medium text-muted-foreground/25 select-none tracking-wide uppercase"
          >
            {name}
          </span>
        ))}
      </div>
    </motion.div>
  </section>
);

export default TrustedBy;
