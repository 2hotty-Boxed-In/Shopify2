import { ArrowRight, Palette, Recycle, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import heroImage from "@/assets/hero-workshop.jpg";

const Hero = () => {
  return (
    <section className="relative min-h-screen flex items-center pt-20 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-primary">
        <div 
          className="absolute inset-0 opacity-30"
          style={{
            backgroundImage: `url(${heroImage})`,
            backgroundSize: "cover",
            backgroundPosition: "center",
            filter: "blur(2px)"
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-r from-primary via-primary/95 to-primary/70" />
      </div>

      {/* Content */}
      <div className="container mx-auto px-4 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Text Content */}
          <div className="space-y-8">
            {/* Badge */}
            <div className="inline-flex items-center gap-2 bg-secondary/20 backdrop-blur-sm border border-secondary/30 rounded-full px-4 py-2 animate-fade-up">
              <Recycle className="w-4 h-4 text-secondary" />
              <span className="text-primary-foreground/90 text-sm font-medium">
                Handcrafted from Repurposed Materials
              </span>
            </div>

            {/* Headline */}
            <h1 className="font-display text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-bold text-primary-foreground leading-tight animate-fade-up" style={{ animationDelay: "0.1s" }}>
              Art That Thinks
              <span className="block text-secondary mt-2">Outside the Box</span>
            </h1>

            {/* Description */}
            <p className="text-primary-foreground/80 text-lg md:text-xl max-w-xl leading-relaxed animate-fade-up" style={{ animationDelay: "0.2s" }}>
              Unique handcrafted art boxes created from repurposed cell phone boxes, wine boxes, 
              and other treasured finds. Each piece tells a story of transformation and creativity.
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-wrap gap-4 animate-fade-up" style={{ animationDelay: "0.3s" }}>
              <a href="https://boxed-in.net" target="_blank" rel="noopener noreferrer">
                <Button variant="hero" size="xl">
                  Explore Collection
                  <ArrowRight className="w-5 h-5" />
                </Button>
              </a>
              <a href="#about">
                <Button variant="hero-outline" size="xl">
                  Meet the Artist
                </Button>
              </a>
            </div>

            {/* Features */}
            <div className="flex flex-wrap gap-6 pt-4 animate-fade-up" style={{ animationDelay: "0.4s" }}>
              <div className="flex items-center gap-2 text-primary-foreground/70">
                <Palette className="w-5 h-5 text-secondary" />
                <span className="text-sm font-medium">Hand-Painted</span>
              </div>
              <div className="flex items-center gap-2 text-primary-foreground/70">
                <Recycle className="w-5 h-5 text-secondary" />
                <span className="text-sm font-medium">Upcycled</span>
              </div>
              <div className="flex items-center gap-2 text-primary-foreground/70">
                <Sparkles className="w-5 h-5 text-secondary" />
                <span className="text-sm font-medium">One-of-a-Kind</span>
              </div>
            </div>
          </div>

          {/* Hero Image */}
          <div className="relative hidden lg:block animate-fade-up" style={{ animationDelay: "0.3s" }}>
            <div className="relative">
              {/* Decorative elements */}
              <div className="absolute -top-8 -left-8 w-32 h-32 bg-secondary/20 rounded-full blur-3xl" />
              <div className="absolute -bottom-8 -right-8 w-40 h-40 bg-accent/30 rounded-full blur-3xl" />
              
              {/* Main image */}
              <div className="relative rounded-2xl overflow-hidden shadow-elevated border-2 border-primary-foreground/10 animate-float">
                <img
                  src={heroImage}
                  alt="Handcrafted art boxes by Boxed In"
                  className="w-full h-auto object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-primary/40 to-transparent" />
              </div>

              {/* Floating badge */}
              <div className="absolute -bottom-4 -left-4 bg-card rounded-xl shadow-elevated p-4 border border-border animate-fade-up" style={{ animationDelay: "0.5s" }}>
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 bg-secondary/10 rounded-lg flex items-center justify-center">
                    <Sparkles className="w-6 h-6 text-secondary" />
                  </div>
                  <div>
                    <p className="text-foreground font-semibold">100% Unique</p>
                    <p className="text-muted-foreground text-sm">Every piece is one-of-a-kind</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom gradient */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-background to-transparent" />
    </section>
  );
};

export default Hero;
