import { motion } from "framer-motion";
import { Image, Palette, FileVideo, Award, Blend, Layers, Type, Circle } from "lucide-react";

const assets = [
  { label: "Images", formats: "PNG, JPG, WebP", icon: Image, color: "text-accent" },
  { label: "SVGs", formats: "Vector Graphics", icon: Layers, color: "text-indigo" },
  { label: "Videos", formats: "MP4, WebM, GIF", icon: FileVideo, color: "text-violet" },
  { label: "Logos", formats: "SVG & PNG", icon: Award, color: "text-coral" },
  { label: "Colors", formats: "HEX, RGB, HSL", icon: Palette, color: "text-warm" },
  { label: "Gradients", formats: "CSS Gradients", icon: Blend, color: "text-amber" },
  { label: "Typography", formats: "Fonts & Styles", icon: Type, color: "text-indigo" },
  { label: "Borders", formats: "Radii & Strokes", icon: Circle, color: "text-violet" },
];

const AssetTypes = () => (
  <section className="py-16 px-3 md:px-6">
    <div className="bg-card rounded-3xl border border-border/50 shadow-sm py-24">
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16"
        >
          <div>
            <span className="text-[11px] font-sans uppercase tracking-[0.3em] text-indigo font-medium mb-6 block">
              ● Asset Types
            </span>
            <h2 className="text-4xl md:text-5xl leading-[1.05] text-shadow-sm">
              <span className="font-serif">Grab </span>
              <span className="font-serif italic gradient-text">everything</span>
            </h2>
          </div>
          <p className="text-muted-foreground text-[15px] max-w-sm leading-relaxed font-sans">
            Every visual element on the web — yours in one click.
          </p>
        </motion.div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
          {assets.map((a, i) => (
            <motion.div
              key={a.label}
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.04, duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
              className="bg-background border border-border/50 rounded-2xl p-7 hover:border-indigo/20 hover:shadow-lg hover:shadow-indigo/5 transition-all duration-300 group cursor-default shadow-sm"
            >
              <motion.div whileHover={{ rotate: 10 }}>
                <a.icon size={22} strokeWidth={1.5} className={`${a.color} mb-5 opacity-60 group-hover:opacity-100 transition-opacity`} />
              </motion.div>
              <p className="font-serif text-lg mb-1 group-hover:text-indigo transition-colors">{a.label}</p>
              <p className="text-[12px] font-sans text-muted-foreground">{a.formats}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  </section>
);

export default AssetTypes;
