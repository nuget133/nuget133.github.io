import { ArrowRight } from "lucide-react";

const HeroSection = () => {
  return (
    <section className="min-h-screen bg-beige flex items-center">
      <div className="container mx-auto px-6 md:px-12 lg:px-24 py-20">
        <p className="font-bebas text-foreground text-xl md:text-2xl mb-4 tracking-wide font-bold">
          JURAJ MIKLOŠ
        </p>
        
        <h1 className="font-bebas text-foreground text-[clamp(3.5rem,15vw,12rem)] leading-[0.85] tracking-tight mb-8">
          DIGITÁLNY<br />
          MARKETING
        </h1>
        
        <p className="text-foreground/80 text-lg md:text-xl max-w-xl mb-10 leading-relaxed">
          Pomáham malým firmám a podnikateľom rásť v digitálnej sfére.
        </p>
        
        <a
          href="#kontakt"
          className="inline-flex items-center gap-3 bg-dark text-cream px-8 py-4 rounded-sm font-medium tracking-wider hover:bg-dark/90 transition-colors"
        >
          KONTAKT
          <ArrowRight className="w-4 h-4" />
        </a>
      </div>
    </section>
  );
};

export default HeroSection;
