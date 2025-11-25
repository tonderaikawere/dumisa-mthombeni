import { Button } from "@/components/ui/button";
import { ArrowDown } from "lucide-react";
import heroImage from "@/assets/hero-dumisa.jpg";

const Hero = () => {
  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    element?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section id="hero" className="relative min-h-[100svh] flex items-center justify-center overflow-hidden px-4 pt-20 pb-12">
      {/* Animated background gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-background via-background to-muted">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_120%,hsl(var(--primary)),transparent_50%)] opacity-30"></div>
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_80%_20%,hsl(var(--coral-accent)),transparent_40%)] opacity-20"></div>
      </div>

      {/* Hero Image Background */}
      <div className="absolute inset-0 opacity-10">
        <img 
          src={heroImage} 
          alt="Dumisa Mthombeni" 
          className="w-full h-full object-cover"
        />
      </div>

      {/* Content */}
      <div className="relative z-10 text-center max-w-5xl mx-auto animate-slide-up">
        <div className="mb-6 inline-block">
          <span className="text-sm font-medium tracking-wider uppercase text-muted-foreground">
            Portfolio
          </span>
        </div>
        
        <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl xl:text-8xl font-display font-bold mb-4 sm:mb-6 leading-tight">
          <span className="text-gradient">Dumisa</span>
          <br />
          <span className="text-foreground">Mthombeni</span>
        </h1>
        
        <div className="space-y-2 sm:space-y-4 mb-6 sm:mb-8">
          <p className="text-base sm:text-lg md:text-xl lg:text-2xl text-muted-foreground font-medium">
            Head of Affiliate at <span className="text-primary">Kawerify Tech</span>
          </p>
          <p className="text-base sm:text-lg md:text-xl lg:text-2xl text-muted-foreground font-medium">
            Beauty Therapy Instructor & Expert
          </p>
        </div>

        <p className="text-base sm:text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto mb-8 sm:mb-12 leading-relaxed px-4">
          Passionate about empowering others through beauty therapy education,
          tech innovation, and bringing creativity to every aspect of life.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center px-4">
          <Button 
            size="lg" 
            className="bg-primary hover:bg-primary/90 text-primary-foreground px-6 sm:px-8 py-4 sm:py-6 text-base sm:text-lg font-semibold glow-effect transition-all duration-300 w-full sm:w-auto"
            onClick={() => scrollToSection("expertise")}
          >
            View My Work
          </Button>
          <Button 
            size="lg" 
            variant="outline" 
            className="border-primary text-primary hover:bg-primary hover:text-primary-foreground px-6 sm:px-8 py-4 sm:py-6 text-base sm:text-lg font-semibold transition-all duration-300 w-full sm:w-auto"
            onClick={() => scrollToSection("contact")}
          >
            Get In Touch
          </Button>
        </div>

        <div className="mt-12 sm:mt-16 animate-float">
          <button 
            onClick={() => scrollToSection("about")}
            className="text-muted-foreground hover:text-primary transition-colors duration-300"
            aria-label="Scroll down"
          >
            <ArrowDown className="w-8 h-8" />
          </button>
        </div>
      </div>
    </section>
  );
};

export default Hero;
