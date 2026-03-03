import { motion } from "framer-motion";
import { ArrowRight, Sparkles, Palette, Image, FileVideo, Layers } from "lucide-react";
import heroDashboard from "@/assets/hero-dashboard.jpg";

const floatingIcons = [
  { Icon: Palette, x: "8%", y: "22%", delay: 0, color: "text-indigo" },
  { Icon: Image, x: "88%", y: "18%", delay: 0.5, color: "text-violet" },
  { Icon: FileVideo, x: "78%", y: "68%", delay: 1, color: "text-coral" },
  { Icon: Layers, x: "4%", y: "72%", delay: 1.5, color: "text-amber" },
];

const HeroSection = () => {
  return (
    <section className="relative min-h-[100svh] flex items-center overflow-hidden pt-24 pb-20">
      {floatingIcons.map(({ Icon, x, y, delay, color }, i) => (
        <motion.div
          key={i}
          initial={{ opacity: 0, scale: 0 }}
          animate={{ opacity: 0.12, scale: 1 }}
          transition={{ delay: 0.8 + delay * 0.3, duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className={`absolute ${color} icon-float hidden lg:block`}
          style={{ left: x, top: y, animationDelay: `${delay}s` }}
        >
          <Icon size={30} strokeWidth={1} />
        </motion.div>
      ))}

      <div className="container mx-auto px-6 relative z-10">
        <div className="max-w-6xl mx-auto text-center">
          {/* Badge */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            className="mb-10"
          >
            <span className="inline-flex items-center gap-2 text-[12px] font-sans font-medium uppercase tracking-[0.2em] text-muted-foreground bg-muted/60 px-5 py-2 rounded-full border border-border shadow-inner-soft">
              <span className="accent-dot" />
              Chrome Extension for Designers
            </span>
          </motion.div>

          {/* Headline */}
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1], delay: 0.15 }}
            className="text-[clamp(2.5rem,7vw,6.5rem)] leading-[0.95] tracking-[-0.03em] mb-8 text-shadow-hero"
          >
            <span className="font-mono-display font-bold tracking-tight">Snip </span>
            <span className="font-sans font-light text-muted-foreground">any asset</span>
            <br />
            <span className="font-sans font-light text-muted-foreground">from </span>
            <span className="font-mono-display font-bold gradient-text">any website</span>
            <span className="font-serif">.</span>
          </motion.h1>

          {/* Subheadline */}
          <motion.p
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1], delay: 0.3 }}
            className="font-sans text-[16px] md:text-[18px] text-muted-foreground leading-relaxed max-w-lg mx-auto mb-12"
          >
            Extract SVGs, images, videos, logos, colors & gradients from any website in one click. Your design toolkit, always ready.
          </motion.p>

          {/* CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1], delay: 0.45 }}
            className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-20"
          >
            <a
              href="#"
              className="group inline-flex items-center gap-3 bg-foreground text-background px-8 py-4 rounded-full text-[14px] font-medium shadow-inner-soft hover:shadow-lg hover:shadow-foreground/10 transition-all duration-300"
            >
              <Sparkles size={16} className="text-amber" />
              Install Free
              <ArrowRight size={15} className="group-hover:translate-x-1 transition-transform" />
            </a>
            <a
              href="#how-it-works"
              className="inline-flex items-center gap-2 text-[14px] text-muted-foreground hover:text-foreground transition-colors px-6 py-4"
            >
              See how it works
              <span className="w-5 h-px bg-muted-foreground/40" />
            </a>
          </motion.div>

          {/* Hero image */}
          <motion.div
            initial={{ opacity: 0, y: 40, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.55, ease: [0.16, 1, 0.3, 1] }}
            className="relative max-w-4xl mx-auto"
          >
            <div className="absolute -inset-4 bg-gradient-to-b from-indigo/8 via-violet/5 to-transparent rounded-3xl blur-3xl" />
            <div className="relative rounded-2xl overflow-hidden border border-border/50 shadow-2xl shadow-indigo/5">
              <img src={heroDashboard} alt="AssetSnip dashboard showing extracted colors and typography" className="w-full" />
            </div>
            <motion.div
              initial={{ opacity: 0, x: 15 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.9, duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
              className="absolute -right-4 top-8 bg-card border border-border rounded-2xl px-4 py-3 shadow-lg hidden md:flex items-center gap-3"
            >
              <div className="w-8 h-8 rounded-full bg-indigo/10 flex items-center justify-center">
                <Palette size={14} className="text-indigo" />
              </div>
              <div>
                <p className="text-[11px] font-medium font-sans">6 colors extracted</p>
                <p className="text-[10px] text-muted-foreground">from stripe.com</p>
              </div>
            </motion.div>
          </motion.div>
        </div>

        {/* Bottom stats */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.75, ease: [0.16, 1, 0.3, 1] }}
          className="mt-20 pt-8 border-t border-border flex flex-wrap justify-center gap-x-16 gap-y-4"
        >
          {[
            { label: "Active Users", value: "12,000+" },
            { label: "Assets Saved", value: "2.4M" },
            { label: "5-Star Reviews", value: "4,800" },
          ].map((stat) => (
            <div key={stat.label} className="text-center">
              <p className="text-2xl font-serif text-foreground text-shadow-sm">{stat.value}</p>
              <p className="text-[11px] font-sans uppercase tracking-[0.15em] text-muted-foreground mt-1">{stat.label}</p>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default HeroSection;
