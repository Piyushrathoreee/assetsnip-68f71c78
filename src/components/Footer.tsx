import { Sparkles } from "lucide-react";

const Footer = () => (
  <footer className="py-16 border-t border-border/50">
    <div className="container mx-auto px-6">
      <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-8">
        <div className="flex items-center gap-2">
          <div className="w-7 h-7 rounded-lg bg-foreground flex items-center justify-center shadow-inner-soft">
            <Sparkles size={12} className="text-indigo" />
          </div>
          <span className="font-serif text-lg text-foreground">AssetSnip</span>
        </div>

        <div className="flex items-center gap-8 text-[13px] font-sans text-muted-foreground">
          <a href="#" className="hover:text-foreground transition-colors">Privacy</a>
          <a href="#" className="hover:text-foreground transition-colors">Terms</a>
          <a href="#" className="hover:text-foreground transition-colors">Twitter</a>
          <a href="#" className="hover:text-foreground transition-colors">GitHub</a>
        </div>

        <p className="text-[12px] font-sans text-muted-foreground">© 2026 AssetSnip. All rights reserved.</p>
      </div>
    </div>
  </footer>
);

export default Footer;
