import { motion } from "framer-motion";
import { Download, MousePointerClick, FolderOpen } from "lucide-react";

const steps = [
  { num: "01", icon: Download, title: "Install", desc: "Add AssetSnip to Chrome — takes literally 10 seconds.", color: "text-indigo", bg: "bg-indigo/10" },
  { num: "02", icon: MousePointerClick, title: "Browse & Snip", desc: "Navigate any site. Click to grab colors, fonts, images, and more.", color: "text-violet", bg: "bg-violet/10" },
  { num: "03", icon: FolderOpen, title: "Organize & Export", desc: "Assets auto-sync to your library. Export to Figma, CSS, or Tailwind.", color: "text-accent", bg: "bg-accent/10" },
];

const HowItWorks = () => (
  <section id="how-it-works" className="py-16 px-3 md:px-6">
    <div className="bg-foreground text-primary-foreground rounded-3xl relative overflow-hidden py-28">
      {/* Gradient orbs */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-indigo/6 rounded-full blur-[120px]" />
      <div className="absolute bottom-0 left-0 w-64 h-64 bg-violet/6 rounded-full blur-[100px]" />

      <div className="container mx-auto px-6 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-20"
        >
          <span className="text-[11px] font-sans uppercase tracking-[0.3em] text-primary-foreground/40 mb-6 block">
            How It Works
          </span>
          <h2 className="text-4xl md:text-6xl leading-[1.05]">
            <span className="font-sans font-light text-primary-foreground/50">Three steps. </span>
            <span className="font-serif italic">That's it.</span>
          </h2>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
          {steps.map((s, i) => (
            <motion.div
              key={s.num}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.12, duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
              className="text-center relative"
            >
              {i < steps.length - 1 && (
                <div className="hidden md:block absolute top-12 left-[60%] w-[80%] h-px bg-primary-foreground/10" />
              )}
              <motion.div
                whileHover={{ scale: 1.1 }}
                className={`w-16 h-16 rounded-2xl ${s.bg} flex items-center justify-center mx-auto mb-6`}
              >
                <s.icon size={24} strokeWidth={1.5} className={s.color} />
              </motion.div>
              <span className="text-[11px] font-mono uppercase tracking-[0.2em] text-primary-foreground/30 block mb-3">
                Step {s.num}
              </span>
              <h3 className="font-serif text-2xl mb-3 text-primary-foreground">{s.title}</h3>
              <p className="text-[14px] font-sans text-primary-foreground/50 leading-relaxed max-w-xs mx-auto">{s.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  </section>
);

export default HowItWorks;
