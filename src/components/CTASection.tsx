import { motion } from "framer-motion";
import { ArrowRight, Sparkles } from "lucide-react";

const CTASection = () => (
  <section className="py-16 px-3 md:px-6">
    <div className="bg-foreground text-primary-foreground rounded-3xl relative overflow-hidden">
      {/* Gradient orbs */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-indigo/8 rounded-full blur-[150px]" />
      <div className="absolute bottom-0 left-0 w-64 h-64 bg-violet/8 rounded-full blur-[120px]" />

      <div className="container mx-auto px-6 py-28 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="max-w-2xl mx-auto text-center"
        >
          <motion.div whileHover={{ rotate: 10 }} className="inline-block mb-8">
            <div className="w-14 h-14 rounded-2xl bg-indigo/15 flex items-center justify-center mx-auto shadow-inner-accent">
              <Sparkles size={24} className="text-indigo" />
            </div>
          </motion.div>
          <h2 className="text-4xl md:text-6xl leading-[0.95] mb-6">
            <span className="font-serif">Ready to </span>
            <span className="font-mono-display font-bold gradient-text">snip</span>
            <span className="font-serif">?</span>
          </h2>
          <p className="text-primary-foreground/50 text-[16px] font-sans mb-10 max-w-md mx-auto leading-relaxed">
            Join 12,000+ designers saving hours every week. Free forever, no strings attached.
          </p>
          <a
            href="#"
            className="group inline-flex items-center gap-3 bg-indigo text-indigo-foreground px-8 py-4 rounded-full text-[14px] font-sans font-medium hover:shadow-lg hover:shadow-indigo/30 transition-all duration-300 shadow-inner-accent"
          >
            Install Free Extension
            <ArrowRight size={15} className="group-hover:translate-x-1 transition-transform" />
          </a>
        </motion.div>
      </div>
    </div>
  </section>
);

export default CTASection;
