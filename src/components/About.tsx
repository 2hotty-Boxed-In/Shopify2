import { Palette, Recycle, Heart, Sparkles } from "lucide-react";

const features = [
  {
    icon: Recycle,
    title: "Upcycled Materials",
    description: "Transforming discarded phone boxes, wine boxes, and cigar boxes into beautiful art pieces.",
  },
  {
    icon: Palette,
    title: "Hand-Painted",
    description: "Each piece is individually painted with acrylics and decorated with unique materials.",
  },
  {
    icon: Heart,
    title: "Made with Love",
    description: "Every creation carries the passion and dedication of an artist who sees beauty in the overlooked.",
  },
  {
    icon: Sparkles,
    title: "Truly Unique",
    description: "No two pieces are alike. Each box tells its own story of transformation.",
  },
];

const About = () => {
  return (
    <section id="about" className="py-24 bg-primary relative overflow-hidden">
      {/* Decorative elements */}
      <div className="absolute top-20 right-0 w-96 h-96 bg-secondary/10 rounded-full blur-3xl" />
      <div className="absolute bottom-20 left-0 w-80 h-80 bg-accent/10 rounded-full blur-3xl" />

      <div className="container mx-auto px-4 relative z-10">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Content */}
          <div className="space-y-8">
            <div>
              <span className="text-secondary font-medium tracking-widest uppercase text-sm">
                The Artist's Story
              </span>
              <h2 className="font-display text-3xl md:text-4xl lg:text-5xl font-bold text-primary-foreground mt-3 mb-6">
                Where Creativity Meets Sustainability
              </h2>
            </div>

            <div className="space-y-6 text-primary-foreground/80 text-lg leading-relaxed">
              <p>
                Welcome to Boxed In, where discarded becomes delightful. What started as a creative 
                experiment with a single cell phone box has grown into a passion for transforming 
                everyday packaging into one-of-a-kind art pieces.
              </p>
              <p>
                Using acrylic paints, fabrics, chainmail, and treasures found along the way, each 
                box is carefully crafted to become a unique conversation piece. From sturdy phone 
                boxes to elegant wine boxes and classic cigar boxes, every material gets a second 
                chance to shine.
              </p>
              <p>
                Beyond boxes, I also create paintings and plaque art that bring color and character 
                to any space. Each piece is created with the same love and attention to detail.
              </p>
            </div>

            {/* Signature */}
            <div className="pt-4 border-t border-primary-foreground/10">
              <p className="font-display text-2xl text-secondary italic">
                "Every box has a story waiting to be told."
              </p>
              <p className="text-primary-foreground/60 mt-2">— The Artist at Boxed In</p>
            </div>
          </div>

          {/* Features Grid */}
          <div className="grid sm:grid-cols-2 gap-6">
            {features.map((feature, index) => (
              <div
                key={feature.title}
                className="group bg-primary-foreground/5 backdrop-blur-sm border border-primary-foreground/10 rounded-2xl p-6 hover:bg-primary-foreground/10 transition-all duration-300 hover-lift animate-fade-up"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="w-14 h-14 bg-secondary/20 rounded-xl flex items-center justify-center mb-4 group-hover:bg-secondary/30 transition-colors duration-300">
                  <feature.icon className="w-7 h-7 text-secondary" />
                </div>
                <h3 className="font-display text-xl font-semibold text-primary-foreground mb-2">
                  {feature.title}
                </h3>
                <p className="text-primary-foreground/70 text-sm leading-relaxed">
                  {feature.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
