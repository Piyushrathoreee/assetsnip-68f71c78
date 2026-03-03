import { motion } from "framer-motion";
import { Image, FileVideo, Layers, Palette, Blend, Award } from "lucide-react";
import featuresVisual from "@/assets/features-visual.jpg";

const features = [
  { icon: Image, title: "Images & SVGs", desc: "Grab any image or SVG with a single click. Batch download entire pages.", color: "text-accent", bg: "bg-accent/10" },
  { icon: FileVideo, title: "Videos & Media", desc: "Extract embedded videos, animations, and media assets effortlessly.", color: "text-indigo", bg: "bg-indigo/10" },
  { icon: Award, title: "Logos", desc: "Detect and download brand logos in SVG, PNG, or vector format.", color: "text-violet", bg: "bg-violet/10" },
  { icon: Palette, title: "Color Palettes", desc: "Pull complete color palettes with HEX, RGB, and HSL values instantly.", color: "text-coral", bg: "bg-coral/10" },
  { icon: Blend, title: "Gradients", desc: "Capture CSS gradients and export them as ready-to-use code snippets.", color: "text-warm", bg: "bg-warm/10" },
  { icon: Layers, title: "Design Tokens", desc: "Auto-detect spacing, shadows, radii — rebuild full design systems.", color: "text-amber", bg: "bg-amber/10" },
];

const FeaturesSection = () => (
  <section id="features" className="py-32">
    <div className="container mx-auto px-6">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-20">
        {/* Left — visual + header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="lg:col-span-5 lg:sticky lg:top-32 lg:self-start"
        >
          <span className="text-[11px] font-sans uppercase tracking-[0.3em] text-accent font-medium mb-6 block">
            ● Features
          </span>
          <h2 className="text-4xl md:text-5xl leading-[1.05] mb-5 text-shadow-sm">
            <span className="font-serif">Everything </span>
            <span className="font-sans font-light text-muted-foreground">you need</span>
            <br />
            <span className="font-sans font-light text-muted-foreground">to </span>
            <span className="font-serif italic">snip</span>
          </h2>
          <p className="text-muted-foreground text-[15px] leading-relaxed mb-8">
            One extension to capture every design asset. No more screenshots, no more guessing values.
          </p>
          <div className="rounded-2xl overflow-hidden border border-border/50 shadow-lg shadow-foreground/3">
            <img src={featuresVisual} alt="Abstract design composition" className="w-full" />
          </div>
        </motion.div>

        {/* Right — feature cards (refactored) */}
        <div className="lg:col-span-7">
          <div className="grid sm:grid-cols-2 gap-4">
            {features.map((f, i) => (
              <motion.div
                key={f.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.06, duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                className="group p-7 rounded-3xl border border-border/50 bg-card hover:border-indigo/20 hover:shadow-xl hover:shadow-indigo/5 transition-all duration-300 shadow-sm"
              >
                <motion.div
                  whileHover={{ scale: 1.1, rotate: 5 }}
                  className={`w-11 h-11 rounded-2xl ${f.bg} flex items-center justify-center mb-5 shadow-inner-soft`}
                >
                  <f.icon size={20} strokeWidth={1.5} className={f.color} />
                </motion.div>
                <h3 className="font-serif text-xl mb-2 text-shadow-sm">{f.title}</h3>
                <p className="text-[13px] font-sans text-muted-foreground leading-relaxed">{f.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </div>
  </section>
);

export default FeaturesSection;
